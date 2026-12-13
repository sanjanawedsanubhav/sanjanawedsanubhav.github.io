'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { GUEST, SITE } from '@/constants/content';
import { sanitizeGuestName } from '@/lib/guest';

interface GuestContextValue {
  /** Guest name from ?to=…, or "" */
  name: string;
}

const GuestContext = createContext<GuestContextValue>({ name: '' });

/**
 * Personalisation derived from the URL (?to=Name).
 * Read after mount so the statically exported HTML stays identical for every guest.
 */
export function GuestProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setName(sanitizeGuestName(params.get(GUEST.queryKey), GUEST.maxGreetingChars));
  }, []);

  useEffect(() => {
    if (name) document.title = SITE.guestTitle(name.slice(0, GUEST.maxTitleChars));
  }, [name]);

  return <GuestContext.Provider value={{ name }}>{children}</GuestContext.Provider>;
}

export const useGuest = (): GuestContextValue => useContext(GuestContext);
