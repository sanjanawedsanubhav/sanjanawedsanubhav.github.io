import { DOM_IDS, MOTION, PETALS } from '../constants/content';
import { withBase } from './url';

/**
 * Falling petals. Spawns short-lived <img> nodes into the fixed #fx layer, so they
 * drift over the whole page. Kept outside React on purpose: these nodes live for a
 * few seconds each and never need re-rendering. Created once by <Hero /> and
 * destroyed on unmount (StrictMode-safe).
 */
export interface Motion {
  /** Burst out of the monogram, then keep a gentle drizzle going across the page. */
  celebrate(): void;
  destroy(): void;
}

const NOOP: Motion = { celebrate: () => undefined, destroy: () => undefined };

const rand = (a: number, b: number): number => a + Math.random() * (b - a);

export function createMotion(): Motion {
  const fx = document.getElementById(DOM_IDS.fx);
  const logo = document.getElementById(DOM_IDS.logo);
  if (!fx || !logo) return NOOP;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return NOOP;

  const timeouts = new Set<number>();
  let drizzleId = 0;
  const isMobile = (): boolean => window.innerWidth < MOTION.mobileMaxWidth;
  const sources = PETALS.map((p) => ({ src: withBase(p.src), size: p.size }));

  function petal(fromLogo: boolean): void {
    const pick = sources[Math.floor(Math.random() * sources.length)];
    if (!pick) return;
    const el = document.createElement('img');
    el.className = 'petal';
    el.src = pick.src;
    el.alt = '';
    el.decoding = 'async';
    el.style.width = `${pick.size}px`;

    const r = logo!.getBoundingClientRect();
    const burst = fromLogo && r.bottom > 0 && r.top < window.innerHeight;
    el.style.setProperty('--x0', `${burst ? r.left + r.width / 2 - 12 : rand(0, window.innerWidth)}px`);
    el.style.setProperty('--y0', `${burst ? r.top + r.height / 2 - 12 : -40}px`);
    el.style.setProperty('--dx', `${burst ? rand(-0.5, 0.5) * window.innerWidth : rand(-80, 80)}px`);
    el.style.setProperty('--up', `${burst ? rand(-0.4, -0.12) * window.innerHeight : rand(40, 140)}px`);
    el.style.setProperty('--r', `${rand(-540, 540)}deg`);
    el.style.setProperty('--s', rand(0.75, 1.3).toFixed(2));
    el.style.setProperty('--d', `${(burst ? rand(2.8, 4.4) : rand(6, 9)).toFixed(2)}s`);
    el.style.animationDelay = `${burst ? rand(0, 0.25) : rand(0, 1.5)}s`;
    el.addEventListener('animationend', () => el.remove());
    fx!.appendChild(el);
  }

  function celebrate(): void {
    const n = isMobile() ? MOTION.burstMobile : MOTION.burstDesktop;
    for (let i = 0; i < n; i++) petal(true);
    if (!drizzleId) {
      drizzleId = window.setInterval(
        () => {
          if (!document.hidden) petal(false);
        },
        isMobile() ? MOTION.drizzleMobileMs : MOTION.drizzleDesktopMs,
      );
    }
  }

  // a light shower as the page opens
  const introId = window.setTimeout(() => {
    timeouts.delete(introId);
    const n = isMobile() ? MOTION.introMobile : MOTION.introDesktop;
    for (let i = 0; i < n; i++) petal(false);
  }, MOTION.introDelayMs);
  timeouts.add(introId);

  return {
    celebrate,
    destroy() {
      timeouts.forEach((id) => window.clearTimeout(id));
      timeouts.clear();
      if (drizzleId) window.clearInterval(drizzleId);
      drizzleId = 0;
      fx!.replaceChildren();
    },
  };
}
