'use client';

import { useCallback, useEffect, useRef } from 'react';
import { ASSETS, DOM_IDS, HERO, IMAGE_ALT, TIMING } from '@/constants/content';
import { createMotion, type Motion } from '@/lib/motion';
import { useGuest } from '@/providers/GuestProvider';
import { useMusic } from '@/providers/MusicProvider';
import { AssetImage } from './AssetImage';
import { Garlands } from './Garlands';

/**
 * Opening screen: hanging vines, the monogram wreath, names and "Press play".
 * Pressing play (or tapping the monogram) bursts petals from the wreath, keeps them
 * falling across the page, starts music if configured, and scrolls to the invitation text.
 */
export function Hero() {
  const { play, enabled } = useMusic();
  const { name } = useGuest();

  const logoRef = useRef<HTMLImageElement>(null);
  const motionRef = useRef<Motion | null>(null);
  const pressedRef = useRef(false);

  useEffect(() => {
    const motion = createMotion();
    motionRef.current = motion;
    return () => {
      motion.destroy();
      motionRef.current = null;
    };
  }, []);

  const onPlay = useCallback(() => {
    const el = logoRef.current;
    if (el) {
      el.classList.remove('pressed');
      void el.offsetWidth; // restart the CSS animation
      el.classList.add('pressed');
    }
    motionRef.current?.celebrate();
    if (enabled) play(); // start (or resume) the song on every press
    if (pressedRef.current) return;
    pressedRef.current = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(
      () => {
        if (window.scrollY < window.innerHeight * 0.3) {
          document.getElementById(DOM_IDS.invite)?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      reduce ? TIMING.scrollAfterPlayReducedMs : TIMING.scrollAfterPlayMs,
    );
  }, [enabled, play]);

  return (
    <header className="hero" id={DOM_IDS.hero}>
      <Garlands />
      <div className="hero-inner">
        {name && <p className="greeting">{HERO.greeting(name)}</p>}
        <AssetImage
          ref={logoRef}
          id={DOM_IDS.logo}
          className="hero-logo"
          src={ASSETS.logo}
          alt={IMAGE_ALT.logo}
          fetchPriority="high"
          onClick={onPlay}
        />
        <p className="names">{HERO.names}</p>
        <p className="tagline">{HERO.tagline}</p>
        <button type="button" className="play" aria-label={HERO.playButtonAria} onClick={onPlay}>
          <svg viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
            <path d="M0 0l10 6-10 6z" />
          </svg>
          <span>{HERO.playButtonLabel}</span>
        </button>
        <p className="hero-meta">{HERO.meta}</p>
        <a className="scroll-cue" href={`#${DOM_IDS.invite}`}>
          {HERO.scrollCue} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </header>
  );
}
