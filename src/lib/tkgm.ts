/**
 * Server-side client for the TKGM (Tapu ve Kadastro Genel Müdürlüğü) public
 * parcel-query API — the same service behind parselsorgu.tkgm.gov.tr.
 *
 * Flow: province name -> id -> district name -> id -> neighborhood name -> id,
 * then `parsel/{neighborhoodId}/{ada}/{parsel}` returns the parcel as a
 * GeoJSON Feature (WGS84) with its official area in the properties.
 *
 * Runs on the server only (called from `/api/tapu`) so the browser never
 * depends on TKGM's CORS policy.
 */

import * as turf from '@turf/turf';
import type { TapuErrorCode, TapuLookupData, TapuVertex } from './tapu-types';

const TKGM_BASE = 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v3/api';
const REQUEST_TIMEOUT_MS = 10_000;
const ELEVATION_TIMEOUT_MS = 5_000;
const LIST_REVALIDATE_SECONDS = 60 * 60 * 24; // administrative lists rarely change

export class TkgmError extends Error {
  readonly code: TapuErrorCode;
  readonly candidates?: string[];

  constructor(code: TapuErrorCode, candidates?: string[]) {
    super(code);
    this.name = 'TkgmError';
    this.code = code;
    this.candidates = candidates;
  }
}

export interface TapuQuery {
  province: string;
  district: string;
  neighborhood: string;
  ada: number;
  parsel: number;
}

type NamedItem = { id: string; name: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Fetches JSON; returns null for an empty body. Throws TkgmError on failures. */
async function fetchJson(url: string, revalidateSeconds?: number): Promise<unknown | null> {
  let res: Response;
  try {
    res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      ...(revalidateSeconds
        ? { next: { revalidate: revalidateSeconds } }
        : { cache: 'no-store' as const }),
    });
  } catch {
    throw new TkgmError('unavailable');
  }

  if (res.status === 404 || res.status === 204) return null;
  if (!res.ok) throw new TkgmError('unavailable');

  const text = await res.text();
  if (!text.trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new TkgmError('unavailable');
  }
}

const TR_ASCII: Record<string, string> = {
  Ç: 'C', Ğ: 'G', İ: 'I', Ö: 'O', Ş: 'S', Ü: 'U', Â: 'A', Î: 'I', Û: 'U',
};

/**
 * Turkish-aware name normalisation so "Yeni Mahalle", "YENİ MAH." and
 * "yeni" all compare equal: upper-case (tr-TR), fold diacritics to ASCII,
 * drop punctuation and the generic suffixes "Mahallesi / Mah / Köyü".
 */
export function normalizeName(value: string): string {
  const ascii = value
    .trim()
    .toLocaleUpperCase('tr-TR')
    .replace(/[ÇĞİÖŞÜÂÎÛ]/g, (ch) => TR_ASCII[ch] ?? ch)
    .replace(/[^A-Z0-9]+/g, ' ')
    .trim();
  const stripped = ascii
    .replace(/\b(MAHALLESI|MAHALLE|MAH|MH|KOYU|KOY)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return stripped || ascii;
}

/** Accepts either a bare array or a GeoJSON FeatureCollection of {id, text}. */
function toNamedItems(json: unknown): NamedItem[] {
  const source: unknown[] = Array.isArray(json)
    ? json
    : isRecord(json) && Array.isArray(json.features)
    ? json.features
    : [];

  const items: NamedItem[] = [];
  for (const entry of source) {
    if (!isRecord(entry)) continue;
    const props = isRecord(entry.properties) ? entry.properties : entry;
    const id = props.id ?? props.Id ?? props.ID;
    const name =
      props.text ?? props.ad ?? props.adi ?? props.name ?? props.ilAd ?? props.ilceAd ?? props.mahalleAd;
    if ((typeof id === 'number' || typeof id === 'string') && typeof name === 'string') {
      items.push({ id: String(id), name });
    }
  }
  return items;
}

function pickByName(items: NamedItem[], input: string): NamedItem {
  const target = normalizeName(input);
  if (!target) throw new TkgmError('not_found');

  const exact = items.filter((item) => normalizeName(item.name) === target);
  if (exact.length === 1) return exact[0];
  if (exact.length > 1) throw new TkgmError('ambiguous', exact.slice(0, 8).map((i) => i.name));

  if (target.length >= 3) {
    const partial = items.filter((item) => normalizeName(item.name).includes(target));
    if (partial.length === 1) return partial[0];
    if (partial.length > 1) throw new TkgmError('ambiguous', partial.slice(0, 8).map((i) => i.name));
  }
  throw new TkgmError('not_found');
}

async function fetchNamedList(path: string): Promise<NamedItem[]> {
  const json = await fetchJson(`${TKGM_BASE}/${path}`, LIST_REVALIDATE_SECONDS);
  const items = toNamedItems(json);
  if (items.length === 0) throw new TkgmError('unavailable');
  return items;
}

/** "1234.56" | "1.234,56" | 1234.56 -> 1234.56 */
function parseAreaM2(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) && value > 0 ? value : null;
  if (typeof value !== 'string') return null;
  const normalized = value.includes(',') ? value.replace(/\./g, '').replace(',', '.') : value;
  const parsed = parseFloat(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function toRing(raw: unknown): TapuVertex[] | null {
  if (!Array.isArray(raw)) return null;
  const ring: TapuVertex[] = [];
  for (const point of raw) {
    if (!Array.isArray(point) || typeof point[0] !== 'number' || typeof point[1] !== 'number') return null;
    const [lng, lat] = point as [number, number];
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    ring.push({ lat, lng });
  }
  // Drop the GeoJSON closing point so the ring matches map-mode vertices.
  if (ring.length > 1) {
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first.lat === last.lat && first.lng === last.lng) ring.pop();
  }
  return ring.length >= 3 ? ring : null;
}

function ringAreaM2(ring: TapuVertex[]): number {
  const coords = ring.map((v) => [v.lng, v.lat]);
  coords.push(coords[0]);
  return turf.area(turf.polygon([coords]));
}

/** Outer ring of a Polygon, or the largest outer ring of a MultiPolygon. */
function extractOuterRing(geometry: unknown): TapuVertex[] | null {
  if (!isRecord(geometry) || !Array.isArray(geometry.coordinates)) return null;

  if (geometry.type === 'Polygon') return toRing(geometry.coordinates[0]);

  if (geometry.type === 'MultiPolygon') {
    const rings = geometry.coordinates
      .map((polygon: unknown) => (Array.isArray(polygon) ? toRing(polygon[0]) : null))
      .filter((ring: TapuVertex[] | null): ring is TapuVertex[] => ring !== null);
    if (rings.length === 0) return null;
    return rings.reduce((best: TapuVertex[], ring: TapuVertex[]) =>
      ringAreaM2(ring) > ringAreaM2(best) ? ring : best
    );
  }
  return null;
}

async function fetchElevation(lat: number, lng: number): Promise<number | null> {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lng}`,
      { signal: AbortSignal.timeout(ELEVATION_TIMEOUT_MS), cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data: unknown = await res.json();
    const elevation = isRecord(data) && Array.isArray(data.elevation) ? data.elevation[0] : null;
    return typeof elevation === 'number' ? elevation : null;
  } catch {
    return null;
  }
}

export async function lookupParcel(query: TapuQuery): Promise<TapuLookupData> {
  const province = pickByName(await fetchNamedList('idariYapi/ilListe'), query.province);
  const district = pickByName(await fetchNamedList(`idariYapi/ilceListe/${province.id}`), query.district);
  const neighborhood = pickByName(
    await fetchNamedList(`idariYapi/mahalleListe/${district.id}`),
    query.neighborhood
  );

  const json = await fetchJson(
    `${TKGM_BASE}/parsel/${neighborhood.id}/${query.ada}/${query.parsel}`
  );
  if (json === null) throw new TkgmError('not_found');

  const feature =
    isRecord(json) && json.type === 'FeatureCollection' && Array.isArray(json.features)
      ? json.features[0]
      : json;
  if (!isRecord(feature)) throw new TkgmError('not_found');

  const ring = extractOuterRing(feature.geometry);
  if (!ring) throw new TkgmError('not_found');

  const properties = isRecord(feature.properties) ? feature.properties : {};
  const officialAreaM2 = parseAreaM2(properties.alan);
  const areaM2 = officialAreaM2 ?? ringAreaM2(ring);

  const sum = ring.reduce((acc, v) => ({ lat: acc.lat + v.lat, lng: acc.lng + v.lng }), { lat: 0, lng: 0 });
  const centerLat = Number((sum.lat / ring.length).toFixed(6));
  const centerLng = Number((sum.lng / ring.length).toFixed(6));

  return {
    vertices: ring,
    areaDecares: areaM2 / 1000,
    centerLat,
    centerLng,
    averageAltitude: await fetchElevation(centerLat, centerLng),
    matched: {
      province: province.name,
      district: district.name,
      neighborhood: neighborhood.name,
      ada: query.ada,
      parsel: query.parsel,
    },
  };
}
