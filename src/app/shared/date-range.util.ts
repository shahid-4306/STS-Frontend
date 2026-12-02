/**
 * Date ranges used by the Reports page (and anywhere a From / To filter is needed).
 *
 * Every range is worked out on the user's own calendar and sent to the server as
 * plain YYYY-MM-DD days, so what is shown on screen is exactly what is queried:
 *   daily   = today
 *   weekly  = the last 7 days, today included
 *   monthly = the 1st to the last day of the current month
 *   yearly  = 1 January to 31 December of the current year
 *   all     = no limit
 *   custom  = whatever From / To the user typed (both days included)
 */
export type RangePreset =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'all'
  | 'custom';

export interface DateRange {
  preset: RangePreset;
  /** YYYY-MM-DD, '' = no lower limit */
  from: string;
  /** YYYY-MM-DD, '' = no upper limit */
  to: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar date as YYYY-MM-DD (never goes through UTC, so it can't shift a day). */
export function ymd(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function presetRange(
  preset: RangePreset,
  now: Date = new Date(),
): DateRange {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  switch (preset) {
    case 'daily':
      return { preset, from: ymd(now), to: ymd(now) };
    case 'weekly':
      return { preset, from: ymd(new Date(y, m, d - 6)), to: ymd(now) };
    case 'monthly':
      return {
        preset,
        from: ymd(new Date(y, m, 1)),
        to: ymd(new Date(y, m + 1, 0)),
      };
    case 'yearly':
      return { preset, from: `${y}-01-01`, to: `${y}-12-31` };
    default:
      return { preset, from: '', to: '' };
  }
}

/** Query parameters for the reports API. */
export function rangeParams(range: DateRange): Record<string, string> {
  const params: Record<string, string> = {
    tzOffset: String(new Date().getTimezoneOffset()),
  };
  if (range.from || range.to) {
    if (range.from) params['from'] = range.from;
    if (range.to) params['to'] = range.to;
  } else {
    params['period'] = 'all';
  }
  return params;
}

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

/** Human readable description of what a range covers, e.g. "01 Dec 2026 – 31 Dec 2026". */
export function describeRange(range: DateRange): string {
  if (range.from && range.to) {
    return range.from === range.to
      ? fmt(range.from)
      : `${fmt(range.from)} – ${fmt(range.to)}`;
  }
  if (range.from) return `From ${fmt(range.from)} onwards`;
  if (range.to) return `Up to ${fmt(range.to)}`;
  return 'All time';
}
