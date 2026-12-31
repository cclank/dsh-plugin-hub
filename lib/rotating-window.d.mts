export interface RotatingWindow<T> {
  selected: T[];
  nextCursor: number;
}

export function selectRotatingWindow<T>(
  candidates: readonly T[],
  cursor: number,
  limit: number,
): RotatingWindow<T>;

type ScanCursor = "queueCursor" | "fallbackCursor";

export function selectScanBatch<T>(
  candidates: readonly T[],
  state: Partial<Record<ScanCursor, number>>,
  cursorKey: ScanCursor,
  limit: number,
): T[];
