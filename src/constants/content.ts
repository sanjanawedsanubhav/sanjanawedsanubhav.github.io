/**
 * SINGLE SOURCE OF TRUTH for every piece of changeable text, date, link,
 * asset path and tuning value on the site.
 *
 * To change copy, dates, venues, music or behaviour, edit THIS file only.
 * Components must never hard-code user-facing strings or magic numbers.
 *
 * Content mirrors "Wedding_Invite_Final.pdf" (designed by Naumi Designs), with the
 * Bou Bhaat page left out on purpose.
 */

/* -------------------------------------------------------------------------- */
/* Site / SEO                                                                 */
/* -------------------------------------------------------------------------- */

export const SITE = {
  name: 'Anubhav & Sanjana',
  title: 'Anubhav & Sanjana',
  description: 'Sangeet on 1 Feb and the Wedding Reception on 4 Feb 2027 in Kolkata. Come celebrate with us.',
  lang: 'en',
  themeColor: '#f7eadb',
  /**
   * Absolute origin (no path) used for Open Graph URLs. In GitHub Actions this is filled in
   * automatically from the Pages settings; set the repository variable SITE_URL to override it
   * (e.g. a custom domain). The fallback is only used for local builds.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://anubhav-weds-sanjana.example.com').replace(/\/$/, ''),
  openGraph: {
    title: 'Anubhav & Sanjana are getting married',
    description: 'Sangeet · 1 Feb | Wedding Reception · 4 Feb 2027 · Kolkata',
    type: 'website' as const,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: 'Monogram AS inside a wreath of flowers and parrots',
  },
  /** Browser tab title when a guest opens a personalised link (?to=Name). */
  guestTitle: (name: string): string => `${name}, you're invited — Anubhav & Sanjana`,
} as const;

/* -------------------------------------------------------------------------- */
/* Assets (paths relative to /public)                                         */
/* -------------------------------------------------------------------------- */

export const ASSETS = {
  favicon: 'favicon.ico',
  appleIcon: 'assets/icon-180.png',
  shareImage: 'assets/share.jpg',
  /** "AS" monogram inside the parrot-and-flower wreath (from the invitation PDF). */
  logo: 'assets/logo.webp',
  /** Engraved flowering vine on a string, used for the hanging garlands. */
  vine: 'assets/vine.webp',
  /** Natural size of vine.webp, used to keep its proportions. */
  vineSize: { width: 376, height: 1511 },
  /** Background song. Set to e.g. 'assets/song.mp3' to enable music (none supplied yet). */
  song: 'assets/song.mp3' as string,
} as const;

export const IMAGE_ALT = {
  logo: 'Monogram AS inside a wreath of flowers and parrots',
} as const;

/** Things that fall across the page: pink bougainvillea petals and the white jasmine flower. */
export const PETALS: readonly { src: string; size: number }[] = [
  { src: 'assets/petal1.webp', size: 26 },
  { src: 'assets/petal2.webp', size: 24 },
  { src: 'assets/petal3.webp', size: 28 },
  { src: 'assets/petal1.webp', size: 22 },
  { src: 'assets/petal3.webp', size: 20 },
  { src: 'assets/flower.webp', size: 26 },
];

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const HERO = {
  names: 'Anubhav & Sanjana',
  tagline: 'Wedding celebrations',
  playButtonLabel: 'Press play',
  playButtonAria: 'Press play to start the celebration',
  meta: 'February 2027 · Kolkata',
  scrollCue: 'Scroll down',
  /** Personal greeting: ?to=Anu%20%26%20Family  →  "Dear Anu & Family," */
  greeting: (name: string): string => `Dear ${name},`,
} as const;

/* -------------------------------------------------------------------------- */
/* Invitation wording (PDF page 1, shown as plain text on the page)           */
/* -------------------------------------------------------------------------- */

export const COUPLE = {
  intro: ['We are delighted to invite you', 'to the wedding celebrations of'],
  first: {
    name: 'Anubhav',
    relations: ['Son of Chhonda & Adinyapunya Bose', 'Grandson of Late Gouri and Late Jibananda Bose'],
  },
  joiner: 'with',
  second: {
    name: 'Sanjana',
    relations: [
      'Daughter of Anita and Sanjay Garodia',
      'Granddaughter of Nirmala and Late Raman Lal Garodia',
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Events (PDF pages 2 and 4)                                                 */
/* -------------------------------------------------------------------------- */

/** Colour themes are defined in src/styles/themes.css ([data-theme="…"]). */
export type EventTheme = 'sangeet' | 'reception';

export interface WeddingEvent {
  id: string;
  title: string;
  blurb: readonly string[];
  date: { month: string; day: string; year: string; weekday: string };
  time: string;
  venueName: string;
  address: readonly string[];
  /** Search string for the "Get directions" Google Maps link. */
  mapsQuery: string;
  /** ISO-8601 with explicit offset (India time). Drives the countdown. */
  start: string;
  theme: EventTheme;
  scene: string;
  sceneAlt: string;
}

export const EVENTS_SECTION = {
  directionsLabel: 'Get directions',
} as const;

export const EVENTS: readonly WeddingEvent[] = [
  {
    id: 'sangeet',
    title: 'Sangeet',
    blurb: ['Join us for an evening of', 'music, dance, togetherness and love.'],
    date: { month: 'FEB', day: '01', year: '2027', weekday: 'Monday' },
    time: '7 pm onwards',
    venueName: 'The Almond Banquet',
    address: ['Bengal Eco Intelligent Park, EM-3, EM Block', 'Sector 5, Salt Lake, Kolkata 700091'],
    mapsQuery:
      'The Almond Banquet, Bengal Eco Intelligent Park, EM-3, EM Block, Sector 5, Salt Lake, Kolkata 700091',
    start: '2027-02-01T19:00:00+05:30',
    theme: 'sangeet',
    scene: 'assets/scene-sangeet.webp',
    sceneAlt: 'Illustration of a maroon umbrella, guitar, lantern and gramophone around a cushioned bench',
  },
  {
    id: 'reception',
    title: 'Wedding Reception',
    blurb: [
      'We invite you to the wedding reception of Sanjana and Anubhav,',
      'as they begin a wonderful new journey in life.',
    ],
    date: { month: 'FEB', day: '04', year: '2027', weekday: 'Thursday' },
    time: '7pm onwards',
    venueName: 'Royal Bengal Room',
    address: ['City Centre 1, DC Block, Sector 1', 'Bidhannagar, Kolkata 700066'],
    mapsQuery: 'Royal Bengal Room, City Centre 1, DC Block, Sector 1, Bidhannagar, Kolkata 700066',
    start: '2027-02-04T19:00:00+05:30',
    theme: 'reception',
    scene: 'assets/scene-reception.webp',
    sceneAlt: 'Illustration of a floral arch with navy drapes, a crystal chandelier and golden lanterns',
  },
];

/* -------------------------------------------------------------------------- */
/* Countdown                                                                  */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/* Routes: which event cards each URL shows                                   */
/* -------------------------------------------------------------------------- */

/**
 * "/" shows the invitation with no event cards. Each key below becomes a pre-rendered page
 * (e.g. /sangeet/) that shows only the listed events, in this order. Ids must exist in EVENTS.
 */
export const VIEWS = {
  sangeet: ['sangeet'],
  reception: ['reception'],
  all: ['sangeet', 'reception'],
} as const satisfies Record<string, readonly string[]>;

export type ViewKey = keyof typeof VIEWS;

export const COUNTDOWN = {
  /** The countdown targets the first event shown on the page; it is hidden when no events are shown. */
  label: 'The celebrations begin in',
  doneLabel: 'Thank you for celebrating with us',
  ariaLabel: (eventTitle: string): string => `Countdown to the ${eventTitle}`,
  units: { d: 'days', h: 'hours', m: 'mins', s: 'secs' },
  placeholder: '--',
} as const;

/* -------------------------------------------------------------------------- */
/* Closing (PDF page 5, shown without a card)                                 */
/* -------------------------------------------------------------------------- */

export const CLOSING = {
  blessing: ['Your gracious presence will make', 'our celebration memorable'],
  heading: 'With love,',
  from: 'Chhonda and Adinapunya (Apu)',
} as const;

export const FOOTER = {
  credit: 'Invitation designed by Naumi Designs',
} as const;

export const NOT_FOUND = {
  heading: 'Page not found',
  body: "This page isn't part of the invitation.",
  cta: 'Back to the invitation',
} as const;

/* -------------------------------------------------------------------------- */
/* Music                                                                      */
/* -------------------------------------------------------------------------- */

export const MUSIC = {
  playLabel: 'Play music',
  pauseLabel: 'Pause music',
} as const;

/* -------------------------------------------------------------------------- */
/* Behaviour & animation tuning                                               */
/* -------------------------------------------------------------------------- */

export const TIMING = {
  /** After "Press play", wait this long before scrolling to the invitation text. */
  scrollAfterPlayMs: 2300,
  scrollAfterPlayReducedMs: 300,
  countdownTickMs: 1000,
} as const;

export const GUEST = {
  maxGreetingChars: 60,
  maxTitleChars: 40,
  queryKey: 'to',
} as const;

/**
 * Hanging vines along the top of the hero. Each entry is [height in px, px the string is pulled up];
 * null leaves a gap so nothing hangs over the monogram.
 */
export const GARLANDS = {
  mobile: [[150, 25], [195, 0], [130, 40], null, null, [130, 40], [195, 0], [150, 25]] as const,
  desktop: [
    [240, 15],
    [300, 0],
    [190, 45],
    [260, 10],
    null,
    null,
    null,
    null,
    [260, 10],
    [190, 45],
    [300, 0],
    [240, 15],
  ] as const,
  mobileMaxWidth: 600,
  gapWidth: 40,
} as const;

export const MOTION = {
  mobileMaxWidth: 600,
  /** Petals in the burst when play is pressed. */
  burstMobile: 22,
  burstDesktop: 34,
  /** Gentle shower when the page first opens. */
  introMobile: 10,
  introDesktop: 16,
  introDelayMs: 500,
  /** After play, one petal falls every … ms for as long as the page is open. */
  drizzleMobileMs: 1100,
  drizzleDesktopMs: 800,
} as const;

export const REVEAL_THRESHOLDS = { section: 0.15, heading: 0.2 } as const;

/* -------------------------------------------------------------------------- */
/* DOM hooks shared between components and the motion engine                  */
/* -------------------------------------------------------------------------- */

export const DOM_IDS = {
  hero: 'top',
  invite: 'invite',
  fx: 'fx',
  logo: 'hero-logo',
  music: 'music',
} as const;
