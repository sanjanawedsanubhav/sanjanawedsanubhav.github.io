import { EVENTS_SECTION, type WeddingEvent } from '@/constants/content';
import { mapsDirectionsUrl } from '@/lib/url';
import { AssetImage } from './AssetImage';
import { Lines } from './Lines';

function EventCard({ event }: { event: WeddingEvent }) {
  const { date } = event;
  return (
    <article className="event leaf-frame reveal" data-event={event.id} data-theme={event.theme}>
      <AssetImage
        className="event-scene"
        src={event.scene}
        alt={event.sceneAlt}
        loading="lazy"
        decoding="async"
      />
      <h2 className="display">{event.title}</h2>
      <p className="blurb">
        <Lines lines={event.blurb} />
      </p>

      <time className="date" dateTime={event.start.slice(0, 10)}>
        <span className="rule" aria-hidden="true" />
        <span className="mon">{date.month}</span>
        <span className="day">{date.day}</span>
        <span className="yr">{date.year}</span>
        <span className="rule" aria-hidden="true" />
      </time>
      <p className="weekday">{date.weekday}</p>

      <p className="time">
        <Lines lines={event.time} />
      </p>
      <p className="venue-name">{event.venueName}</p>
      <p className="address">
        <Lines lines={event.address} />
      </p>
      <a
        className="btn directions"
        href={mapsDirectionsUrl(event.mapsQuery)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {EVENTS_SECTION.directionsLabel}
      </a>
    </article>
  );
}

/** One framed card per event, in the PDF's colours. Renders nothing when there are no events. */
export function Events({ events }: { events: readonly WeddingEvent[] }) {
  if (events.length === 0) return null;
  return (
    <section id="events">
      <div className="wrap events">
        {events.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </section>
  );
}
