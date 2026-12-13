import { DOM_IDS, type ViewKey } from '@/constants/content';
import { eventsForView } from '@/lib/views';
import { GuestProvider } from '@/providers/GuestProvider';
import { MusicProvider } from '@/providers/MusicProvider';
import { Closing, Footer } from './Closing';
import { CountdownSection } from './CountdownSection';
import { Events } from './Events';
import { Hero } from './Hero';
import { InviteText } from './InviteText';
import { MusicButton } from './MusicButton';
import { ScrollEffects } from './ScrollEffects';

/**
 * The whole one-page invitation. `view` picks which event cards appear
 * (see VIEWS in content.ts); without one, no cards or countdown are shown.
 */
export function InvitationPage({ view }: { view?: ViewKey }) {
  const events = eventsForView(view);
  const first = events[0];

  return (
    <MusicProvider>
      <GuestProvider>
        <Hero />
        <main>
          <InviteText />
          <Events events={events} />
          {first && <CountdownSection event={first} />}
          <Closing />
        </main>
        <Footer />

        {/* fixed layer the falling petals are spawned into (lib/motion.ts) */}
        <div className="fx" id={DOM_IDS.fx} aria-hidden="true" />
        <MusicButton />
        <ScrollEffects />
      </GuestProvider>
    </MusicProvider>
  );
}
