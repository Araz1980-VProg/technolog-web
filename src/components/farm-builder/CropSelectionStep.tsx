'use client';

import type React from 'react';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { useTranslations } from 'next-intl';
import type { CropsApiResponse, FarmClimateSummary, FarmCropRow } from '@/lib/crop-types';

const EMPTY = '—';

/** Crop-table rows visible at once; the rest are reached by scrolling. */
const VISIBLE_ROWS = 5;

type SortKey =
  | 'turkishName'
  | 'scientificName'
  | 'category'
  | 'suitabilityPercent'
  | 'waterRequirement'
  | 'cycleType'
  | 'yieldKgPerDecare';

type SortDir = 'asc' | 'desc';

/** Active sort, or `null` when unsorted (DB / fetch order). */
type SortState = { key: SortKey; dir: SortDir } | null;

/** Maps raw `crop_group` values (and common aliases) → i18n key under step2.categories.* */
const CATEGORY_I18N_KEYS: Record<string, string> = {
  Cereal: 'cereal',
  Cereals: 'cereal',
  'Annual oilseed': 'annualOilseed',
  Oilseeds: 'oilseeds',
  Oilseed: 'oilseeds',
  'Perennial fruit': 'perennialFruit',
  Fruits: 'fruits',
  Fruit: 'fruits',
  'Perennial fruit / oil crop': 'perennialFruitOil',
  'Perennial nut': 'perennialNut',
  Nuts: 'perennialNut',
  Vegetables: 'vegetables',
  Vegetable: 'vegetables',
  // FAO EcoCrop primary categories (`CAT`)
  'cereals & pseudocereals': 'cereals',
  'pulses (grain legumes)': 'pulses',
  'roots/tubers': 'rootsTubers',
  vegetables: 'vegetables',
  'fruits & nuts': 'fruitsNuts',
  'forage/pasture': 'foragePasture',
  'forest/wood': 'forestWood',
  materials: 'materials',
  'medicinals & aromatic': 'medicinalAromatic',
  'ornamentals/turf': 'ornamentalsTurf',
  environmental: 'environmental',
  'cover crop': 'coverCrop',
  other: 'other',
};

/** Lower bound of a "600–1,200" band, for numeric sorting of water requirement. */
function waterLowerBound(value: string): number | null {
  const match = value.match(/\d[\d,]*(?:\.\d+)?/);
  if (!match) return null;
  const n = Number(match[0].replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

export type ColumnHeaderLabel = {
  title: string;
  /** Unit subtitle shown on a second line, e.g. `(kg/decare)`. */
  unit?: string;
};

export interface CropSelectionLabels {
  heading: string;
  searchPlaceholder: string;
  categoryLabel: string;
  categoryAll: string;
  loading: string;
  loadError: string;
  emptyFiltered: string;
  addButton: string;
  selectedHeading: string;
  selectedEmpty: string;
  removeAria: (name: string) => string;
  imagePreviewAria: (name: string) => string;
  closePreview: string;
  selectAllAria: string;
  /** Line above the table describing the site climate used for suitability. */
  climateSummary: (climate: FarmClimateSummary) => string;
  /** Shown when Step 1 has no map/Tapu location (hypothetical land). */
  climateNoLocation: string;
  climateLoading: string;
  climateUnavailable: string;
  /** Est. Yield source note — Türkiye average only (no location / no climate). */
  yieldNoteNational: string;
  /** Est. Yield source note — Türkiye average scaled by Suitability Match. */
  yieldNoteScaled: string;
  columns: {
    image: string;
    turkishName: string;
    scientificName: string;
    category: string;
    suitability: ColumnHeaderLabel;
    water: ColumnHeaderLabel;
    cycle: string;
    yield: ColumnHeaderLabel;
    actions: string;
  };
}

export type FarmLocation = { lat: number; lng: number };

interface CropSelectionStepProps {
  selectedCrops: FarmCropRow[];
  onSelectedCropsChange: (crops: FarmCropRow[]) => void;
  labels: CropSelectionLabels;
  /** Farm center from Step 1 — enables the climate suitability score. */
  location?: FarmLocation | null;
  /** Optional editable land-share column (% of total land per crop). */
  landShare?: {
    header: string;
    pct: Record<string, number>;
    onChange: (id: string, value: number) => void;
  };
  /** Rendered under the selected-crops table (non-farm land row, totals). */
  selectedFooter?: React.ReactNode;
}

function displayText(value: string | null | undefined): string {
  const trimmed = (value ?? '').trim();
  return trimmed.length > 0 ? trimmed : EMPTY;
}

function displayNumber(value: number | null | undefined, suffix = ''): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return EMPTY;
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })}${suffix}`;
}

function compareValues(
  a: FarmCropRow,
  b: FarmCropRow,
  key: SortKey,
  dir: SortDir
): number {
  const mul = dir === 'asc' ? 1 : -1;
  const av = a[key];
  const bv = b[key];

  const aMissing =
    av === null || av === undefined || (typeof av === 'string' && av.trim() === '');
  const bMissing =
    bv === null || bv === undefined || (typeof bv === 'string' && bv.trim() === '');
  if (aMissing && bMissing) return 0;
  if (aMissing) return 1;
  if (bMissing) return -1;

  if (typeof av === 'number' && typeof bv === 'number') {
    return (av - bv) * mul;
  }

  if (key === 'waterRequirement') {
    const an = waterLowerBound(String(av));
    const bn = waterLowerBound(String(bv));
    if (an !== null && bn !== null && an !== bn) return (an - bn) * mul;
  }

  return String(av).localeCompare(String(bv), 'tr', { sensitivity: 'base' }) * mul;
}

function CropThumbnail({
  crop,
  size,
  onOpen,
  labels,
}: {
  crop: FarmCropRow;
  size: 50 | 200;
  onOpen?: () => void;
  labels: CropSelectionLabels;
}) {
  const initial = (crop.turkishName || crop.scientificName || '?').charAt(0).toUpperCase();
  const boxStyle = {
    width: size,
    height: size,
  } as const;

  const inner = crop.imageUrl ? (
    // eslint-disable-next-line @next/next/no-img-element -- remote/placeholder URLs; fixed box sizing
    <img
      src={crop.imageUrl}
      alt=""
      width={size}
      height={size}
      className="h-full w-full object-contain"
      draggable={false}
    />
  ) : (
    <span
      className={[
        'flex h-full w-full items-center justify-center bg-[#1B6C1E]/25 font-semibold text-farmLime',
        size === 50 ? 'text-sm' : 'text-4xl',
      ].join(' ')}
      aria-hidden
    >
      {initial}
    </span>
  );

  if (!onOpen) {
    return (
      <div
        className="shrink-0 overflow-hidden rounded border border-[#1B6C1E]/30 bg-[#0D150F]"
        style={boxStyle}
      >
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      aria-label={labels.imagePreviewAria(displayText(crop.turkishName))}
      className="shrink-0 overflow-hidden rounded border border-[#1B6C1E]/30 bg-[#0D150F] transition hover:border-farmLime/60 focus:outline-none focus:ring-1 focus:ring-farmLime"
      style={boxStyle}
    >
      {inner}
    </button>
  );
}

function ImagePreviewModal({
  crop,
  onClose,
  labels,
}: {
  crop: FarmCropRow;
  onClose: () => void;
  labels: CropSelectionLabels;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={labels.imagePreviewAria(displayText(crop.turkishName))}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#1B6C1E]/40 bg-[#0D150F] text-sm text-farmLime shadow hover:bg-farmLime/10"
          aria-label={labels.closePreview}
        >
          ×
        </button>
        {/* Preview window: exactly 200×200, no internal padding/margin */}
        <div className="h-[200px] w-[200px] overflow-hidden border border-[#1B6C1E]/40 bg-[#0D150F] shadow-xl">
          {crop.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- fixed 200×200 preview box
            <img
              src={crop.imageUrl}
              alt=""
              width={200}
              height={200}
              className="h-[200px] w-[200px] object-contain"
              draggable={false}
            />
          ) : (
            <span className="flex h-[200px] w-[200px] items-center justify-center bg-[#1B6C1E]/25 text-4xl font-semibold text-farmLime">
              {(crop.turkishName || crop.scientificName || '?').charAt(0).toUpperCase()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function HeaderCaption({ title, unit }: { title: string; unit?: string }) {
  return (
    <span className="flex flex-col items-start leading-tight">
      <span>{title}</span>
      {unit ? <span className="text-[10px] font-normal text-gray-500">{unit}</span> : null}
    </span>
  );
}

function SortHeader({
  label,
  active,
  dir,
  onClick,
}: {
  label: ReactNode;
  active: boolean;
  dir: SortDir | null;
  onClick: () => void;
}) {
  const indicator = !active || dir === null ? '◇' : dir === 'asc' ? '▲' : '▼';

  return (
    <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
      <button
        type="button"
        onClick={onClick}
        className={[
          'inline-flex items-start gap-1 text-start transition-colors hover:text-farmLime',
          active ? 'text-farmLime' : '',
        ].join(' ')}
      >
        {label}
        <span className="mt-0.5 text-[10px] opacity-80" aria-hidden>
          {indicator}
        </span>
      </button>
    </th>
  );
}

export default function CropSelectionStep({
  selectedCrops,
  onSelectedCropsChange,
  landShare,
  selectedFooter,
  labels,
  location = null,
}: CropSelectionStepProps) {
  const tCategories = useTranslations('FarmBuilder.step2.categories');

  const translateCategory = useCallback(
    (raw: string): string => {
      const key = CATEGORY_I18N_KEYS[raw];
      if (!key || !tCategories.has(key)) return raw;
      return tCategories(key);
    },
    [tCategories]
  );

  const [crops, setCrops] = useState<FarmCropRow[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [climate, setClimate] = useState<FarmClimateSummary | null>(null);
  const [climateError, setClimateError] = useState(false);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<SortState>(null);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());
  const [previewCrop, setPreviewCrop] = useState<FarmCropRow | null>(null);

  const lat = location?.lat ?? null;
  const lng = location?.lng ?? null;

  // Latest selected list / setter, read by the fetch below without re-running it.
  const selectedCropsRef = useRef(selectedCrops);
  const onSelectedCropsChangeRef = useRef(onSelectedCropsChange);
  useEffect(() => {
    selectedCropsRef.current = selectedCrops;
    onSelectedCropsChangeRef.current = onSelectedCropsChange;
  }, [selectedCrops, onSelectedCropsChange]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(false);
      setClimateError(false);
      try {
        const query =
          lat !== null && lng !== null
            ? `?${new URLSearchParams({ lat: lat.toFixed(4), lng: lng.toFixed(4) })}`
            : '';
        const res = await fetch(`/api/crops${query}`);
        if (!res.ok) throw new Error('fetch failed');
        const json = (await res.json()) as CropsApiResponse;
        if (!cancelled) {
          const freshCrops = Array.isArray(json.crops) ? json.crops : [];
          setCrops(freshCrops);
          setCategories(Array.isArray(json.categories) ? json.categories : []);
          setClimate(json.climate ?? null);
          setClimateError(Boolean(json.climateError));

          // Selected crops are snapshots from when they were added; refresh them
          // so location-dependent fields (suitability) follow the current farm.
          const freshById = new Map(freshCrops.map((c) => [c.id, c]));
          const current = selectedCropsRef.current;
          const synced = current.map((c) => freshById.get(c.id) ?? c);
          if (JSON.stringify(synced) !== JSON.stringify(current)) {
            onSelectedCropsChangeRef.current(synced);
          }
        }
      } catch {
        if (!cancelled) {
          setCrops([]);
          setCategories([]);
          setClimate(null);
          setLoadError(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lat, lng]);

  const filteredSorted = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr');
    let rows = crops;
    if (category) {
      rows = rows.filter((c) => c.category === category);
    }
    if (q) {
      rows = rows.filter((c) => {
        const tr = c.turkishName.toLocaleLowerCase('tr');
        const sci = c.scientificName.toLocaleLowerCase('tr');
        return tr.includes(q) || sci.includes(q);
      });
    }
    if (!sort) return rows;
    return [...rows].sort((a, b) => compareValues(a, b, sort.key, sort.dir));
  }, [crops, search, category, sort]);

  /** Cap the crop table at header + VISIBLE_ROWS rows; extra rows scroll inside it. */
  const tableScrollRef = useRef<HTMLDivElement>(null);
  const [tableMaxHeight, setTableMaxHeight] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const el = tableScrollRef.current;
    const table = el?.querySelector('table');
    if (!el || !table) return;

    const measure = () => {
      const rows = el.querySelectorAll<HTMLTableRowElement>('tbody > tr');
      if (rows.length <= VISIBLE_ROWS) {
        setTableMaxHeight(undefined);
        return;
      }
      let height = el.querySelector('thead')?.getBoundingClientRect().height ?? 0;
      for (let i = 0; i < VISIBLE_ROWS; i++) height += rows[i].getBoundingClientRect().height;
      // + container border so the 5th row is not clipped
      setTableMaxHeight(Math.ceil(height) + 2);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(table);
    return () => observer.disconnect();
  }, [filteredSorted, loading, loadError]);

  const allVisibleChecked =
    filteredSorted.length > 0 && filteredSorted.every((c) => checkedIds.has(c.id));

  /** Cycle: none → asc → desc → none. */
  const toggleSort = useCallback((key: SortKey) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' };
      if (prev.dir === 'asc') return { key, dir: 'desc' };
      return null;
    });
  }, []);

  const toggleCheck = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAllVisible = useCallback(() => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleChecked) {
        for (const c of filteredSorted) next.delete(c.id);
      } else {
        for (const c of filteredSorted) next.add(c.id);
      }
      return next;
    });
  }, [allVisibleChecked, filteredSorted]);

  const handleAddToFarmList = useCallback(() => {
    if (checkedIds.size === 0) return;
    const selectedIds = new Set(selectedCrops.map((c) => c.id));
    const toAdd = crops.filter((c) => checkedIds.has(c.id) && !selectedIds.has(c.id));
    if (toAdd.length > 0) {
      onSelectedCropsChange([...selectedCrops, ...toAdd]);
    }
    setCheckedIds(new Set());
  }, [checkedIds, crops, selectedCrops, onSelectedCropsChange]);

  const handleRemove = useCallback(
    (id: string) => {
      onSelectedCropsChange(selectedCrops.filter((c) => c.id !== id));
    },
    [selectedCrops, onSelectedCropsChange]
  );

  const onRowKeyDown = (e: ReactKeyboardEvent, id: string) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggleCheck(id);
    }
  };

  const stopRowToggle = (e: ReactMouseEvent) => {
    e.stopPropagation();
  };

  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-lg font-semibold text-white">{labels.heading}</h2>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="crop-search" className="sr-only">
            {labels.searchPlaceholder}
          </label>
          <input
            id="crop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
          />
        </div>
        <div className="sm:w-56">
          <label htmlFor="crop-category" className="mb-1 block text-xs font-medium text-gray-400">
            {labels.categoryLabel}
          </label>
          <select
            id="crop-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md border border-[#1B6C1E]/30 bg-[#0D150F] px-3 py-2 text-sm text-white focus:border-farmGreen focus:outline-none focus:ring-1 focus:ring-farmLime"
          >
            <option value="">{labels.categoryAll}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {translateCategory(cat)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="-mt-2 text-xs text-gray-400">
        {lat === null || lng === null
          ? labels.climateNoLocation
          : loading
            ? labels.climateLoading
            : climateError || !climate
              ? labels.climateUnavailable
              : labels.climateSummary(climate)}
        <br />
        {climate && !loading ? labels.yieldNoteScaled : labels.yieldNoteNational}
      </p>

      <div
        ref={tableScrollRef}
        className="overflow-auto rounded-lg border border-[#1B6C1E]/30"
        style={{ maxHeight: tableMaxHeight }}
      >
        <table className="min-w-full border-collapse text-sm">
          <thead className="bg-[#0D150F] [&_th]:sticky [&_th]:top-0 [&_th]:z-10 [&_th]:bg-[#0D150F]">
            <tr className="border-b border-[#1B6C1E]/30">
              <th scope="col" className="px-2 py-2">
                <input
                  type="checkbox"
                  checked={allVisibleChecked}
                  onChange={toggleSelectAllVisible}
                  disabled={filteredSorted.length === 0}
                  aria-label={labels.selectAllAria}
                  className="h-4 w-4 accent-farmGreen"
                />
              </th>
              <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                {labels.columns.image}
              </th>
              <SortHeader
                label={labels.columns.turkishName}
                active={sort?.key === 'turkishName'}
                dir={sort?.key === 'turkishName' ? sort.dir : null}
                onClick={() => toggleSort('turkishName')}
              />
              <SortHeader
                label={labels.columns.scientificName}
                active={sort?.key === 'scientificName'}
                dir={sort?.key === 'scientificName' ? sort.dir : null}
                onClick={() => toggleSort('scientificName')}
              />
              <SortHeader
                label={labels.columns.category}
                active={sort?.key === 'category'}
                dir={sort?.key === 'category' ? sort.dir : null}
                onClick={() => toggleSort('category')}
              />
              <SortHeader
                label={
                  <HeaderCaption
                    title={labels.columns.suitability.title}
                    unit={labels.columns.suitability.unit}
                  />
                }
                active={sort?.key === 'suitabilityPercent'}
                dir={sort?.key === 'suitabilityPercent' ? sort.dir : null}
                onClick={() => toggleSort('suitabilityPercent')}
              />
              <SortHeader
                label={
                  <HeaderCaption
                    title={labels.columns.water.title}
                    unit={labels.columns.water.unit}
                  />
                }
                active={sort?.key === 'waterRequirement'}
                dir={sort?.key === 'waterRequirement' ? sort.dir : null}
                onClick={() => toggleSort('waterRequirement')}
              />
              <SortHeader
                label={labels.columns.cycle}
                active={sort?.key === 'cycleType'}
                dir={sort?.key === 'cycleType' ? sort.dir : null}
                onClick={() => toggleSort('cycleType')}
              />
              <SortHeader
                label={
                  <HeaderCaption
                    title={labels.columns.yield.title}
                    unit={labels.columns.yield.unit}
                  />
                }
                active={sort?.key === 'yieldKgPerDecare'}
                dir={sort?.key === 'yieldKgPerDecare' ? sort.dir : null}
                onClick={() => toggleSort('yieldKgPerDecare')}
              />
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-gray-400">
                  {labels.loading}
                </td>
              </tr>
            )}
            {!loading && loadError && (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-red-400">
                  {labels.loadError}
                </td>
              </tr>
            )}
            {!loading && !loadError && filteredSorted.length === 0 && (
              <tr>
                <td colSpan={9} className="px-3 py-8 text-center text-gray-500">
                  {labels.emptyFiltered}
                </td>
              </tr>
            )}
            {!loading &&
              !loadError &&
              filteredSorted.map((crop) => {
                const checked = checkedIds.has(crop.id);
                return (
                  <tr
                    key={crop.id}
                    className={[
                      'border-b border-[#1B6C1E]/20 transition-colors',
                      checked ? 'bg-farmLime/10' : 'hover:bg-[#1B6C1E]/10',
                    ].join(' ')}
                    onClick={() => toggleCheck(crop.id)}
                    onKeyDown={(e) => onRowKeyDown(e, crop.id)}
                    tabIndex={0}
                  >
                    <td className="px-2 py-2" onClick={stopRowToggle}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheck(crop.id)}
                        className="h-4 w-4 accent-farmGreen"
                        aria-label={displayText(crop.turkishName)}
                      />
                    </td>
                    <td className="px-2 py-2" onClick={stopRowToggle}>
                      <CropThumbnail
                        crop={crop}
                        size={50}
                        labels={labels}
                        onOpen={() => setPreviewCrop(crop)}
                      />
                    </td>
                    <td className="px-2 py-2 font-medium text-white">
                      {displayText(crop.turkishName)}
                    </td>
                    <td className="px-2 py-2 italic text-gray-300">
                      {displayText(crop.scientificName)}
                    </td>
                    <td className="px-2 py-2 text-gray-300">
                      {crop.category ? translateCategory(crop.category) : EMPTY}
                    </td>
                    <td className="px-2 py-2 text-farmLime rtl:text-right" dir="ltr">
                      {crop.suitabilityPercent === null
                        ? EMPTY
                        : `${crop.suitabilityPercent.toLocaleString(undefined, {
                            maximumFractionDigits: 0,
                          })}%`}
                    </td>
                    <td className="px-2 py-2 text-gray-300 rtl:text-right" dir="ltr">
                      {displayText(crop.waterRequirement)}
                    </td>
                    <td className="px-2 py-2 text-gray-300">{displayText(crop.cycleType)}</td>
                    <td className="px-2 py-2 text-gray-300 rtl:text-right" dir="ltr">
                      {displayNumber(crop.yieldKgPerDecare)}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      <div>
        <button
          type="button"
          onClick={handleAddToFarmList}
          disabled={checkedIds.size === 0}
          className={[
            'rounded-md px-4 py-2 text-sm font-medium transition-colors',
            checkedIds.size === 0
              ? 'cursor-not-allowed bg-[#1B6C1E]/30 text-gray-500'
              : 'bg-farmGreen text-white hover:bg-farmDark',
          ].join(' ')}
        >
          {labels.addButton}
        </button>
      </div>

      <div>
        <h3 className="mb-3 text-base font-semibold text-white">{labels.selectedHeading}</h3>
        <div className="overflow-x-auto rounded-lg border border-[#1B6C1E]/30">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-[#0D150F]">
              <tr className="border-b border-[#1B6C1E]/30">
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  {labels.columns.actions}
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  {labels.columns.image}
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  {labels.columns.turkishName}
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  {labels.columns.scientificName}
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  {labels.columns.category}
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  <HeaderCaption
                    title={labels.columns.suitability.title}
                    unit={labels.columns.suitability.unit}
                  />
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  <HeaderCaption
                    title={labels.columns.water.title}
                    unit={labels.columns.water.unit}
                  />
                </th>
                <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                  <HeaderCaption
                    title={labels.columns.yield.title}
                    unit={labels.columns.yield.unit}
                  />
                </th>
                {landShare && (
                  <th scope="col" className="px-2 py-2 text-start text-xs font-semibold text-gray-300">
                    {landShare.header}
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {selectedCrops.length === 0 && (
                <tr>
                  <td colSpan={landShare ? 9 : 8} className="px-3 py-6 text-center text-gray-500">
                    {labels.selectedEmpty}
                  </td>
                </tr>
              )}
              {selectedCrops.map((crop) => (
                <tr key={crop.id} className="border-b border-[#1B6C1E]/20">
                  <td className="px-2 py-2">
                    <button
                      type="button"
                      onClick={() => handleRemove(crop.id)}
                      aria-label={labels.removeAria(displayText(crop.turkishName))}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-red-500/40 text-red-400 transition hover:bg-red-500/10"
                    >
                      ×
                    </button>
                  </td>
                  <td className="px-2 py-2">
                    <CropThumbnail
                      crop={crop}
                      size={50}
                      labels={labels}
                      onOpen={() => setPreviewCrop(crop)}
                    />
                  </td>
                  <td className="px-2 py-2 font-medium text-white">
                    {displayText(crop.turkishName)}
                  </td>
                  <td className="px-2 py-2 italic text-gray-300">
                    {displayText(crop.scientificName)}
                  </td>
                  <td className="px-2 py-2 text-gray-300">
                    {crop.category ? translateCategory(crop.category) : EMPTY}
                  </td>
                  <td className="px-2 py-2 text-farmLime rtl:text-right" dir="ltr">
                    {crop.suitabilityPercent === null
                      ? EMPTY
                      : `${crop.suitabilityPercent.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}%`}
                  </td>
                  <td className="px-2 py-2 text-gray-300 rtl:text-right" dir="ltr">
                    {displayText(crop.waterRequirement)}
                  </td>
                  <td className="px-2 py-2 text-gray-300 rtl:text-right" dir="ltr">
                    {displayNumber(crop.yieldKgPerDecare)}
                  </td>
                  {landShare && (
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        step={1}
                        dir="ltr"
                        value={landShare.pct[crop.id] ?? 0}
                        onChange={(e) => landShare.onChange(crop.id, Number(e.target.value) || 0)}
                        aria-label={`${landShare.header} — ${displayText(crop.turkishName)}`}
                        className="w-20 rounded-md border border-[#1B6C1E]/50 bg-[#0D150F] px-2 py-1 text-right font-mono text-white focus:border-farmLime focus:outline-none"
                      />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selectedFooter}
      </div>

      {previewCrop && (
        <ImagePreviewModal
          crop={previewCrop}
          onClose={() => setPreviewCrop(null)}
          labels={labels}
        />
      )}
    </section>
  );
}
