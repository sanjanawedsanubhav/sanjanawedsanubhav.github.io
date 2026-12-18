/**
 * SINGLE SOURCE OF TRUTH for every piece of changeable text, date, link,
 * asset path and tuning value on the site.
 *
 * To change copy, dates, venues, music or behaviour, edit THIS file only.
 * Components must never hard-code user-facing strings or magic numbers.
 *
 * Content mirrors "Anubhav_Sanjana_Wedding_Invite_Punctuated.pdf" (designed by Naumi Designs).
 */

/* -------------------------------------------------------------------------- */
/* Site / SEO                                                                 */
/* -------------------------------------------------------------------------- */

export const SITE = {
  name: 'Anubhav & Sanjana',
  title: 'Anubhav & Sanjana',
  lang: 'en',
  themeColor: '#f7eadb',
  /**
   * Absolute origin (no path) used for Open Graph URLs. In GitHub Actions this is filled in
   * automatically from the Pages settings; set the repository variable SITE_URL to override it
   * (e.g. a custom domain). The fallback is only used for local builds.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://sanjanawedsanubhav.github.io').replace(/\/$/, ''),
  /**
   * Link preview (WhatsApp, iMessage, …): the image plus this one bold line. There is deliberately
   * no description, so no second line of text appears under it.
   */
  openGraph: {
    title: "Anubhav and Sanjana's wedding invitation",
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
  /** Background song: starts on "Press play" and loops while the page is open. "" disables music. */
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
/* Events (PDF pages 2–6), in date order                                      */
/* -------------------------------------------------------------------------- */

/** Colour themes are defined in src/styles/themes.css ([data-theme="…"]). */
export type EventTheme = 'haldi' | 'sangeet' | 'wedding' | 'bou-bhaat' | 'reception';

export interface WeddingEvent {
  id: string;
  title: string;
  blurb: readonly string[];
  date: { month: string; day: string; year: string; weekday: string };
  /** One entry per line (the Wedding card has two: Baraat and Varmala). */
  time: readonly string[];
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
    id: 'haldi',
    title: 'Haldi',
    blurb: [
      'We invite you to begin the wedding festivities with us',
      'as we celebrate an afternoon of cherished rituals.',
    ],
    date: { month: 'FEB', day: '01', year: '2027', weekday: 'Monday' },
    time: ['11 am onwards'],
    venueName: 'Royal Courtyard, Taj Taal Kutir',
    address: [
      'No. 11E/65, Eco Tourism Park, Eco Park Rd, AA II,',
      'Deshbandhu Nagar, New Town, Kolkata 700161',
    ],
    mapsQuery:
      'Taj Taal Kutir, No. 11E/65, Eco Tourism Park, Eco Park Rd, AA II, Deshbandhu Nagar, New Town, Kolkata 700161',
    start: '2027-02-01T11:00:00+05:30',
    theme: 'haldi',
    scene: 'assets/scene-haldi.webp',
    sceneAlt: 'Illustration of a yellow umbrella, marigold tree, turmeric bowls and a brass pot',
  },
  {
    id: 'sangeet',
    title: 'Sangeet',
    blurb: ['Join us for an evening of', 'music, dance, togetherness and love.'],
    date: { month: 'FEB', day: '01', year: '2027', weekday: 'Monday' },
    time: ['7pm to 11.30pm'],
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
    id: 'wedding',
    title: 'Wedding',
    blurb: [
      'Groove to the Baraat beats, and witness our most special',
      'moment as Anubhav and Sanjana take the Pheras.',
    ],
    date: { month: 'FEB', day: '02', year: '2027', weekday: 'Tuesday' },
    time: ['Baraat - 1pm onwards, Rose Room', 'Varmala - 3:30pm, Grand View Terrace'],
    venueName: 'Taj Taal Kutir',
    // The PDF prints the Sangeet venue's address here; this is Taj Taal Kutir's address (as on the Haldi page).
    address: [
      'No. 11E/65, Eco Tourism Park, Eco Park Rd, AA II,',
      'Deshbandhu Nagar, New Town, Kolkata 700161',
    ],
    mapsQuery:
      'Taj Taal Kutir, No. 11E/65, Eco Tourism Park, Eco Park Rd, AA II, Deshbandhu Nagar, New Town, Kolkata 700161',
    start: '2027-02-02T13:00:00+05:30',
    theme: 'wedding',
    scene: 'assets/scene-wedding.webp',
    sceneAlt: 'Illustration of a golden wedding mandap hung with jasmine and rose garlands',
  },
  {
    id: 'bou-bhaat',
    title: 'Bou Bhaat',
    blurb: [
      'As the newlyweds step into our home to begin their new life',
      'together, we would be delighted by your presence and blessings.',
    ],
    date: { month: 'FEB', day: '03', year: '2027', weekday: 'Wednesday' },
    time: ['12pm onwards'],
    venueName: 'Aasha Lawns',
    address: ['Aasha Apartment, 93 DPS Road', 'Tollygunge, Kolkata 700033'],
    mapsQuery: 'Aasha Lawns, Aasha Apartment, 93 DPS Road, Tollygunge, Kolkata 700033',
    start: '2027-02-03T12:00:00+05:30',
    theme: 'bou-bhaat',
    scene: 'assets/scene-bou-bhaat.webp',
    sceneAlt: 'Illustration of a cane screen, brass vase, flowers and a cushioned bench with a yellow shawl',
  },
  {
    id: 'reception',
    title: 'Wedding Reception',
    blurb: [
      'We invite you to the wedding reception of Sanjana and Anubhav,',
      'as they begin a wonderful new journey in life.',
    ],
    date: { month: 'FEB', day: '04', year: '2027', weekday: 'Thursday' },
    time: ['7pm onwards'],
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
/* Routes: which event cards each URL shows                                   */
/* -------------------------------------------------------------------------- */

/**
 * "/" shows the invitation with no event cards. Each key below becomes a pre-rendered page
 * (e.g. /sangt/) that shows only the listed events, in this order. Ids must exist in EVENTS.
 * Keys are the exact link endings to send out, so keep them lowercase.
 */
export const VIEWS = {
  /** Sangeet only */
  sangt: ['sangeet'],
  /** Reception only */
  recptn: ['reception'],
  /** Bou Bhaat + Reception */
  brbr: ['bou-bhaat', 'reception'],
  /** Sangeet + Wedding + Bou Bhaat + Reception */
  shdi: ['sangeet', 'wedding', 'bou-bhaat', 'reception'],
  /** Haldi + Sangeet + Wedding + Bou Bhaat + Reception */
  hldi: ['haldi', 'sangeet', 'wedding', 'bou-bhaat', 'reception'],
  /** Sangeet + Wedding */
  sangsh: ['sangeet', 'wedding'],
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
/* Closing (shown without a card)                                             */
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
