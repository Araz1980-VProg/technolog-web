/**
 * Shared types for the Turkish Tapu / Parsel lookup (`/api/tapu`).
 * Type-only module: safe to import from both server and client code.
 */

export type TapuVertex = { lat: number; lng: number };

export type TapuErrorCode = 'not_found' | 'ambiguous' | 'unavailable';

export interface TapuLookupData {
  /** Outer ring of the parcel polygon (WGS84), without the closing duplicate. */
  vertices: TapuVertex[];
  /** Official parcel area in decares (1 decare = 1000 m²). */
  areaDecares: number | null;
  /** Arithmetic mean of the vertices (6 decimal places), same as map mode. */
  centerLat: number;
  centerLng: number;
  /** Elevation in meters at the center, from Open-Meteo (null if unavailable). */
  averageAltitude: number | null;
  /** Official names the user's input was matched to. */
  matched: {
    province: string;
    district: string;
    neighborhood: string;
    ada: number;
    parsel: number;
  };
}

export type TapuLookupResult =
  | { status: 'success'; data: TapuLookupData }
  | { status: 'error'; code: TapuErrorCode; candidates?: string[] };
