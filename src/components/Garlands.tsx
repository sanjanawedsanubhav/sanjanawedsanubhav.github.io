'use client';

import { useEffect, useState } from 'react';
import { ASSETS, GARLANDS } from '@/constants/content';
import { AssetImage } from './AssetImage';

type Vine = readonly [number, number] | null;

/** Engraved flowering vines hanging on strings. The pattern depends on viewport, so it renders after mount. */
export function Garlands() {
  const [vines, setVines] = useState<readonly Vine[]>([]);

  useEffect(() => {
    setVines(window.innerWidth < GARLANDS.mobileMaxWidth ? GARLANDS.mobile : GARLANDS.desktop);
  }, []);

  const ratio = ASSETS.vineSize.width / ASSETS.vineSize.height;

  return (
    <div className="garlands" aria-hidden="true">
      {vines.map((v, i) =>
        v ? (
          <div
            key={i}
            className={i % 2 ? 'garland flip' : 'garland'}
            style={{ width: Math.round(v[0] * ratio), marginTop: -v[1] }}
          >
            <AssetImage src={ASSETS.vine} alt="" />
          </div>
        ) : (
          <div key={i} className="garland gap" style={{ width: GARLANDS.gapWidth }} />
        ),
      )}
    </div>
  );
}
