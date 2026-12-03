'use client';

/**
 * LandMapDrawerClient — actual Leaflet implementation.
 *
 * This file imports `react-leaflet` / `leaflet` at module scope, which touch
 * `window` as soon as they are evaluated. It must only ever be loaded via the
 * `next/dynamic(..., { ssr: false })` wrapper in `LandMapDrawer.tsx` — never
 * imported directly from a server component or statically from `page.tsx`.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import * as turf from '@turf/turf';
import 'leaflet/dist/leaflet.css';

export type LatLng = { lat: number; lng: number };

export interface LandGeoSummary {
  /** Arithmetic mean latitude of the polygon vertices (6 decimal places). */
  centerLat: number | null;
  /** Arithmetic mean longitude of the polygon vertices (6 decimal places). */
  centerLng: number | null;
  /** Elevation in meters at the center point, from the Open-Meteo API. */
  averageAltitude: number | null;
}

export interface LandMapDrawerClientProps {
  /** Called whenever the vertex list changes (add/undo/clear). */
  onVerticesChange: (vertices: LatLng[]) => void;
  /** Called whenever the computed area (in square meters) changes. */
  onAreaChange: (squareMeters: number | null) => void;
  /** Called whenever the center lat/lng/altitude summary changes. */
  onGeoSummaryChange?: (summary: LandGeoSummary) => void;
  /**
   * Vertices restored from parent wizard state after Step 1 remounts
   * (e.g. navigating Back from Step 2). Used only as the initial local
   * state — subsequent edits stay local and sync upward via callbacks.
   */
  initialVertices?: LatLng[];
  /** Initial map center. Defaults to a point in Turkey (Antalya region). */
  center?: LatLng;
  /** Initial zoom level. */
  zoom?: number;
  /** i18n strings supplied by the parent (page.tsx) via next-intl. */
  labels: {
    clear: string;
    undo: string;
    areaLabel: string;
    areaUnit: string;
    areaEmpty: string;
    hint: string;
    vertexCount: (count: number) => string;
    centerLatLabel: string;
    centerLngLabel: string;
    altitudeLabel: string;
    altitudeUnit: string;
    geoEmpty: string;
    /** Map style selector labels. English fallbacks are used for any key omitted. */
    mapStyles?: Partial<MapStyleLabels>;
  };
}

const DEFAULT_CENTER: LatLng = { lat: 36.8969, lng: 30.7133 }; // Antalya, Turkey
const DEFAULT_ZOOM = 15;

export type MapStyle = 'hybrid' | 'satellite' | 'streets';

export type MapStyleLabels = Record<MapStyle, string> & {
  /** Accessible name of the style selector group. */
  groupLabel: string;
};

// Tile providers only publish tiles up to a "native" zoom. Leaflet's
// TileLayer defaults to maxZoom 18, so any layer without an explicit value
// stops rendering at 18, and a layer without maxNativeZoom requests tiles
// that don't exist beyond the provider's limit. Each layer therefore sets
// maxNativeZoom (last level the provider serves) and maxZoom (how far Leaflet
// may stretch those tiles); the map's own maxZoom matches, so every layer
// keeps rendering at the deepest zoom.
//
// If World_Imagery shows "Map data not yet available" tiles in your area at
// the deepest level, lower IMAGERY_MAX_NATIVE_ZOOM to 18.
const MAX_DISPLAY_ZOOM = 20;
const IMAGERY_MAX_NATIVE_ZOOM = 19; // Esri World_Imagery
const REFERENCE_MAX_NATIVE_ZOOM = 18; // Esri World_Transportation / World_Boundaries_and_Places
const OSM_MAX_NATIVE_ZOOM = 19; // OpenStreetMap standard tiles

const MAP_STYLE_VALUES: MapStyle[] = ['hybrid', 'satellite', 'streets'];

const DEFAULT_STYLE_LABELS: MapStyleLabels = {
  groupLabel: 'Map style',
  hybrid: 'Hybrid',
  satellite: 'Satellite',
  streets: 'Streets',
};

// Leaflet's default marker icon paths break under bundlers unless re-pointed
// at the files react-leaflet ships. A small div-icon circle is used instead
// so no external icon assets are required at all.
const vertexIcon = L.divIcon({
  className: 'land-map-vertex-icon',
  html: '<span class="block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-farmGreen shadow"></span>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

/** Arithmetic mean of the polygon vertices, rounded to 6 decimal places. */
function computeCenter(vertices: LatLng[]): LatLng | null {
  if (vertices.length === 0) return null;
  const sum = vertices.reduce(
    (acc, v) => ({ lat: acc.lat + v.lat, lng: acc.lng + v.lng }),
    { lat: 0, lng: 0 }
  );
  const rawLat = sum.lat / vertices.length;
  const rawLng = sum.lng / vertices.length;
  return {
    lat: Number(rawLat.toFixed(6)),
    lng: Number(rawLng.toFixed(6)),
  };
}

function ClickCapture({ onMapClick }: { onMapClick: (latlng: LatLng) => void }) {
  useMapEvents({
    click(e) {
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

/** Fit the map to restored polygon vertices once on mount. */
function FitBoundsOnce({ vertices }: { vertices: LatLng[] }) {
  const map = useMap();
  const didFit = useRef(false);

  useEffect(() => {
    if (didFit.current || vertices.length < 2) return;
    didFit.current = true;
    const bounds = L.latLngBounds(vertices.map((v) => [v.lat, v.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 18 });
  }, [map, vertices]);

  return null;
}

/** Computes the polygon area in square meters (geodesic). */
function computeAreaInSquareMeters(vertices: LatLng[]): number | null {
  if (vertices.length < 3) return null;
  const ring = vertices.map((v) => [v.lng, v.lat]);
  // GeoJSON polygons must be closed (first point === last point).
  ring.push(ring[0]);
  return turf.area(turf.polygon([ring]));
}

export default function LandMapDrawerClient({
  onVerticesChange,
  onAreaChange,
  onGeoSummaryChange,
  initialVertices,
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  labels,
}: LandMapDrawerClientProps) {
  // Seed from parent so remounting Step 1 (Back from later steps) restores
  // the drawn polygon instead of wiping parent state via the sync effects.
  const [vertices, setVertices] = useState<LatLng[]>(() => initialVertices ?? []);
  const [averageAltitude, setAverageAltitude] = useState<number | null>(null);
  const [mapStyle, setMapStyle] = useState<MapStyle>('hybrid');
  const mapRef = useRef<L.Map | null>(null);
  const styleControlRef = useRef<HTMLDivElement | null>(null);
  const styleLabels: MapStyleLabels = { ...DEFAULT_STYLE_LABELS, ...labels.mapStyles };
  const mapCenter = useMemo(() => {
    if (!initialVertices || initialVertices.length === 0) return center;
    return computeCenter(initialVertices) ?? center;
  }, [initialVertices, center]);

  // Keep clicks/drags/scroll on the style control from reaching Leaflet so
  // selecting an option never adds a polygon vertex or pans/zooms the map.
  useEffect(() => {
    const el = styleControlRef.current;
    if (!el) return;
    L.DomEvent.disableClickPropagation(el);
    L.DomEvent.disableScrollPropagation(el);
  }, []);

  const areaSquareMeters = useMemo(() => computeAreaInSquareMeters(vertices), [vertices]);
  const polygonCenter = useMemo(() => computeCenter(vertices), [vertices]);

  useEffect(() => {
    onVerticesChange(vertices);
  }, [vertices, onVerticesChange]);

  useEffect(() => {
    onAreaChange(areaSquareMeters);
  }, [areaSquareMeters, onAreaChange]);

  // Whenever the center point updates, fetch its elevation from the free
  // Open-Meteo elevation endpoint.
  useEffect(() => {
    if (!polygonCenter) {
      setAverageAltitude(null);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/elevation?latitude=${polygonCenter.lat}&longitude=${polygonCenter.lng}`
        );
        if (!res.ok) throw new Error('Elevation request failed');
        const data = await res.json();
        const elevation = Array.isArray(data?.elevation) ? data.elevation[0] : null;
        if (!cancelled) {
          setAverageAltitude(typeof elevation === 'number' ? elevation : null);
        }
      } catch {
        if (!cancelled) setAverageAltitude(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [polygonCenter?.lat, polygonCenter?.lng]);

  useEffect(() => {
    onGeoSummaryChange?.({
      centerLat: polygonCenter?.lat ?? null,
      centerLng: polygonCenter?.lng ?? null,
      averageAltitude,
    });
  }, [polygonCenter, averageAltitude, onGeoSummaryChange]);

  const handleMapClick = useCallback((latlng: LatLng) => {
    setVertices((prev) => [...prev, latlng]);
  }, []);

  const handleUndo = useCallback(() => {
    setVertices((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    setVertices([]);
  }, []);

  const polygonPositions = useMemo<[number, number][]>(
    () => vertices.map((v) => [v.lat, v.lng]),
    [vertices]
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="farm-map-container relative isolate z-0 h-80 w-full overflow-hidden rounded-lg border border-[#1B6C1E]/30 sm:h-96">
        <MapContainer
          center={[mapCenter.lat, mapCenter.lng]}
          zoom={zoom}
          scrollWheelZoom
          maxZoom={MAX_DISPLAY_ZOOM}
          className="h-full w-full"
          ref={mapRef}
        >
          {initialVertices && initialVertices.length >= 2 && (
            <FitBoundsOnce vertices={initialVertices} />
          )}
          {mapStyle === 'streets' ? (
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxNativeZoom={OSM_MAX_NATIVE_ZOOM}
              maxZoom={MAX_DISPLAY_ZOOM}
              zIndex={1}
            />
          ) : (
            <>
              <TileLayer
                attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxNativeZoom={IMAGERY_MAX_NATIVE_ZOOM}
                maxZoom={MAX_DISPLAY_ZOOM}
                zIndex={1}
              />
              {mapStyle === 'hybrid' && (
                <>
                  <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
                    attribution=""
                    maxNativeZoom={REFERENCE_MAX_NATIVE_ZOOM}
                    maxZoom={MAX_DISPLAY_ZOOM}
                    zIndex={2}
                  />
                  <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                    attribution=""
                    maxNativeZoom={REFERENCE_MAX_NATIVE_ZOOM}
                    maxZoom={MAX_DISPLAY_ZOOM}
                    zIndex={3}
                  />
                </>
              )}
            </>
          )}
          <ClickCapture onMapClick={handleMapClick} />
          {vertices.map((v, idx) => (
            <Marker key={`${v.lat}-${v.lng}-${idx}`} position={[v.lat, v.lng]} icon={vertexIcon} />
          ))}
          {vertices.length >= 3 && (
            <Polygon
              positions={polygonPositions}
              pathOptions={{ color: '#6DD100', fillColor: '#6DD100', fillOpacity: 0.25, weight: 2 }}
            />
          )}
        </MapContainer>

        <div className="pointer-events-none absolute bottom-3 left-3 z-[500] rounded-md bg-[#0D150F]/80 px-3 py-1.5 text-xs text-gray-200 backdrop-blur-sm">
          {labels.hint}
        </div>

        <div
          ref={styleControlRef}
          role="radiogroup"
          aria-label={styleLabels.groupLabel}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="absolute bottom-3 right-3 z-[1000] flex items-center gap-2 rounded-full border border-white/10 bg-[#0D150F]/85 px-2.5 py-1.5 text-xs text-gray-200 shadow-lg backdrop-blur-sm"
        >
          {MAP_STYLE_VALUES.map((value) => (
            <label
              key={value}
              className={[
                'flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 transition-colors',
                mapStyle === value ? 'bg-farmLime/20 text-farmLime' : 'text-gray-300 hover:text-gray-100',
              ].join(' ')}
            >
              <input
                type="radio"
                name="land-map-style"
                value={value}
                checked={mapStyle === value}
                onChange={() => setMapStyle(value)}
                className="h-3 w-3 accent-farmLime"
              />
              <span>{styleLabels[value]}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={vertices.length === 0}
            className={[
              'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors',
              vertices.length === 0
                ? 'cursor-not-allowed border-[#1B6C1E]/20 text-gray-600'
                : 'border-farmGreen/40 text-farmLime hover:bg-farmLime/10',
            ].join(' ')}
          >
            {labels.undo}
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={vertices.length === 0}
            className={[
              'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors',
              vertices.length === 0
                ? 'cursor-not-allowed border-[#1B6C1E]/20 text-gray-600'
                : 'border-red-500/40 text-red-400 hover:bg-red-500/10',
            ].join(' ')}
          >
            {labels.clear}
          </button>
        </div>

        <span className="text-xs text-gray-400">{labels.vertexCount(vertices.length)}</span>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="rounded-md bg-farmLime/10 px-4 py-3 text-sm">
          <span className="font-medium text-gray-200">{labels.areaLabel} </span>
          {areaSquareMeters !== null ? (
            <span className="font-semibold text-farmLime">
              {areaSquareMeters.toLocaleString(undefined, { maximumFractionDigits: 2 })} {labels.areaUnit}
            </span>
          ) : (
            <span className="text-gray-500">{labels.areaEmpty}</span>
          )}
        </div>

        <div className="rounded-md bg-farmLime/10 px-4 py-3 text-sm">
          <span className="font-medium text-gray-200">{labels.centerLatLabel} </span>
          {polygonCenter !== null ? (
            <span className="font-semibold text-farmLime">{polygonCenter.lat.toFixed(6)}</span>
          ) : (
            <span className="text-gray-500">{labels.geoEmpty}</span>
          )}
        </div>

        <div className="rounded-md bg-farmLime/10 px-4 py-3 text-sm">
          <span className="font-medium text-gray-200">{labels.centerLngLabel} </span>
          {polygonCenter !== null ? (
            <span className="font-semibold text-farmLime">{polygonCenter.lng.toFixed(6)}</span>
          ) : (
            <span className="text-gray-500">{labels.geoEmpty}</span>
          )}
        </div>

        <div className="rounded-md bg-farmLime/10 px-4 py-3 text-sm">
          <span className="font-medium text-gray-200">{labels.altitudeLabel} </span>
          {polygonCenter !== null && averageAltitude !== null ? (
            <span className="font-semibold text-farmLime">
              {averageAltitude.toLocaleString(undefined, { maximumFractionDigits: 1 })} {labels.altitudeUnit}
            </span>
          ) : (
            <span className="text-gray-500">{labels.geoEmpty}</span>
          )}
        </div>
      </div>
    </div>
  );
}
