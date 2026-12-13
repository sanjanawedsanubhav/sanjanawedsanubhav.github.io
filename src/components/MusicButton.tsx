'use client';

import { DOM_IDS, MUSIC } from '@/constants/content';
import { useMusic } from '@/providers/MusicProvider';

/** Floating play/pause toggle (bottom-left). Hidden when no song is configured. */
export function MusicButton() {
  const { enabled, playing, toggle } = useMusic();
  return (
    <button
      type="button"
      id={DOM_IDS.music}
      className={playing ? 'music on' : 'music'}
      hidden={!enabled}
      aria-pressed={playing}
      onClick={toggle}
    >
      <span className="bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <svg className="play-ico" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
        <path d="M0 0l10 6-10 6z" />
      </svg>
      <span className="music-label">{playing ? MUSIC.pauseLabel : MUSIC.playLabel}</span>
    </button>
  );
}
