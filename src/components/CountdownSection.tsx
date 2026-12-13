import { COUNTDOWN, type WeddingEvent } from '@/constants/content';
import { Countdown } from './Countdown';

export function CountdownSection({ event }: { event: WeddingEvent }) {
  return (
    <section id="countdown" className="center" aria-label={COUNTDOWN.ariaLabel(event.title)}>
      <div className="wrap reveal">
        <Countdown start={event.start} />
      </div>
    </section>
  );
}
