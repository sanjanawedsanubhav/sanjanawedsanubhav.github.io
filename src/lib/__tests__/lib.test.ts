import { describe, expect, it } from 'vitest';
import { ASSETS, EVENTS, GARLANDS, PETALS, SITE, VIEWS } from '../../constants/content';
import { getCountdown } from '../countdown';
import { sanitizeGuestName } from '../guest';
import { absoluteUrl, joinBase, mapsDirectionsUrl } from '../url';
import { eventsForView, isViewKey, VIEW_KEYS } from '../views';

describe('getCountdown', () => {
  const target = Date.parse('2027-02-01T19:00:00+05:30');
  it('returns null once the target is reached', () => {
    expect(getCountdown(target, target)).toBeNull();
    expect(getCountdown(target + 1, target)).toBeNull();
  });
  it('splits into zero-padded d/h/m/s', () => {
    const now = target - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    expect(getCountdown(now, target)).toEqual({ d: '02', h: '03', m: '04', s: '05' });
  });
  it('rounds partial seconds down', () => {
    expect(getCountdown(target - 1500, target)).toEqual({ d: '00', h: '00', m: '00', s: '01' });
  });
  it('is safe for invalid targets', () => {
    expect(getCountdown(0, Number.NaN)).toBeNull();
  });
});

describe('sanitizeGuestName', () => {
  it('handles empty values', () => {
    expect(sanitizeGuestName(null, 10)).toBe('');
    expect(sanitizeGuestName('   ', 10)).toBe('');
  });
  it('trims and caps length', () => {
    expect(sanitizeGuestName('  Anu & Family  ', 60)).toBe('Anu & Family');
    expect(sanitizeGuestName('abcdefghij', 4)).toBe('abcd');
  });
});

describe('url helpers', () => {
  it('joins base path and asset path with a single slash', () => {
    expect(joinBase('', 'assets/a.webp')).toBe('/assets/a.webp');
    expect(joinBase('/repo/', '/assets/a.webp')).toBe('/repo/assets/a.webp');
  });
  it('builds absolute URLs', () => {
    expect(absoluteUrl('https://x.test/', '/assets/share.jpg')).toBe('https://x.test/assets/share.jpg');
  });
  it('encodes the maps query', () => {
    expect(mapsDirectionsUrl('A & B, C')).toBe(
      'https://www.google.com/maps/search/?api=1&query=A%20%26%20B%2C%20C',
    );
  });
});

describe('content integrity', () => {
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  it('has unique event ids with valid ISO start dates', () => {
    const ids = EVENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of EVENTS) expect(Number.isNaN(Date.parse(e.start))).toBe(false);
  });
  it('keeps the printed date, weekday and ISO start in agreement', () => {
    for (const e of EVENTS) {
      const [year, month, day] = e.start.slice(0, 10).split('-');
      const weekday = WEEKDAYS[new Date(`${year}-${month}-${day}T00:00:00Z`).getUTCDay()];
      expect(e.date.year).toBe(year);
      expect(e.date.day).toBe(day);
      expect(e.date.weekday).toBe(weekday);
    }
  });
  it('lists events in chronological order', () => {
    const starts = EVENTS.map((e) => Date.parse(e.start));
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });
  it('only references existing events in VIEWS', () => {
    for (const ids of Object.values(VIEWS))
      for (const id of ids) expect(EVENTS.some((e) => e.id === id)).toBe(true);
  });
  it('points every image at a file under assets/', () => {
    for (const e of EVENTS) expect(e.scene.startsWith('assets/')).toBe(true);
    for (const p of PETALS) expect(p.src.startsWith('assets/')).toBe(true);
    expect(ASSETS.logo.startsWith('assets/')).toBe(true);
    expect(ASSETS.vine.startsWith('assets/')).toBe(true);
  });
  it('leaves the middle of the garland row empty so nothing hangs over the monogram', () => {
    for (const row of [GARLANDS.mobile, GARLANDS.desktop]) {
      const mid = Math.floor(row.length / 2);
      expect(row[mid]).toBe(null);
      expect(row[mid - 1]).toBe(null);
    }
  });
  it('gives link previews a title and no description line', () => {
    expect(SITE.openGraph.title).toBe("Anubhav and Sanjana's wedding invitation");
    expect('description' in SITE.openGraph).toBe(false);
    expect('description' in SITE).toBe(false);
  });
});

describe('route views', () => {
  const ids = (view: Parameters<typeof eventsForView>[0]) => eventsForView(view).map((e) => e.id);

  it('shows no cards on the default page', () => {
    expect(eventsForView()).toEqual([]);
  });
  it('exposes exactly the six invite links', () => {
    expect(VIEW_KEYS).toEqual(['sangt', 'recptn', 'brbr', 'shdi', 'hldi', 'sangsh']);
  });
  it('shows the right cards, in date order, on each link', () => {
    expect(ids('sangt')).toEqual(['sangeet']);
    expect(ids('recptn')).toEqual(['reception']);
    expect(ids('brbr')).toEqual(['bou-bhaat', 'reception']);
    expect(ids('shdi')).toEqual(['sangeet', 'wedding', 'bou-bhaat', 'reception']);
    expect(ids('hldi')).toEqual(['haldi', 'sangeet', 'wedding', 'bou-bhaat', 'reception']);
    expect(ids('sangsh')).toEqual(['sangeet', 'wedding']);
  });
  it('keeps every link in chronological order', () => {
    for (const key of VIEW_KEYS) {
      const starts = eventsForView(key).map((e) => Date.parse(e.start));
      expect(starts).toEqual([...starts].sort((a, b) => a - b));
    }
  });
  it('no longer serves the old links', () => {
    for (const old of ['sangeet', 'reception', 'all', 'Hldi']) expect(isViewKey(old)).toBe(false);
  });
});
