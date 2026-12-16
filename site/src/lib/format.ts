const month = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-09" becomes "Sep 2026"; words such as "present" pass through.
export function formatPeriod(period: string): string {
  return /^\d{4}-\d{2}$/.test(period)
    ? month.format(new Date(`${period}-01T00:00:00Z`))
    : period;
}
