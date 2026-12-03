'use client';

/**
 * LandMapDrawer — public entry point for the Step 1 "Land on map" option.
 *
 * Leaflet reads `window`/`document` at import time, which breaks Next.js
 * server-side rendering ("window is not defined"). We therefore load the
 * real implementation (`LandMapDrawerClient`) through `next/dynamic` with
 * `ssr: false`, so it is only ever evaluated in the browser.
 */

import dynamic from 'next/dynamic';
import type { LandMapDrawerClientProps, LatLng } from './LandMapDrawerClient';

export type { LatLng, LandMapDrawerClientProps, LandGeoSummary } from './LandMapDrawerClient';

const LandMapDrawerClient = dynamic(() => import('./LandMapDrawerClient'), {
  ssr: false,
  loading: () => (
    <div className="flex h-80 w-full items-center justify-center rounded-lg border border-[#1B6C1E]/30 bg-[#0D150F] sm:h-96">
      <span className="text-sm text-gray-400">Loading map…</span>
    </div>
  ),
});

export default function LandMapDrawer(props: LandMapDrawerClientProps) {
  return <LandMapDrawerClient {...props} />;
}
