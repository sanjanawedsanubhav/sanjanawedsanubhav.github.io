import { ASSETS, CLOSING, FOOTER, IMAGE_ALT } from '@/constants/content';
import { AssetImage } from './AssetImage';
import { Lines } from './Lines';

/** PDF page 5: wreath, blessing and sign-off, set straight on the page (no card). */
export function Closing() {
  return (
    <section className="closing center" id="closing">
      <div className="wrap reveal">
        <AssetImage className="closing-logo" src={ASSETS.logo} alt={IMAGE_ALT.logo} loading="lazy" />
        <p className="blessing">
          <Lines lines={CLOSING.blessing} />
        </p>
        <div className="closing-rule" aria-hidden="true" />
        <h2 className="love display">{CLOSING.heading}</h2>
        <p className="from">{CLOSING.from}</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <small>{FOOTER.credit}</small>
    </footer>
  );
}
