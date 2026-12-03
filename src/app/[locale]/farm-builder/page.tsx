'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import LandMapDrawer, { type LatLng, type LandGeoSummary } from '@/components/farm-builder/LandMapDrawer';
import GeoSummaryCards from '@/components/farm-builder/GeoSummaryCards';
import CropSelectionStep from '@/components/farm-builder/CropSelectionStep';
import FarmPlanSteps, { useFarmPlan, useLandShareControls, LandShareFooter, LAND_TEXT } from '@/components/farm-builder/FarmPlanSteps';
import type { FarmCropRow } from '@/lib/crop-types';
import type { TapuErrorCode, TapuLookupResult } from '@/lib/tapu-types';


/**
 * Farm Builder theme accents — sampled directly from the feature icon
 * (image-(19).webp). Do not replace with generic Tailwind greens.
 *
 * Registered as real Tailwind utilities via `@theme` in globals.css
 * (farmLime / farmGreen / farmDark) so they compile reliably under
 * Turbopack instead of relying on arbitrary value classes.
 *
 *   farmLime: #6DD100  (RGB 109, 209, 0)   — highlights / tints / focus rings
 *   farmGreen: #1B8C24  (RGB 27, 140, 36)   — primary accent (active state)
 *   farmDark:  #1B6C1E  (RGB 27, 108, 30)   — hover / pressed / emphasis text
 */

type LandMode = 'map' | 'hypothetical' | 'tapu';

const STEP_IDS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const LAND_STORAGE_KEY = 'technolog-farm-builder-land-v1';

const EMPTY_GEO_SUMMARY: LandGeoSummary = {
  centerLat: null,
  centerLng: null,
  averageAltitude: null,
};

/** Committed land payload captured when leaving Step 1 via Next. */
export type LandDetails =
  | {
      mode: 'map';
      vertices: LatLng[];
      areaSquareMeters: number | null;
      geoSummary: LandGeoSummary;
    }
  | {
      mode: 'hypothetical';
      widthMeters: string;
      lengthMeters: string;
      areaSquareMeters: number;
    }
  | {
      mode: 'tapu';
      province: string;
      district: string;
      neighborhood: string;
      ada: string;
      parsel: string;
      queryKey: string | null;
      lookup: TapuLookupResult | null;
    };

type PersistedLandState = {
  activeStep: number;
  landMode: LandMode | null;
  widthMeters: string;
  lengthMeters: string;
  mapVertices: LatLng[];
  mapAreaSquareMeters: number | null;
  mapGeoSummary: LandGeoSummary;
  tapuProvince: string;
  tapuDistrict: string;
  tapuNeighborhood: string;
  tapuAda: string;
  tapuParsel: string;
  tapuResponse: { key: string; result: TapuLookupResult } | null;
  landDetails: LandDetails | null;
  /** Step 2 — selected farm crop list (survives step transitions + refresh). */
  farmCropList: FarmCropRow[];
};

function readPersistedLandState(): PersistedLandState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(LAND_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedLandState;
  } catch {
    return null;
  }
}

function writePersistedLandState(state: PersistedLandState) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(LAND_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota / private mode — live React state still covers in-session navigation.
  }
}

export default function FarmBuilderPage() {
  const locale = useLocale();
  const isRtl = locale === 'fa';
  const t = useTranslations('FarmBuilder');

  const [activeStep, setActiveStep] = useState<number>(1);

  // Step 1 state — lifted here so Step transitions (unmount of Step 1 UI) never drop input.
  const [landMode, setLandMode] = useState<LandMode | null>(null);
  const [widthMeters, setWidthMeters] = useState<string>('');
  const [lengthMeters, setLengthMeters] = useState<string>('');

  // Step 1 — Land on map (polygon drawing)
  const [mapVertices, setMapVertices] = useState<LatLng[]>([]);
  const [mapAreaSquareMeters, setMapAreaSquareMeters] = useState<number | null>(null);
  const [mapGeoSummary, setMapGeoSummary] = useState<LandGeoSummary>(EMPTY_GEO_SUMMARY);

  const handleMapVerticesChange = useCallback((vertices: LatLng[]) => {
    setMapVertices(vertices);
  }, []);

  const handleMapAreaChange = useCallback((squareMeters: number | null) => {
    setMapAreaSquareMeters(squareMeters);
  }, []);

  const handleMapGeoSummaryChange = useCallback((summary: LandGeoSummary) => {
    setMapGeoSummary(summary);
  }, []);

  // Step 1 — Turkish Tapu / Parsel fields
  const [tapuProvince, setTapuProvince] = useState<string>('');
  const [tapuDistrict, setTapuDistrict] = useState<string>('');
  const [tapuNeighborhood, setTapuNeighborhood] = useState<string>('');
  const [tapuAda, setTapuAda] = useState<string>('');
  const [tapuParsel, setTapuParsel] = useState<string>('');

  /** Snapshot committed when the user clicks Next from Step 1. */
  const [landDetails, setLandDetails] = useState<LandDetails | null>(null);

  /** Step 2 — Farm Crop List (lifted so Step 1 ↔ 2 ↔ 3 never drops selections). */
  const [farmCropList, setFarmCropList] = useState<FarmCropRow[]>([]);

  const [tapuResponse, setTapuResponse] = useState<{ key: string; result: TapuLookupResult } | null>(null);

  // Hydrate from sessionStorage after mount (avoids SSR mismatch).
  // Persist is gated on hasHydrated so the empty first render cannot wipe storage.
  const [hasHydrated, setHasHydrated] = useState(false);
  useEffect(() => {
    const saved = readPersistedLandState();
    if (saved) {
      setActiveStep(saved.activeStep);
      setLandMode(saved.landMode);
      setWidthMeters(saved.widthMeters);
      setLengthMeters(saved.lengthMeters);
      setMapVertices(saved.mapVertices ?? []);
      setMapAreaSquareMeters(saved.mapAreaSquareMeters ?? null);
      setMapGeoSummary(saved.mapGeoSummary ?? EMPTY_GEO_SUMMARY);
      setTapuProvince(saved.tapuProvince);
      setTapuDistrict(saved.tapuDistrict);
      setTapuNeighborhood(saved.tapuNeighborhood);
      setTapuAda(saved.tapuAda);
      setTapuParsel(saved.tapuParsel);
      setTapuResponse(saved.tapuResponse);
      setLandDetails(saved.landDetails);
      setFarmCropList(Array.isArray(saved.farmCropList) ? saved.farmCropList : []);
    }
    setHasHydrated(true);
  }, []);

  const steps = useMemo(
    () => STEP_IDS.map((id) => ({ id, title: t(`steps.${id}`) })),
    [t]
  );

  const areaSquareMeters = useMemo(() => {
    const width = parseFloat(widthMeters);
    const length = parseFloat(lengthMeters);
    if (!Number.isFinite(width) || !Number.isFinite(length) || width <= 0 || length <= 0) {
      return null;
    }
    return width * length;
  }, [widthMeters, lengthMeters]);

  const isTapuValid = useMemo(() => {
    const adaNum = Number(tapuAda);
    const parselNum = Number(tapuParsel);
    return (
      tapuProvince.trim().length > 0 &&
      tapuDistrict.trim().length > 0 &&
      tapuNeighborhood.trim().length > 0 &&
      Number.isFinite(adaNum) &&
      adaNum > 0 &&
      Number.isFinite(parselNum) &&
      parselNum > 0
    );
  }, [tapuProvince, tapuDistrict, tapuNeighborhood, tapuAda, tapuParsel]);

  // Parcel lookup is keyed by the trimmed inputs: the key doubles as the effect
  // dependency and lets us derive the "loading" state without setting state
  // synchronously inside the effect.
  const tapuQueryKey = useMemo(
    () =>
      landMode === 'tapu' && isTapuValid
        ? JSON.stringify({
            province: tapuProvince.trim(),
            district: tapuDistrict.trim(),
            neighborhood: tapuNeighborhood.trim(),
            ada: tapuAda.trim(),
            parsel: tapuParsel.trim(),
          })
        : null,
    [landMode, isTapuValid, tapuProvince, tapuDistrict, tapuNeighborhood, tapuAda, tapuParsel]
  );

  useEffect(() => {
    if (tapuQueryKey === null) return;

    // Skip refetch when session restore already has a matching result.
    if (tapuResponse?.key === tapuQueryKey) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      let result: TapuLookupResult;
      try {
        const params = new URLSearchParams(JSON.parse(tapuQueryKey) as Record<string, string>);
        const res = await fetch(`/api/tapu?${params.toString()}`, { signal: controller.signal });
        const json = (await res.json()) as
          | { ok: true; data: Extract<TapuLookupResult, { status: 'success' }>['data'] }
          | { ok: false; code?: TapuErrorCode; candidates?: string[] };
        result = json.ok
          ? { status: 'success', data: json.data }
          : { status: 'error', code: json.code ?? 'unavailable', candidates: json.candidates };
      } catch {
        if (controller.signal.aborted) return;
        result = { status: 'error', code: 'unavailable' };
      }
      setTapuResponse({ key: tapuQueryKey, result });
    }, 600); // debounce typing

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [tapuQueryKey, tapuResponse?.key]);

  const tapuLookup: TapuLookupResult | { status: 'idle' } | { status: 'loading' } =
    tapuQueryKey === null
      ? { status: 'idle' }
      : tapuResponse?.key === tapuQueryKey
      ? tapuResponse.result
      : { status: 'loading' };

  const tapuData = tapuLookup.status === 'success' ? tapuLookup.data : null;

  const tapuErrorMessage = (): string | null => {
    if (tapuLookup.status !== 'error') return null;
    if (tapuLookup.code === 'ambiguous') {
      return t('step1.tapuLookup.ambiguous', { candidates: (tapuLookup.candidates ?? []).join(', ') });
    }
    return t(tapuLookup.code === 'not_found' ? 'step1.tapuLookup.notFound' : 'step1.tapuLookup.unavailable');
  };

  const isStepOneValid = useMemo(() => {
    if (landMode === 'map') return mapVertices.length >= 3;
    if (landMode === 'hypothetical') return areaSquareMeters !== null;
    if (landMode === 'tapu') return isTapuValid;
    return false;
  }, [landMode, mapVertices, areaSquareMeters, isTapuValid]);

  const isStepTwoValid = farmCropList.length > 0;

  const canGoNext =
    activeStep === 1 ? isStepOneValid : activeStep === 2 ? isStepTwoValid : true;

  /** Farm center for Step 2 suitability — map polygon or Tapu parcel; none for hypothetical land. */
  const farmLocation = useMemo(() => {
    if (landDetails?.mode === 'map') {
      const { centerLat, centerLng } = landDetails.geoSummary;
      return centerLat !== null && centerLng !== null ? { lat: centerLat, lng: centerLng } : null;
    }
    if (landDetails?.mode === 'tapu' && landDetails.lookup?.status === 'success') {
      const { centerLat, centerLng } = landDetails.lookup.data;
      return { lat: centerLat, lng: centerLng };
    }
    return null;
  }, [landDetails]);

  // Steps 3–8 planning state (persisted separately from Step 1/2).
  const [farmPlan, setFarmPlan] = useFarmPlan();

  /** Land area in m² for Steps 3–8, from whichever Step 1 mode was committed. */
  const landAreaM2 = useMemo(() => {
    if (!landDetails) return null;
    if (landDetails.mode === 'map' || landDetails.mode === 'hypothetical') return landDetails.areaSquareMeters ?? null;
    if (landDetails.lookup?.status === 'success' && landDetails.lookup.data.areaDecares !== null) {
      return landDetails.lookup.data.areaDecares * 1000;
    }
    return null;
  }, [landDetails]);

  const landLabel = useMemo(() => {
    if (!landDetails) return '—';
    if (landDetails.mode === 'map') return t('step1.mapOption.title');
    if (landDetails.mode === 'hypothetical') {
      return `${t('step1.hypotheticalOption.title')} (${landDetails.widthMeters} × ${landDetails.lengthMeters} m)`;
    }
    if (landDetails.lookup?.status === 'success') {
      const m = landDetails.lookup.data.matched;
      return `${m.province} / ${m.district} / ${m.neighborhood} — ${m.ada}/${m.parsel}`;
    }
    return `${landDetails.province} / ${landDetails.district} — ${landDetails.ada}/${landDetails.parsel}`;
  }, [landDetails, t]);

  const landControls = useLandShareControls(farmCropList, farmPlan, setFarmPlan, landAreaM2);
  const landLoc = (locale === 'fa' || locale === 'tr' ? locale : 'en') as 'en' | 'fa' | 'tr';

  const handleFarmCropListChange = useCallback((crops: FarmCropRow[]) => {
    setFarmCropList(crops);
  }, []);

  const buildLandDetails = useCallback((): LandDetails | null => {
    if (landMode === 'map') {
      return {
        mode: 'map',
        vertices: mapVertices,
        areaSquareMeters: mapAreaSquareMeters,
        geoSummary: mapGeoSummary,
      };
    }
    if (landMode === 'hypothetical' && areaSquareMeters !== null) {
      return {
        mode: 'hypothetical',
        widthMeters,
        lengthMeters,
        areaSquareMeters,
      };
    }
    if (landMode === 'tapu') {
      return {
        mode: 'tapu',
        province: tapuProvince,
        district: tapuDistrict,
        neighborhood: tapuNeighborhood,
        ada: tapuAda,
        parsel: tapuParsel,
        queryKey: tapuQueryKey,
        lookup: tapuLookup.status === 'idle' || tapuLookup.status === 'loading' ? null : tapuLookup,
      };
    }
    return null;
  }, [
    landMode,
    mapVertices,
    mapAreaSquareMeters,
    mapGeoSummary,
    areaSquareMeters,
    widthMeters,
    lengthMeters,
    tapuProvince,
    tapuDistrict,
    tapuNeighborhood,
    tapuAda,
    tapuParsel,
    tapuQueryKey,
    tapuLookup,
  ]);

  // Keep sessionStorage in sync so a refresh mid-wizard restores land input.
  useEffect(() => {
    if (!hasHydrated) return;
    writePersistedLandState({
      activeStep,
      landMode,
      widthMeters,
      lengthMeters,
      mapVertices,
      mapAreaSquareMeters,
      mapGeoSummary,
      tapuProvince,
      tapuDistrict,
      tapuNeighborhood,
      tapuAda,
      tapuParsel,
      tapuResponse,
      landDetails,
      farmCropList,
    });
  }, [
    hasHydrated,
    activeStep,
    landMode,
    widthMeters,
    lengthMeters,
    mapVertices,
    mapAreaSquareMeters,
    mapGeoSummary,
    tapuProvince,
    tapuDistrict,
    tapuNeighborhood,
    tapuAda,
    tapuParsel,
    tapuResponse,
    landDetails,
    farmCropList,
  ]);

  /** Re-apply a committed snapshot into live Step 1 fields (Back / tab navigation). */
  const restoreLandDetails = useCallback((snapshot: LandDetails) => {
    setLandMode(snapshot.mode);
    if (snapshot.mode === 'map') {
      setMapVertices(snapshot.vertices);
      setMapAreaSquareMeters(snapshot.areaSquareMeters);
      setMapGeoSummary(snapshot.geoSummary);
    } else if (snapshot.mode === 'hypothetical') {
      setWidthMeters(snapshot.widthMeters);
      setLengthMeters(snapshot.lengthMeters);
    } else {
      setTapuProvince(snapshot.province);
      setTapuDistrict(snapshot.district);
      setTapuNeighborhood(snapshot.neighborhood);
      setTapuAda(snapshot.ada);
      setTapuParsel(snapshot.parsel);
      if (snapshot.queryKey && snapshot.lookup) {
        setTapuResponse({ key: snapshot.queryKey, result: snapshot.lookup });
      }
    }
  }, []);

  const handleNext = () => {
    if (!canGoNext) return;
    if (activeStep === 1) {
      const snapshot = buildLandDetails();
      if (snapshot) setLandDetails(snapshot);
    }
    setActiveStep((prev) => Math.min(prev + 1, steps.length));
  };

  const handlePrevious = () => {
    if (activeStep > 1 && activeStep - 1 === 1 && landDetails) {
      restoreLandDetails(landDetails);
    }
    setActiveStep((prev) => Math.max(prev - 1, 1));
  };

  const handleTabClick = (stepId: number) => {
    if (stepId <= activeStep || (stepId === activeStep + 1 && canGoNext)) {
      if (activeStep === 1 && stepId > 1) {
        const snapshot = buildLandDetails();
        if (snapshot) setLandDetails(snapshot);
      }
      if (stepId === 1 && activeStep !== 1 && landDetails) {
        restoreLandDetails(landDetails);
      }
      setActiveStep(stepId);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#0D150F]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-6">
          <h1 className="text-xl font-bold text-white sm:text-2xl">{t('pageTitle')}</h1>
          <p className="mt-1 text-sm text-gray-300">
            {t('stepIndicator', { current: activeStep, total: steps.length })} &mdash;{' '}
            {steps[activeStep - 1].title}
          </p>
        </header>

        {/* Tab / stepper bar */}
        <nav
          aria-label={t('stepsNavLabel')}
          className="mb-6 overflow-x-auto rounded-lg border border-[#1B6C1E]/30 bg-[#132017]"
        >
          <ul className="flex min-w-max divide-x divide-[#1B6C1E]/30 rtl:divide-x-reverse">
            {steps.map((step) => {
              const isActive = step.id === activeStep;
              const isCompleted = step.id < activeStep;
              const isDisabled = step.id > activeStep && !(step.id === activeStep + 1 && canGoNext);

              return (
                <li key={step.id} className="shrink-0">
                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleTabClick(step.id)}
                    aria-current={isActive ? 'step' : undefined}
                    className={[
                      'flex min-w-[110px] flex-col items-center gap-1 px-3 py-3 text-xs font-medium transition-colors sm:min-w-[130px] sm:text-sm',
                      isActive
                        ? 'border-b-2 border-farmLime text-farmLime'
                        : isCompleted
                        ? 'border-b-2 border-transparent text-gray-400 hover:text-farmLime'
                        : 'border-b-2 border-transparent text-gray-600',
                      isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold',
                        isActive
                          ? 'bg-farmGreen text-white'
                          : isCompleted
                          ? 'bg-farmLime/20 text-farmLime'
                          : 'bg-[#1B6C1E]/20 text-gray-500',
                      ].join(' ')}
                    >
                      {step.id}
                    </span>
                    <span className="whitespace-nowrap">{step.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Step content */}
        <main className="rounded-lg border border-[#1B6C1E]/30 bg-[#132017] p-4 shadow-sm sm:p-6">
          {activeStep === 1 && (
            <section>
              <h2 className="mb-4 text-lg font-semibold text-white">{t('step1.heading')}</h2>

              <fieldset className="mb-6">
                <legend className="mb-3 text-sm font-medium text-gray-200">{t('step1.question')}</legend>

                <div className="grid gap-3 sm:grid-cols-3">
                  <label
                    className={[
                      'flex flex-1 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                      landMode === 'map'
                        ? 'border-farmGreen bg-farmLime/10'
                        : 'border-[#1B6C1E]/30 hover:border-farmGreen/40',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="landMode"
                      value="map"
                      checked={landMode === 'map'}
                      onChange={() => setLandMode('map')}
                      className="mt-1 h-4 w-4 accent-farmGreen focus:ring-farmLime"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {t('step1.mapOption.title')}
                      </span>
                      <span className="block text-xs text-gray-400">{t('step1.mapOption.description')}</span>
                    </span>
                  </label>

                  <label
                    className={[
                      'flex flex-1 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                      landMode === 'hypothetical'
                        ? 'border-farmGreen bg-farmLime/10'
                        : 'border-[#1B6C1E]/30 hover:border-farmGreen/40',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="landMode"
                      value="hypothetical"
                      checked={landMode === 'hypothetical'}
                      onChange={() => setLandMode('hypothetical')}
                      className="mt-1 h-4 w-4 accent-farmGreen focus:ring-farmLime"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {t('step1.hypotheticalOption.title')}
                      </span>
                      <span className="block text-xs text-gray-400">
                        {t('step1.hypotheticalOption.description')}
                      </span>
                    </span>
                  </label>
                  <label
                    className={[
                      'flex flex-1 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                      landMode === 'tapu'
                        ? 'border-farmGreen bg-farmLime/10'
                        : 'border-[#1B6C1E]/30 hover:border-farmGreen/40',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="landMode"
                      value="tapu"
                      checked={landMode === 'tapu'}
                      onChange={() => setLandMode('tapu')}
                      className="mt-1 h-4 w-4 accent-farmGreen focus:ring-farmLime"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {t('step1.tapuOption.title')}
                      </span>
                      <span className="block text-xs text-gray-400">
                        {t('step1.tapuOption.description')}
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>

              {landMode === 'map' && (
                <LandMapDrawer
                  initialVertices={mapVertices}
                  onVerticesChange={handleMapVerticesChange}
                  onAreaChange={handleMapAreaChange}
                  onGeoSummaryChange={handleMapGeoSummaryChange}
                  labels={{
                    clear: t('step1.mapDrawer.clear'),
                    undo: t('step1.mapDrawer.undo'),
                    areaLabel: t('step1.mapDrawer.areaLabel'),
                    areaUnit: t('step1.mapDrawer.areaUnit'),
                    areaEmpty: t('step1.mapDrawer.areaEmpty'),
                    hint: t('step1.mapDrawer.hint'),
                    vertexCount: (count) => t('step1.mapDrawer.vertexCount', { count }),
                    centerLatLabel: t('step1.mapDrawer.centerLatLabel'),
                    centerLngLabel: t('step1.mapDrawer.centerLngLabel'),
                    altitudeLabel: t('step1.mapDrawer.altitudeLabel'),
                    altitudeUnit: t('step1.mapDrawer.altitudeUnit'),
                    geoEmpty: t('step1.mapDrawer.geoEmpty'),
                    mapStyles: {
                      groupLabel: t('step1.mapDrawer.mapStyleGroupLabel'),
                      hybrid: t('step1.mapDrawer.mapStyleHybrid'),
                      satellite: t('step1.mapDrawer.mapStyleSatellite'),
                      streets: t('step1.mapDrawer.mapStyleStreets'),
                    },
                  }}
                />
              )}

              {landMode === 'hypothetical' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="widthMeters" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.widthLabel')}
                    </label>
                    <input
                      id="widthMeters"
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      dir="ltr"
                      value={widthMeters}
                      onChange={(e) => setWidthMeters(e.target.value)}
                      placeholder={t('step1.widthPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>
                  <div>
                    <label htmlFor="lengthMeters" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.lengthLabel')}
                    </label>
                    <input
                      id="lengthMeters"
                      type="number"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      dir="ltr"
                      value={lengthMeters}
                      onChange={(e) => setLengthMeters(e.target.value)}
                      placeholder={t('step1.lengthPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <div className="rounded-md bg-farmLime/10 px-4 py-3 text-sm">
                      <span className="font-medium text-gray-200">{t('step1.areaLabel')} </span>
                      {areaSquareMeters !== null ? (
                        <span className="font-semibold text-farmLime">
                          {areaSquareMeters.toLocaleString(undefined, { maximumFractionDigits: 2 })}{' '}
                          {t('step1.areaUnit')}
                        </span>
                      ) : (
                        <span className="text-gray-500">{t('step1.areaEmpty')}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {landMode === 'tapu' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="tapuProvince" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.tapuFields.provinceLabel')}
                    </label>
                    <input
                      id="tapuProvince"
                      type="text"
                      value={tapuProvince}
                      onChange={(e) => setTapuProvince(e.target.value)}
                      placeholder={t('step1.tapuFields.provincePlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>
                  <div>
                    <label htmlFor="tapuDistrict" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.tapuFields.districtLabel')}
                    </label>
                    <input
                      id="tapuDistrict"
                      type="text"
                      value={tapuDistrict}
                      onChange={(e) => setTapuDistrict(e.target.value)}
                      placeholder={t('step1.tapuFields.districtPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="tapuNeighborhood" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.tapuFields.neighborhoodLabel')}
                    </label>
                    <input
                      id="tapuNeighborhood"
                      type="text"
                      value={tapuNeighborhood}
                      onChange={(e) => setTapuNeighborhood(e.target.value)}
                      placeholder={t('step1.tapuFields.neighborhoodPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>
                  <div>
                    <label htmlFor="tapuAda" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.tapuFields.adaLabel')}
                    </label>
                    <input
                      id="tapuAda"
                      type="number"
                      min="1"
                      step="1"
                      inputMode="numeric"
                      dir="ltr"
                      value={tapuAda}
                      onChange={(e) => setTapuAda(e.target.value)}
                      placeholder={t('step1.tapuFields.adaPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>
                  <div>
                    <label htmlFor="tapuParsel" className="mb-1 block text-sm font-medium text-gray-200">
                      {t('step1.tapuFields.parselLabel')}
                    </label>
                    <input
                      id="tapuParsel"
                      type="number"
                      min="1"
                      step="1"
                      inputMode="numeric"
                      dir="ltr"
                      value={tapuParsel}
                      onChange={(e) => setTapuParsel(e.target.value)}
                      placeholder={t('step1.tapuFields.parselPlaceholder')}
                      className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:col-span-2">
                    {tapuLookup.status === 'loading' && (
                      <p role="status" className="text-xs text-gray-400">
                        {t('step1.tapuLookup.loading')}
                      </p>
                    )}
                    {tapuLookup.status === 'error' && (
                      <p role="alert" className="text-xs text-red-400">
                        {tapuErrorMessage()}
                      </p>
                    )}
                    {tapuData && (
                      <p className="text-xs text-gray-400">
                        {t('step1.tapuLookup.matched', {
                          location: `${tapuData.matched.province} / ${tapuData.matched.district} / ${tapuData.matched.neighborhood} — ${tapuData.matched.ada}/${tapuData.matched.parsel}`,
                        })}
                      </p>
                    )}

                    <GeoSummaryCards
                      labels={{
                        areaLabel: t('step1.mapDrawer.areaLabel'),
                        areaUnit: t('step1.mapDrawer.areaUnit'),
                        centerLatLabel: t('step1.mapDrawer.centerLatLabel'),
                        centerLngLabel: t('step1.mapDrawer.centerLngLabel'),
                        altitudeLabel: t('step1.mapDrawer.altitudeLabel'),
                        altitudeUnit: t('step1.mapDrawer.altitudeUnit'),
                        empty: t('step1.mapDrawer.geoEmpty'),
                      }}
                      areaDecares={tapuData?.areaDecares ?? null}
                      centerLat={tapuData?.centerLat ?? null}
                      centerLng={tapuData?.centerLng ?? null}
                      averageAltitude={tapuData?.averageAltitude ?? null}
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {activeStep === 2 && (
            <CropSelectionStep
              selectedCrops={farmCropList}
              onSelectedCropsChange={handleFarmCropListChange}
              location={farmLocation}
              landShare={{ header: LAND_TEXT.column[landLoc], pct: landControls.pct, onChange: landControls.setCrop }}
              selectedFooter={
                farmCropList.length > 0 ? (
                  <LandShareFooter locale={landLoc} areaM2={landAreaM2} controls={landControls} />
                ) : null
              }
              labels={{
                heading: t('step2.heading'),
                searchPlaceholder: t('step2.searchPlaceholder'),
                categoryLabel: t('step2.categoryLabel'),
                categoryAll: t('step2.categoryAll'),
                loading: t('step2.loading'),
                loadError: t('step2.loadError'),
                emptyFiltered: t('step2.emptyFiltered'),
                addButton: t('step2.addButton'),
                selectedHeading: t('step2.selectedHeading'),
                selectedEmpty: t('step2.selectedEmpty'),
                removeAria: (name) => t('step2.removeAria', { name }),
                imagePreviewAria: (name) => t('step2.imagePreviewAria', { name }),
                closePreview: t('step2.closePreview'),
                selectAllAria: t('step2.selectAllAria'),
                climateSummary: (c) =>
                  t('step2.climate.summary', {
                    lat: c.latitude.toFixed(3),
                    lng: c.longitude.toFixed(3),
                    elevation: c.elevation === null ? '—' : Math.round(c.elevation),
                    temp: c.meanTemperature,
                    rain: c.annualPrecipitation,
                    minTemp: c.absoluteMinTemperature,
                    period: c.period,
                  }),
                climateNoLocation: t('step2.climate.noLocation'),
                climateLoading: t('step2.climate.loading'),
                climateUnavailable: t('step2.climate.unavailable'),
                yieldNoteNational: t('step2.climate.yieldNational'),
                yieldNoteScaled: t('step2.climate.yieldScaled'),
                columns: {
                  image: t('step2.columns.image'),
                  turkishName: t('step2.columns.turkishName'),
                  scientificName: t('step2.columns.scientificName'),
                  category: t('step2.columns.category'),
                  suitability: {
                    title: t('step2.columns.suitability.title'),
                    unit: t('step2.columns.suitability.unit'),
                  },
                  water: {
                    title: t('step2.columns.water.title'),
                    unit: t('step2.columns.water.unit'),
                  },
                  cycle: t('step2.columns.cycle'),
                  yield: {
                    title: t('step2.columns.yield.title'),
                    unit: t('step2.columns.yield.unit'),
                  },
                  actions: t('step2.columns.actions'),
                },
              }}
            />
          )}

          {activeStep > 2 && (
            <FarmPlanSteps
              step={activeStep}
              locale={locale}
              areaM2={landAreaM2}
              crops={farmCropList}
              plan={farmPlan}
              setPlan={setFarmPlan}
              landLabel={landLabel}
            />
          )}
        </main>

        {/* Bottom navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={activeStep === 1}
            className={[
              'rounded-md border px-4 py-2 text-sm font-medium transition-colors',
              activeStep === 1
                ? 'cursor-not-allowed border-[#1B6C1E]/20 bg-[#132017] text-gray-600'
                : 'border-farmGreen/40 text-farmLime hover:bg-farmLime/10',
            ].join(' ')}
          >
            {t('buttons.previous')}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext || activeStep === steps.length}
            className={[
              'rounded-md px-4 py-2 text-sm font-medium text-white transition-colors',
              !canGoNext || activeStep === steps.length
                ? 'cursor-not-allowed bg-[#1B6C1E]/30 text-gray-500'
                : 'bg-farmGreen hover:bg-farmDark',
            ].join(' ')}
          >
            {t('buttons.next')}
          </button>
        </div>
      </div>
    </div>
  );
}
