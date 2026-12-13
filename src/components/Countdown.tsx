'use client';

import { useEffect, useState } from 'react';
import { COUNTDOWN, TIMING } from '@/constants/content';
import { getCountdown, type CountdownParts } from '@/lib/countdown';

const UNIT_KEYS = ['d', 'h', 'm', 's'] as const;

type State = { phase: 'pending' } | { phase: 'running'; parts: CountdownParts } | { phase: 'done' };

/** Live countdown to `start` (ISO-8601). Renders placeholders on the server, ticks on the client. */
export function Countdown({ start }: { start: string }) {
  const [state, setState] = useState<State>({ phase: 'pending' });

  useEffect(() => {
    const target = Date.parse(start);
    const tick = (): void => {
      const parts = getCountdown(Date.now(), target);
      setState(parts ? { phase: 'running', parts } : { phase: 'done' });
    };
    tick();
    const id = window.setInterval(tick, TIMING.countdownTickMs);
    return () => window.clearInterval(id);
  }, [start]);

  return (
    <>
      <span className="eyebrow">{state.phase === 'done' ? COUNTDOWN.doneLabel : COUNTDOWN.label}</span>
      {state.phase !== 'done' && (
        <div className="countdown" role="timer" aria-live="off">
          {UNIT_KEYS.map((k) => {
            const value = state.phase === 'running' ? state.parts[k] : COUNTDOWN.placeholder;
            return (
              <div className="unit" key={k}>
                {/* keyed by value so the "tick" animation replays on every change */}
                <b key={value} className={state.phase === 'running' ? 'tick' : undefined}>
                  {value}
                </b>
                <span>{COUNTDOWN.units[k]}</span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
