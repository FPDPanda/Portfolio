// Bar widths relative to a "before" of 100, scaled so the longer bar fills the row.
export function impactBars(change: number) {
  const after = 100 + change;
  const scale = 100 / Math.max(100, after);
  return { before: 100 * scale, after: after * scale };
}
