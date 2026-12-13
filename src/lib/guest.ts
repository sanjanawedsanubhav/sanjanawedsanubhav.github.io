/** Trim and cap a guest name taken from the URL. Returns "" when nothing usable remains. */
export function sanitizeGuestName(raw: string | null | undefined, max: number): string {
  if (!raw) return '';
  return raw.trim().slice(0, max);
}
