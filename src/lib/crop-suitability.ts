/**
 * Server-side crop–site suitability (EcoCrop method, simplified).
 *
 * Site climate: Open-Meteo ERA5 historical archive (free, no key) — 10 years of
 * daily mean / minimum temperature and precipitation, reduced to a monthly
 * climatology. Crop requirements: FAO EcoCrop envelopes (`scripts/data/ecocrop_raw.csv`).
 *
 * Score (0–100) = temperature score × (0.5 + 0.5 × rainfall score) × altitude factor, where
 *  - temperature, annuals: best growing window (length from the crop cycle,
 *    GMIN days) — each month in the window is rated on the EcoCrop trapezoid
 *    TMIN → TOPMN = TOPMX → TMAX, the window takes its worst month, the site
 *    takes its best window; months colder than the early-growth killing
 *    temperature (KTMP + 4 °C on mean daily minimum) score 0;
 *  - temperature, perennials: mean temperature of the warmest GMIN-long stretch
 *    of months (the whole year when GMIN ≥ 365) on the same trapezoid,
 *    and 0 where the typical yearly absolute minimum falls below the killing
 *    temperature during rest (KTMPR);
 *  - rainfall: mean annual precipitation on RMIN → ROPMN = ROPMX → RMAX; it
 *    weighs at most half, since irrigation (later step) or drainage can fix it;
 *  - altitude: linear penalty above ALTMX (0 at ALTMX + 1000 m).
 * Soil pH / texture are not scored (no soil data for the site yet).
 */

import type { FarmClimateSummary } from '@/lib/crop-types';

export interface EcoRequirements {
  tMin: number | null;
  tOptMin: number | null;
  tOptMax: number | null;
  tMax: number | null;
  rMin: number | null;
  rOptMin: number | null;
  rOptMax: number | null;
  rMax: number | null;
  /** Killing temperature, early growth (KTMP). */
  killTempGrowth: number | null;
  /** Killing temperature, rest period (KTMPR). */
  killTempRest: number | null;
  /** Min / max length of the growing cycle, days. */
  growMinDays: number | null;
  growMaxDays: number | null;
  /** Max altitude, m (ALTMX). */
  altMax: number | null;
  perennial: boolean;
}

export interface SiteClimate {
  summary: FarmClimateSummary;
  /** Monthly climatology, index 0 = January. */
  monthlyMeanTemp: number[];
  monthlyMeanMinTemp: number[];
}

const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive';
const START_YEAR = 2015;
const END_YEAR = 2024;

/* ------------------------------------------------------------------ */
/* Climate                                                             */
/* ------------------------------------------------------------------ */

type ArchiveResponse = {
  latitude?: number;
  longitude?: number;
  elevation?: number;
  daily?: {
    time?: string[];
    temperature_2m_mean?: (number | null)[];
    temperature_2m_min?: (number | null)[];
    precipitation_sum?: (number | null)[];
  };
};

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Climate per ~1 km grid key, kept for the life of the server process. */
const climateCache = new Map<string, Promise<SiteClimate>>();

export function getSiteClimate(lat: number, lng: number): Promise<SiteClimate> {
  const key = `${lat.toFixed(2)},${lng.toFixed(2)}`;
  let pending = climateCache.get(key);
  if (!pending) {
    pending = fetchSiteClimate(Number(lat.toFixed(2)), Number(lng.toFixed(2)));
    pending.catch(() => climateCache.delete(key));
    climateCache.set(key, pending);
  }
  return pending;
}

async function fetchSiteClimate(lat: number, lng: number): Promise<SiteClimate> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    start_date: `${START_YEAR}-01-01`,
    end_date: `${END_YEAR}-12-31`,
    daily: 'temperature_2m_mean,temperature_2m_min,precipitation_sum',
    timezone: 'GMT',
  });
  const res = await fetch(`${ARCHIVE_URL}?${params}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Open-Meteo archive ${res.status}`);
  const data = (await res.json()) as ArchiveResponse;

  const time = data.daily?.time ?? [];
  const tMean = data.daily?.temperature_2m_mean ?? [];
  const tMinDaily = data.daily?.temperature_2m_min ?? [];
  const precip = data.daily?.precipitation_sum ?? [];
  if (time.length === 0) throw new Error('Open-Meteo archive: no data');

  const meanSum = new Array<number>(12).fill(0);
  const meanCount = new Array<number>(12).fill(0);
  const minSum = new Array<number>(12).fill(0);
  const minCount = new Array<number>(12).fill(0);
  let precipTotal = 0;
  const yearlyMin = new Map<number, number>();

  for (let i = 0; i < time.length; i++) {
    const year = Number(time[i].slice(0, 4));
    const month = Number(time[i].slice(5, 7)) - 1;
    const tm = tMean[i];
    const tn = tMinDaily[i];
    const p = precip[i];
    if (typeof tm === 'number') {
      meanSum[month] += tm;
      meanCount[month] += 1;
    }
    if (typeof tn === 'number') {
      minSum[month] += tn;
      minCount[month] += 1;
      const prev = yearlyMin.get(year);
      if (prev === undefined || tn < prev) yearlyMin.set(year, tn);
    }
    if (typeof p === 'number') precipTotal += p;
  }

  const monthlyMeanTemp = meanSum.map((s, m) => (meanCount[m] ? s / meanCount[m] : NaN));
  const monthlyMeanMinTemp = minSum.map((s, m) => (minCount[m] ? s / minCount[m] : NaN));
  if (monthlyMeanTemp.some(Number.isNaN)) throw new Error('Open-Meteo archive: incomplete data');

  const years = END_YEAR - START_YEAR + 1;
  const mins = [...yearlyMin.values()];
  const absoluteMin = mins.reduce((a, b) => a + b, 0) / Math.max(mins.length, 1);
  const meanTemperature = monthlyMeanTemp.reduce((a, b) => a + b, 0) / 12;

  return {
    summary: {
      latitude: data.latitude ?? lat,
      longitude: data.longitude ?? lng,
      elevation: typeof data.elevation === 'number' ? data.elevation : null,
      meanTemperature: round1(meanTemperature),
      annualPrecipitation: Math.round(precipTotal / years),
      absoluteMinTemperature: round1(absoluteMin),
      period: `${START_YEAR}–${END_YEAR}`,
    },
    monthlyMeanTemp,
    monthlyMeanMinTemp,
  };
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

/** EcoCrop trapezoid: 0 outside [min,max], 1 inside [optMin,optMax], linear between. */
function trapezoid(
  x: number,
  min: number,
  optMin: number,
  optMax: number,
  max: number
): number {
  if (x < min || x > max) return 0;
  if (x < optMin) return optMin > min ? (x - min) / (optMin - min) : 1;
  if (x > optMax) return max > optMax ? (max - x) / (max - optMax) : 1;
  return 1;
}

/** Fill a partially known envelope; null when the minimum data is missing. */
function envelope(
  min: number | null,
  optMin: number | null,
  optMax: number | null,
  max: number | null
): [number, number, number, number] | null {
  const lo = optMin ?? min;
  const hi = optMax ?? max;
  if (lo === null || hi === null) return null;
  return [min ?? lo, lo, hi, max ?? hi];
}

function growingWindowMonths(req: EcoRequirements): number {
  const days = req.growMinDays && req.growMinDays > 0 ? req.growMinDays : req.perennial ? 365 : 120;
  return Math.min(12, Math.max(1, Math.round(days / 30)));
}

function temperatureScore(req: EcoRequirements, climate: SiteClimate): number | null {
  const env = envelope(req.tMin, req.tOptMin, req.tOptMax, req.tMax);
  if (!env) return null;

  if (req.perennial) {
    // Perennials go dormant in winter: rate the mean temperature of their
    // growing season (warmest GMIN-long stretch of months) and handle winter
    // through the rest-period killing temperature.
    if (
      req.killTempRest !== null &&
      climate.summary.absoluteMinTemperature < req.killTempRest
    ) {
      return 0;
    }
    const season = growingWindowMonths(req);
    let warmest = -Infinity;
    for (let start = 0; start < 12; start++) {
      let sum = 0;
      for (let k = 0; k < season; k++) sum += climate.monthlyMeanTemp[(start + k) % 12];
      warmest = Math.max(warmest, sum / season);
      if (season === 12) break;
    }
    return trapezoid(warmest, ...env);
  }

  const months = growingWindowMonths(req);
  const monthScores = climate.monthlyMeanTemp.map((t, m) => {
    if (
      req.killTempGrowth !== null &&
      climate.monthlyMeanMinTemp[m] < req.killTempGrowth + 4
    ) {
      return 0;
    }
    return trapezoid(t, ...env);
  });

  let best = 0;
  for (let start = 0; start < 12; start++) {
    let worst = 1;
    for (let k = 0; k < months; k++) worst = Math.min(worst, monthScores[(start + k) % 12]);
    best = Math.max(best, worst);
    if (months === 12) break;
  }
  return best;
}

function rainfallScore(req: EcoRequirements, climate: SiteClimate): number | null {
  const env = envelope(req.rMin, req.rOptMin, req.rOptMax, req.rMax);
  if (!env) return null;
  return trapezoid(climate.summary.annualPrecipitation, ...env);
}

function altitudeFactor(req: EcoRequirements, climate: SiteClimate): number {
  const elev = climate.summary.elevation;
  if (req.altMax === null || elev === null || elev <= req.altMax) return 1;
  return Math.max(0, 1 - (elev - req.altMax) / 1000);
}

/**
 * 0–100, or null when the crop has neither a temperature nor a rainfall envelope.
 * Temperature / frost are hard limits; rainfall can at most halve the score,
 * because a deficit can be irrigated (Irrigation System step) and a surplus
 * drained, whereas a site's climate cannot be changed.
 */
export function suitabilityPercent(req: EcoRequirements, climate: SiteClimate): number | null {
  const temp = temperatureScore(req, climate);
  const rain = rainfallScore(req, climate);
  if (temp === null && rain === null) return null;
  const score = (temp ?? 1) * (rain === null ? 1 : 0.5 + 0.5 * rain);
  return Math.round(score * altitudeFactor(req, climate) * 100);
}
