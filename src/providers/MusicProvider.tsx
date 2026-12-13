'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ASSETS, DOM_IDS } from '@/constants/content';
import { withBase } from '@/lib/url';

interface MusicContextValue {
  /** False when ASSETS.song is empty. */
  enabled: boolean;
  playing: boolean;
  play: () => void;
  toggle: () => void;
  isPlaying: () => boolean;
}

const MusicContext = createContext<MusicContextValue | null>(null);

const GESTURES = ['pointerdown', 'touchend', 'keydown', 'click'] as const;

/**
 * Owns the single <audio> element.
 *  - Tries to autoplay; if the browser blocks it, starts on the first user gesture.
 *  - Pauses when the tab is hidden and resumes on return, unless the guest paused it themselves.
 *  - Mirrors state to `body.playing` so CSS can make the illustrations dance.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const enabled = ASSETS.song !== '';
  const audioRef = useRef<HTMLAudioElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(() => {
    userPausedRef.current = false;
    void audioRef.current?.play().catch(() => undefined);
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      play();
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  }, [play]);

  const isPlaying = useCallback(() => {
    const audio = audioRef.current;
    return !!audio && !audio.paused;
  }, []);

  // Mirror audio state into React + <body>
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = (): void => {
      const on = !audio.paused;
      setPlaying(on);
      document.body.classList.toggle('playing', on);
    };
    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    return () => {
      audio.removeEventListener('play', sync);
      audio.removeEventListener('pause', sync);
      document.body.classList.remove('playing');
    };
  }, []);

  // Pause when the guest switches app/tab; carry on when they return (unless they paused).
  useEffect(() => {
    let pausedForHidden = false;
    const onVisibility = (): void => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          pausedForHidden = true;
          audio.pause();
        }
      } else if (pausedForHidden) {
        pausedForHidden = false;
        if (!userPausedRef.current) void audio.play().catch(() => undefined);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Autoplay with gesture fallback
  useEffect(() => {
    const audio = audioRef.current;
    if (!enabled || !audio) return;

    const stopWaiting = (): void =>
      GESTURES.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true));
    function onFirstGesture(e: Event): void {
      const target = e.target as Element | null;
      if (target?.closest?.(`#${DOM_IDS.music}`)) return stopWaiting(); // the toggle decides for itself
      if (userPausedRef.current || !audio!.paused) return stopWaiting();
      audio!
        .play()
        .then(stopWaiting)
        .catch(() => undefined);
    }

    audio.play().catch(() => {
      GESTURES.forEach((ev) => window.addEventListener(ev, onFirstGesture, { capture: true, passive: true }));
    });
    return stopWaiting;
  }, [enabled]);

  const value = useMemo<MusicContextValue>(
    () => ({ enabled, playing, play, toggle, isPlaying }),
    [enabled, playing, play, toggle, isPlaying],
  );

  return (
    <MusicContext.Provider value={value}>
      {children}
      {enabled && <audio ref={audioRef} src={withBase(ASSETS.song)} loop preload="auto" />}
    </MusicContext.Provider>
  );
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>');
  return ctx;
}
