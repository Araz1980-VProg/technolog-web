import type { NextRequest } from 'next/server';
import { lookupParcel, TkgmError } from '@/lib/tkgm';
import type { TapuErrorCode } from '@/lib/tapu-types';

const STATUS_BY_CODE: Record<TapuErrorCode, number> = {
  not_found: 404,
  ambiguous: 409,
  unavailable: 502,
};

function parsePositiveInt(value: string | null): number | null {
  if (!value || !/^\d{1,9}$/.test(value.trim())) return null;
  const parsed = Number(value.trim());
  return parsed > 0 ? parsed : null;
}

function parseName(value: string | null): string | null {
  const trimmed = value?.trim() ?? '';
  return trimmed.length > 0 && trimmed.length <= 100 ? trimmed : null;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const province = parseName(params.get('province'));
  const district = parseName(params.get('district'));
  const neighborhood = parseName(params.get('neighborhood'));
  const ada = parsePositiveInt(params.get('ada'));
  const parsel = parsePositiveInt(params.get('parsel'));

  if (!province || !district || !neighborhood || ada === null || parsel === null) {
    return Response.json({ ok: false, code: 'not_found' satisfies TapuErrorCode }, { status: 400 });
  }

  try {
    const data = await lookupParcel({ province, district, neighborhood, ada, parsel });
    return Response.json({ ok: true, data });
  } catch (error) {
    if (error instanceof TkgmError) {
      return Response.json(
        { ok: false, code: error.code, candidates: error.candidates },
        { status: STATUS_BY_CODE[error.code] }
      );
    }
    return Response.json({ ok: false, code: 'unavailable' satisfies TapuErrorCode }, { status: 500 });
  }
}
