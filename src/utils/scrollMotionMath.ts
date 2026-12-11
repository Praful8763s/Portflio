export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const scrollable = Math.max(0, scrollHeight - viewportHeight);
  if (scrollable <= 0) return 0;
  return clamp01(scrollY / scrollable);
}

export function computeSectionScrollRatio(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const denom = Math.max(1, viewportHeight + rectHeight);
  const normalized = (viewportHeight - rectTop) / denom;
  return Math.max(-1, Math.min(1, normalized * 2 - 1));
}

export function computeParallaxOffset(
  sectionRatio: number,
  intensityPx: number
): number {
  const clamped = Math.max(-1, Math.min(1, sectionRatio));
  return Number((clamped * intensityPx).toFixed(2));
}

export function computeStaggerDelayMs(index: number, stepMs = 55, maxMs = 330): number {
  if (index <= 0) return 0;
  return Math.min(maxMs, index * stepMs);
}
