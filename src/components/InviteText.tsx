import { COUPLE, DOM_IDS } from '@/constants/content';
import { Lines } from './Lines';

function Person({ name, relations }: { name: string; relations: readonly string[] }) {
  return (
    <>
      <p className="person display">{name}</p>
      <p className="relations">
        <Lines lines={relations} />
      </p>
    </>
  );
}

/** PDF page 1 wording, set straight on the page background (no card). */
export function InviteText() {
  return (
    <section className="invite" id={DOM_IDS.invite}>
      <div className="wrap reveal">
        <p className="intro">
          <Lines lines={COUPLE.intro} />
        </p>
        <Person {...COUPLE.first} />
        <p className="joiner">{COUPLE.joiner}</p>
        <Person {...COUPLE.second} />
      </div>
    </section>
  );
}
