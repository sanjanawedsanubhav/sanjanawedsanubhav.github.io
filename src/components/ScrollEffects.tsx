'use client';

import { useEffect } from 'react';
import { REVEAL_THRESHOLDS } from '@/constants/content';

/**
 * Adds `.in` to `.reveal` blocks and `.write` headings as they scroll into view.
 * Renders nothing; the CSS in styles/reveal.css does the animating.
 */
export function ScrollEffects() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal, .write').forEach((el) => el.classList.add('in'));
      return;
    }

    // A heading clipped to nothing never counts as visible, so watch its parent block instead.
    const writeIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll(':scope > .write').forEach((h) => h.classList.add('in'));
          writeIO.unobserve(e.target);
        }),
      { threshold: REVEAL_THRESHOLDS.heading },
    );
    document.querySelectorAll('.write').forEach((h) => h.parentElement && writeIO.observe(h.parentElement));

    const revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          revealIO.unobserve(e.target);
        }),
      { threshold: REVEAL_THRESHOLDS.section },
    );
    document.querySelectorAll('.reveal').forEach((el) => revealIO.observe(el));

    return () => {
      writeIO.disconnect();
      revealIO.disconnect();
    };
  }, []);

  return null;
}
