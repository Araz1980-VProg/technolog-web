/**
 * Shared crop row shape for Farm Builder Step 2.
 * Mapped from `unified_crop_database.json` (and optional derived fields).
 */

export interface FarmCropRow {
  /** Stable id — `crop_id` from the unified database. */
  id: string;
  turkishName: string;
  scientificName: string;
  /** Mapped from `crop_group`. */
  category: string;
  /** Percent 0–100 when available; null if the dataset has no score. */
  suitabilityPercent: number | null;
  /** Short water label when derivable; otherwise empty (UI shows "—"). */
  waterRequirement: string;
  /** Annual / Perennial / etc. when derivable. */
  cycleType: string;
  /** Estimated yield in kg/decare when available. */
  yieldKgPerDecare: number | null;
  /** Image URL when available; null → placeholder thumbnail. */
  imageUrl: string | null;
}

/** Farm-site climate used for the suitability score (Open-Meteo ERA5 archive). */
export interface FarmClimateSummary {
  latitude: number;
  longitude: number;
  /** Elevation of the site in meters (Open-Meteo DEM). */
  elevation: number | null;
  /** Mean annual air temperature, °C. */
  meanTemperature: number;
  /** Mean annual precipitation, mm/year. */
  annualPrecipitation: number;
  /** Mean of each year's lowest daily minimum temperature, °C. */
  absoluteMinTemperature: number;
  /** Years averaged, e.g. "2015–2024". */
  period: string;
}

export interface CropsApiResponse {
  crops: FarmCropRow[];
  categories: string[];
  /** Present when a farm location was supplied and climate data was fetched. */
  climate?: FarmClimateSummary | null;
  /** True when a location was supplied but climate data could not be fetched. */
  climateError?: boolean;
}
