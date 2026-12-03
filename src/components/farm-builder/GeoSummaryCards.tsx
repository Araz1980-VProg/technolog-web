/**
 * Four read-only output cards (area, center latitude/longitude, average
 * altitude) styled identically to the map-mode summary in LandMapDrawerClient.
 * Used by the Turkish Tapu / Parsel mode.
 */

export interface GeoSummaryCardsLabels {
  areaLabel: string;
  areaUnit: string;
  centerLatLabel: string;
  centerLngLabel: string;
  altitudeLabel: string;
  altitudeUnit: string;
  /** Placeholder shown while a value is unavailable. */
  empty: string;
}

interface GeoSummaryCardsProps {
  labels: GeoSummaryCardsLabels;
  areaDecares: number | null;
  centerLat: number | null;
  centerLng: number | null;
  averageAltitude: number | null;
}

const CARD_CLASS = 'rounded-md bg-farmLime/10 px-4 py-3 text-sm';

export default function GeoSummaryCards({
  labels,
  areaDecares,
  centerLat,
  centerLng,
  averageAltitude,
}: GeoSummaryCardsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className={CARD_CLASS}>
        <span className="font-medium text-gray-200">{labels.areaLabel} </span>
        {areaDecares !== null ? (
          <span className="font-semibold text-farmLime">
            {areaDecares.toLocaleString(undefined, { maximumFractionDigits: 2 })} {labels.areaUnit}
          </span>
        ) : (
          <span className="text-gray-500">{labels.empty}</span>
        )}
      </div>

      <div className={CARD_CLASS}>
        <span className="font-medium text-gray-200">{labels.centerLatLabel} </span>
        {centerLat !== null ? (
          <span className="font-semibold text-farmLime">{centerLat.toFixed(6)}</span>
        ) : (
          <span className="text-gray-500">{labels.empty}</span>
        )}
      </div>

      <div className={CARD_CLASS}>
        <span className="font-medium text-gray-200">{labels.centerLngLabel} </span>
        {centerLng !== null ? (
          <span className="font-semibold text-farmLime">{centerLng.toFixed(6)}</span>
        ) : (
          <span className="text-gray-500">{labels.empty}</span>
        )}
      </div>

      <div className={CARD_CLASS}>
        <span className="font-medium text-gray-200">{labels.altitudeLabel} </span>
        {averageAltitude !== null ? (
          <span className="font-semibold text-farmLime">
            {averageAltitude.toLocaleString(undefined, { maximumFractionDigits: 1 })} {labels.altitudeUnit}
          </span>
        ) : (
          <span className="text-gray-500">{labels.empty}</span>
        )}
      </div>
    </div>
  );
}
