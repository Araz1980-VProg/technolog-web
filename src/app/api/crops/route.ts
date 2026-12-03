import { readFile } from 'fs/promises';
import path from 'path';
import type { FarmCropRow, CropsApiResponse, FarmClimateSummary } from '@/lib/crop-types';
import {
  getSiteClimate,
  suitabilityPercent,
  type EcoRequirements,
  type SiteClimate,
} from '@/lib/crop-suitability';

type UnifiedRecord = {
  crop_id?: unknown;
  crop_name_tr?: unknown;
  crop_name_en?: unknown;
  scientific_name?: unknown;
  crop_group?: unknown;
  annual_precipitation?: unknown;
  water_and_frost?: unknown;
  /** Optional future fields — absent in the illustrative sample DB. */
  image_url?: unknown;
  suitability_percent?: unknown;
  suitability?: unknown;
  yield_kg_per_decare?: unknown;
  cycle_type?: unknown;
};

type UnifiedFile = {
  records?: UnifiedRecord[];
};

/** FAO EcoCrop export (plant list taken from the web) — Windows-1252 encoded CSV. */
const ECOCROP_CSV = path.join('scripts', 'data', 'ecocrop_raw.csv');
/** Turkish common names keyed by EcoPortCode. */
const NAMES_TR_JSON = path.join('scripts', 'data', 'names_tr.json');
/** Türkiye average yields (kg/decare) by scientific name — built by scripts/build_faostat_yields.py. */
const YIELDS_JSON = path.join('scripts', 'data', 'faostat_tr_yields.json');
const CURATED_JSON = 'unified_crop_database.json';

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asNullableNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/**
 * Extract a "400–1,000" band (mm/year) from the precipitation prose field.
 * The unit lives in the column header, so cells carry the numbers only.
 */
function deriveWaterRequirement(precipitation: string, waterAndFrost: string): string {
  const source = precipitation || waterAndFrost;
  const match = source.match(/(\d[\d.,]*)\s*[–\-]\s*(\d[\d.,]*)\s*mm/i);
  if (match) {
    return `${match[1]}–${match[2]}`;
  }
  return '';
}

/** Infer Annual / Perennial from crop_group wording when cycle_type is absent. */
function deriveCycleType(cropGroup: string, explicit: string): string {
  if (explicit) return explicit;
  const g = cropGroup.toLowerCase();
  if (g.includes('perennial')) return 'Perennial';
  if (g.includes('annual')) return 'Annual';
  if (g.includes('cereal')) return 'Annual';
  return '';
}

function mapRecord(raw: UnifiedRecord): FarmCropRow | null {
  const id = asString(raw.crop_id);
  if (!id) return null;

  const turkishName = asString(raw.crop_name_tr) || asString(raw.crop_name_en);
  const scientificName = asString(raw.scientific_name);
  const category = asString(raw.crop_group);
  const precip = asString(raw.annual_precipitation);
  const waterFrost = asString(raw.water_and_frost);
  const explicitCycle = asString(raw.cycle_type);

  return {
    id,
    turkishName,
    scientificName,
    category,
    suitabilityPercent:
      asNullableNumber(raw.suitability_percent) ?? asNullableNumber(raw.suitability),
    waterRequirement: deriveWaterRequirement(precip, waterFrost),
    cycleType: deriveCycleType(category, explicitCycle),
    yieldKgPerDecare: asNullableNumber(raw.yield_kg_per_decare),
    imageUrl: asString(raw.image_url) || null,
  };
}

/* ------------------------------------------------------------------ */
/* EcoCrop CSV                                                         */
/* ------------------------------------------------------------------ */

/** RFC 4180 CSV parser (quoted fields, embedded commas/newlines, "" escapes). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function ecoNumber(value: string | undefined): number | null {
  const v = (value ?? '').trim();
  if (!v || v.toUpperCase() === 'NA') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

const mmFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** Optimal rainfall band (ROPMN–ROPMX), falling back to the absolute range (RMIN–RMAX). */
function ecoWater(row: Record<string, string>): string {
  const pairs: [string, string][] = [
    ['ROPMN', 'ROPMX'],
    ['RMIN', 'RMAX'],
  ];
  for (const [lo, hi] of pairs) {
    const a = ecoNumber(row[lo]);
    const b = ecoNumber(row[hi]);
    if (a !== null && b !== null) return `${mmFormat.format(a)}–${mmFormat.format(b)}`;
  }
  return '';
}

/** EcoCrop LISPA ("annual, perennial") → "Annual / Perennial". */
function ecoCycle(lifeSpan: string): string {
  return lifeSpan
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s && s.toUpperCase() !== 'NA')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' / ');
}

/** Primary EcoCrop category (first entry of CAT). */
function ecoCategory(cat: string): string {
  const first = cat.split(',')[0]?.trim() ?? '';
  return first.toUpperCase() === 'NA' ? '' : first;
}

type NamesTr = Record<string, { nome?: string; aka?: string[] }>;

type EcoCropData = {
  rows: FarmCropRow[];
  /** Climate requirements keyed by lower-cased scientific name. */
  requirements: Map<string, EcoRequirements>;
};

function ecoRequirements(row: Record<string, string>): EcoRequirements {
  return {
    tMin: ecoNumber(row.TMIN),
    tOptMin: ecoNumber(row.TOPMN),
    tOptMax: ecoNumber(row.TOPMX),
    tMax: ecoNumber(row.TMAX),
    rMin: ecoNumber(row.RMIN),
    rOptMin: ecoNumber(row.ROPMN),
    rOptMax: ecoNumber(row.ROPMX),
    rMax: ecoNumber(row.RMAX),
    killTempGrowth: ecoNumber(row.KTMP),
    killTempRest: ecoNumber(row.KTMPR),
    growMinDays: ecoNumber(row.GMIN),
    growMaxDays: ecoNumber(row.GMAX),
    altMax: ecoNumber(row.ALTMX),
    perennial: /perennial/i.test(row.LISPA ?? ''),
  };
}

async function loadEcoCrop(): Promise<EcoCropData> {
  const cwd = process.cwd();
  const [csvBuf, namesRaw] = await Promise.all([
    readFile(path.join(cwd, ECOCROP_CSV)),
    readFile(path.join(cwd, NAMES_TR_JSON), 'utf8').catch(() => '{}'),
  ]);
  const text = new TextDecoder('windows-1252').decode(csvBuf);
  const namesTr = JSON.parse(namesRaw) as NamesTr;

  const [header, ...body] = parseCsv(text);
  const requirements = new Map<string, EcoRequirements>();
  if (!header) return { rows: [], requirements };
  const cols = header.map((h) => h.replace(/^﻿/, '').trim());

  const out: FarmCropRow[] = [];
  for (const cells of body) {
    if (cells.length < 2) continue;
    const row: Record<string, string> = {};
    cols.forEach((c, i) => {
      row[c] = (cells[i] ?? '').trim();
    });
    const code = row.EcoPortCode;
    const scientificName = row.ScientificName;
    if (!code || !scientificName) continue;
    requirements.set(scientificName.toLowerCase(), ecoRequirements(row));

    out.push({
      id: `ECO-${code}`,
      turkishName: namesTr[code]?.nome?.trim() ?? '',
      scientificName,
      category: ecoCategory(row.CAT ?? ''),
      suitabilityPercent: null,
      waterRequirement: ecoWater(row),
      cycleType: ecoCycle(row.LISPA ?? ''),
      yieldKgPerDecare: null,
      imageUrl: null,
    });
  }
  return { rows: out, requirements };
}

type YieldsFile = { species?: Record<string, { kgPerDecare?: number }> };

/** Scientific name (lower case) → Türkiye average yield, kg/decare (FAOSTAT). */
async function loadNationalYields(): Promise<Map<string, number>> {
  const raw = await readFile(path.join(process.cwd(), YIELDS_JSON), 'utf8');
  const parsed = JSON.parse(raw) as YieldsFile;
  const map = new Map<string, number>();
  for (const [name, entry] of Object.entries(parsed.species ?? {})) {
    if (typeof entry.kgPerDecare === 'number' && entry.kgPerDecare > 0) {
      map.set(name.toLowerCase(), entry.kgPerDecare);
    }
  }
  return map;
}

async function loadCurated(): Promise<FarmCropRow[]> {
  const raw = await readFile(path.join(process.cwd(), CURATED_JSON), 'utf8');
  const parsed = JSON.parse(raw) as UnifiedFile;
  const records = Array.isArray(parsed.records) ? parsed.records : [];
  return records.map(mapRecord).filter((c): c is FarmCropRow => c !== null);
}

type CropBase = CropsApiResponse & { requirements: Map<string, EcoRequirements> };

/** Parsed once per server process — the source files are static. */
let cache: Promise<CropBase> | null = null;

async function buildBase(): Promise<CropBase> {
  const [curated, ecoData, nationalYields] = await Promise.all([
    loadCurated().catch(() => [] as FarmCropRow[]),
    loadEcoCrop().catch(
      (): EcoCropData => ({ rows: [], requirements: new Map<string, EcoRequirements>() })
    ),
    loadNationalYields().catch(() => new Map<string, number>()),
  ]);
  const eco = ecoData.rows;

  // Curated Türkiye records win; EcoCrop rows for the same species are dropped.
  const seen = new Set(curated.map((c) => c.scientificName.toLowerCase()));
  const extra = eco.filter((c) => !seen.has(c.scientificName.toLowerCase()));

  // Plants with a Turkish name first, then the rest — each alphabetically.
  extra.sort((a, b) => {
    if (!!a.turkishName !== !!b.turkishName) return a.turkishName ? -1 : 1;
    return a.turkishName
      ? a.turkishName.localeCompare(b.turkishName, 'tr')
      : a.scientificName.localeCompare(b.scientificName, 'en');
  });

  // Without a farm location, Est. Yield is the Türkiye average (FAOSTAT).
  const crops = [...curated, ...extra].map((c) => {
    if (c.yieldKgPerDecare !== null) return c;
    const national = nationalYields.get(c.scientificName.toLowerCase());
    return national === undefined ? c : { ...c, yieldKgPerDecare: national };
  });
  const categories = [...new Set(crops.map((c) => c.category).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'tr')
  );
  if (crops.length === 0) throw new Error('no crop data');
  return { crops, categories, requirements: ecoData.requirements };
}

function parseCoord(value: string | null, limit: number): number | null {
  if (value === null || value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && Math.abs(n) <= limit ? n : null;
}

/**
 * Adds the site's suitability and scales the Türkiye average yield by it
 * (100% → national average, 0% → nothing harvestable). Rough estimate only.
 */
function withSuitability(base: CropBase, climate: SiteClimate): FarmCropRow[] {
  return base.crops.map((crop) => {
    let pct = crop.suitabilityPercent;
    if (pct === null) {
      const req = base.requirements.get(crop.scientificName.toLowerCase());
      pct = req ? suitabilityPercent(req, climate) : null;
    }
    if (pct === null) return crop;
    const yieldKgPerDecare =
      crop.yieldKgPerDecare === null ? null : Math.round((crop.yieldKgPerDecare * pct) / 100);
    return { ...crop, suitabilityPercent: pct, yieldKgPerDecare };
  });
}

/**
 * GET /api/crops[?lat=..&lng=..]
 * With a farm location, each crop gets a climate suitability score for that site.
 */
export async function GET(request: Request) {
  try {
    cache ??= buildBase();
    const base = await cache;
    const { crops, categories } = base;

    const params = new URL(request.url).searchParams;
    const lat = parseCoord(params.get('lat'), 90);
    const lng = parseCoord(params.get('lng'), 180);
    if (lat === null || lng === null) {
      return Response.json({ crops, categories } satisfies CropsApiResponse);
    }

    let climate: SiteClimate;
    try {
      climate = await getSiteClimate(lat, lng);
    } catch {
      return Response.json({
        crops,
        categories,
        climate: null,
        climateError: true,
      } satisfies CropsApiResponse);
    }

    const summary: FarmClimateSummary = climate.summary;
    return Response.json({
      crops: withSuitability(base, climate),
      categories,
      climate: summary,
    } satisfies CropsApiResponse);
  } catch {
    cache = null;
    return Response.json({ crops: [], categories: [] } satisfies CropsApiResponse, { status: 500 });
  }
}
