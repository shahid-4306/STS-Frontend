/**
 * Money formatter for the Purchase module. Unlike the Sales formatter (whole
 * rupees) this keeps up to 2 decimals, so a rate of 120.5 or a total of
 * 12,050.30 is never shown rounded.
 */
export function fmtMoney(n: number | undefined | null): string {
  const val = Number(n) || 0;
  return val.toLocaleString('en-PK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}
