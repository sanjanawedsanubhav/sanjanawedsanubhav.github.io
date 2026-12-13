import { EVENTS, VIEWS, type ViewKey, type WeddingEvent } from '../constants/content';

export const VIEW_KEYS = Object.keys(VIEWS) as ViewKey[];

export function isViewKey(value: string): value is ViewKey {
  return (VIEW_KEYS as string[]).includes(value);
}

/** Events to show for a route. No view (the "/" page) shows none. */
export function eventsForView(view?: ViewKey): WeddingEvent[] {
  if (!view) return [];
  return VIEWS[view]
    .map((id) => EVENTS.find((e) => e.id === id))
    .filter((e): e is WeddingEvent => Boolean(e));
}
