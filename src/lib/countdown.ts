export interface CountdownParts {
  d: string;
  h: string;
  m: string;
  s: string;
}

/**
 * Time remaining until `targetMs`, zero-padded to two digits.
 * Returns null once the target has been reached.
 */
export function getCountdown(nowMs: number, targetMs: number): CountdownParts | null {
  if (!Number.isFinite(targetMs) || nowMs >= targetMs) return null;
  const total = Math.floor((targetMs - nowMs) / 1000);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return {
    d: pad(Math.floor(total / 86400)),
    h: pad(Math.floor((total % 86400) / 3600)),
    m: pad(Math.floor((total % 3600) / 60)),
    s: pad(total % 60),
  };
}
