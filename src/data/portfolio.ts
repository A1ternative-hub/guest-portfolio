/**
 * Single source of truth for everything shown in the portfolio.
 *
 * Facts, screenshots, download URLs, sizes, checksums and download counts were
 * taken from github.com/addictedcaf/ColorCC (README + GitHub Releases API) and
 * the public Colored Modules preview on 22 December 2026.
 *
 * Update this file when a new ColorCC release ships. Nothing here is invented:
 * the Luau section intentionally exposes no fake projects or downloads.
 */

export const SNAPSHOT_DATE = '22 Dec 2026'

export const sections = [
  { id: 'work', num: '01', label: 'Work', nav: 'Work' },
  { id: 'modules', num: '02', label: 'Community', nav: 'Modules' },
  { id: 'luau', num: '03', label: 'Luau', nav: 'Luau' },
  { id: 'about', num: '04', label: 'About', nav: 'About' },
] as const

export const sectionIds = sections.map((section) => section.id)

export const profile = {
  name: 'Guest',
  handle: 'gtsw1',
  role: 'Independent developer',
  tagline: 'Independent developer. LSPosed modules, Luau, and interfaces that feel alive.',
  discord: 'gtsw1',
  telegramPersonal: { label: '@Guestoss', url: 'https://t.me/Guestoss' },
  github: { label: 'addictedcaf', url: 'https://github.com/addictedcaf' },
  repos: {
    colorcc: 'https://github.com/addictedcaf/ColorCC',
    releases: 'https://github.com/addictedcaf/ColorCC/releases',
    issues: 'https://github.com/addictedcaf/ColorCC/issues',
    profile: 'https://github.com/addictedcaf/addictedcaf',
  },
  avatar: './assets/profile/guest-avatar.webp',
  discordAvatar: './assets/profile/discord-avatar.webp',
  discordDecoration: './assets/profile/discord-decoration.webp',
  copyright: '© 2026 Guest. All rights reserved.',
  typewriter: [
    'Main Developer · ColorCC',
    'LSPosed module maker',
    'Luau, kept private',
    'Interfaces that feel alive',
  ],
}

/**
 * Verified Discord profile (japi.rest lookup, 22 Dec 2026). The card fetches
 * the profile live with this ID and falls back to the bundled snapshot copy.
 * Override with VITE_DISCORD_USER_ID if the account ever changes.
 */
export const discordAccount = {
  id: '938854770670706718',
  username: 'gtsw1',
  displayName: 'Guest',
  memberSince: 'Feb 2022',
  clanTag: 'P4P',
  clanGuildId: '1536496058018963546',
  clanBadge: 'b1dc33d557c4d3c9db80ac12762f5b9f',
  decorationAsset: 'a_6849a20e97b279bd835ed5526597196e',
}

/**
 * Three lanes of work — a short signpost right after the hero. Each card links
 * to the chapter that covers it in depth, so nothing here repeats the detail.
 */
export const focusAreas = [
  {
    id: 'android',
    num: '01',
    kicker: 'Android systems',
    title: 'I work close to the system.',
    body: 'System UI, glass, blur and touch feedback — where a single dropped frame is impossible to hide.',
    tags: ['LSPosed', 'System UI', 'Glass & blur'],
    href: '#work',
    cta: 'See it shipped',
    tilt: -0.8,
  },
  {
    id: 'luau',
    num: '02',
    kicker: 'Luau / Roblox',
    title: 'A second craft, kept private.',
    body: 'Exploit scripting, kept private: tight input loops, small tools and code that stays out of the way.',
    tags: ['Luau', 'Exploit scripting', 'Input & timing'],
    href: '#luau',
    cta: 'Read the Luau note',
    tilt: 0,
  },
  {
    id: 'motion',
    num: '03',
    kicker: 'Motion & interaction',
    title: 'The 60th frame is part of the feature.',
    body: 'Springs with weight, blur that follows the content, menus that grow from what you touched — on a panel or a web page.',
    tags: ['Spring physics', 'Interaction', 'Micro-motion'],
    href: '#about',
    cta: 'How I think',
    tilt: 0.8,
  },
] as const

export const marqueeItems = [
  'LSPosed modules',
  'Luau in private',
  'ColorCC',
  'Springs over eases',
  'Colored Modules',
  'No wasted frames',
  'One person, end to end',
] as const

export const github = {
  // Snapshot from the GitHub REST API on 22 Dec 2026.
  stars: 52,
  forks: 7,
  followers: 19,
  publicRepos: 2,
}

export type GalleryId = 'panel' | 'player' | 'editor'

export interface GalleryItem {
  id: GalleryId
  label: string
  kicker: string
  title: string
  description: string
  details: string[]
  src: string
  alt: string
}

export const gallery: GalleryItem[] = [
  {
    id: 'panel',
    label: 'Control centre',
    kicker: '01 · Quick panel',
    title: 'A control centre that feels poured, not drawn.',
    description:
      'Wi-Fi, Bluetooth, media, brightness and volume sit in big glass cards, with rows of round tiles underneath. Every surface reflects the screen behind the shade through live blur — a video underneath keeps moving through the glass.',
    details: [
      'Glass on cards, tiles, sliders and notifications',
      'Hold Wi-Fi, Bluetooth, mobile data, hotspot or DND for their menus',
      'VPN indicator names the app in use and opens its settings',
    ],
    src: './assets/colorcc/panel.webp',
    alt: 'ColorCC control centre on a Samsung phone with glass Wi-Fi, Bluetooth, media, brightness and volume cards.',
  },
  {
    id: 'player',
    label: 'Media player',
    kicker: '02 · Now playing',
    title: 'Album art melts into glass.',
    description:
      'Tap the media card and it opens into a full player: square artwork fading into the glass, a seek bar coloured from the cover, app extras, per-app volume and a media output switcher that can target two devices at once.',
    details: [
      'Seek bar takes its colour from the album art',
      'Per-app volume and the app’s own extra buttons',
      'Media output switcher that can play on two devices at once',
    ],
    src: './assets/colorcc/player.webp',
    alt: 'ColorCC full-screen media player with square album artwork, seek bar, playback controls and volume slider.',
  },
  {
    id: 'editor',
    label: 'Layout editor',
    kicker: '03 · Make it yours',
    title: 'Move anything. Resize everything.',
    description:
      'Hold and drag cards, sliders and tiles wherever you want them, then drag a corner to resize. Choose one to four tile rows per page, recolor icons, hide items with − and add them back with +. The Look tab holds every glass slider with a live preview.',
    details: [
      'Hold and drag cards, sliders and tiles; drag a corner to resize',
      'One to four tile rows per page, with or without names',
      'Layout and Look tabs, each with its own reset',
    ],
    src: './assets/colorcc/editor.webp',
    alt: 'ColorCC editor in layout mode showing draggable Wi-Fi, Bluetooth, media, brightness and volume tiles with resize handles.',
  },
]

export interface Release {
  tag: string
  version: string
  name: string
  dateISO: string
  dateLabel: string
  headline: string
  summary: string
  highlights: string[]
  downloadUrl: string
  fileName: string
  sizeBytes: number
  sizeLabel: string
  downloads: number
  sha256: string | null
  latest?: boolean
}

export const releases: Release[] = [
  {
    tag: 'V1.4',
    version: 'v1.4',
    name: 'V1.4',
    dateISO: '2026-12-04T21:50:34Z',
    dateLabel: '4 Dec 2026',
    headline: 'One UI 9.5 support & a rebuilt big media player',
    summary:
      'The latest build adds One UI 9.5, a cleaner ColorOS-style full media player, earbud and headphone icons that react as devices connect, and a pile of layout, performance and notification-glass fixes.',
    highlights: [
      'One UI 9.5 support',
      'Redesigned big media player: square artwork, cleaner seek line and controls',
      'Earbud and headphone icons on the volume slider and volume menu',
      'Faster opening; less redraw work with many notifications',
      'Fixes for SystemUI slowdowns, landscape buttons, diagonal tile closing and One UI 9.5 header overlap',
    ],
    downloadUrl: 'https://github.com/addictedcaf/ColorCC/releases/download/V1.4/ColorCC.apk',
    fileName: 'ColorCC.apk',
    sizeBytes: 266793,
    sizeLabel: '261 KB',
    downloads: 4032,
    sha256: 'dfde7030b1eaf0831f01fc3f76566fb953dbc275692a52b6d0a954868bf775b5',
    latest: true,
  },
  {
    tag: 'update2',
    version: 'v1.3',
    name: 'V1.3',
    dateISO: '2026-12-02T21:11:29Z',
    dateLabel: '2 Dec 2026',
    headline: 'Lighter glass, cleaner status bar, fewer leaks',
    summary:
      'Liquid glass gets thinner and lighter in dark mode, the status bar now fades behind held menus and the big player, and leftover capture threads after a theme switch are shut down properly.',
    highlights: [
      'Lighter, thinner Liquid glass in dark mode',
      'Status bar fades out behind volume, brightness and other held menus',
      'Fixes leaked capture threads and GPU blur after theme or light/dark switches',
      'Lock-screen wallpaper refresh and screen-capture retry improvements',
      'Lag diagnostics added to open/close log lines',
    ],
    downloadUrl: 'https://github.com/addictedcaf/ColorCC/releases/download/update2/ColorCC.apk',
    fileName: 'ColorCC.apk',
    sizeBytes: 266792,
    sizeLabel: '261 KB',
    downloads: 1257,
    sha256: 'a7a363db6786250b0d49d7e351ac14871b91f03018871d2ac83d76ea86c861bc',
  },
  {
    tag: 'Update1',
    version: 'v1.2',
    name: 'V1.2',
    dateISO: '2026-11-18T13:13:47Z',
    dateLabel: '18 Nov 2026',
    headline: 'One UI 8, four glass looks & full customisation',
    summary:
      'The big one. One APK now covers One UI 9, 8.5 and 8, and almost every part of the look becomes yours: four glass finishes with seven sliders, blur strengths, tile rows, icon colours, Slider jelly and glass notifications.',
    highlights: [
      'One UI 8 support in the same APK as One UI 9 and 8.5',
      'Liquid, Frosted, Opaque and None glass styles, each with live-preview sliders',
      'Light, Normal, Strong or Custom blur strength',
      'One to four tile rows per page; tiles can move anywhere among the cards',
      'Custom active icon colour, volume stream choice, Slider jelly and new app icon',
      'Dozens of fixes across panel animations, landscape, editor, One UI 8 and notifications',
    ],
    downloadUrl: 'https://github.com/addictedcaf/ColorCC/releases/download/Update1/ColorCC.apk',
    fileName: 'ColorCC.apk',
    sizeBytes: 266795,
    sizeLabel: '261 KB',
    downloads: 7077,
    sha256: '15146573e7d033cba3032157f38c620869722cd086670c0fab86f5a62710b176',
  },
  {
    tag: 'Update',
    version: 'v1.0.1',
    name: 'v1.0.1',
    dateISO: '2026-11-14T19:55:12Z',
    dateLabel: '14 Nov 2026',
    headline: 'Glass for notifications & a long polish pass',
    summary:
      'A same-day follow-up to the first release that brings glass to notification cards and their buttons, cleans up pixelated corners and icon glitches, and adds more layout customisation.',
    highlights: [
      'Glass on notification cards, including the settings and clear buttons',
      'Option to hide icon labels',
      'More missing icons available in the layout menu',
      'Fixes for pixelated glass corners, icon colour flicker and notification jitter',
      'Reworked media output menu',
    ],
    downloadUrl: 'https://github.com/addictedcaf/ColorCC/releases/download/Update/ColorCC.apk',
    fileName: 'ColorCC.apk',
    sizeBytes: 201173,
    sizeLabel: '196 KB',
    downloads: 3831,
    sha256: '5af780e3b7855ed8e736c91a0056dbe51bf7804974ffc43fc84b1d57981eac87',
  },
  {
    tag: 'Release',
    version: 'v1.0.0',
    name: 'v1.0.0',
    dateISO: '2026-11-14T17:33:56Z',
    dateLabel: '14 Nov 2026',
    headline: 'The first public build',
    summary:
      'ColorCC goes public: a ColorOS-style glass control centre for One UI 9, released as an LSPosed module with big glass cards, tall sliders, round tiles and spring motion.',
    highlights: [
      'First public ColorCC release',
      'ColorOS-style glass controls, tiles and sliders',
      'Released as an LSPosed module for One UI 9 with root',
    ],
    downloadUrl: 'https://github.com/addictedcaf/ColorCC/releases/download/Release/ColorCC.apk',
    fileName: 'ColorCC.apk',
    sizeBytes: 192981,
    sizeLabel: '188 KB',
    downloads: 579,
    sha256: '58666f0b9ead768ab0be584520e2e43ad7d6814deb77049618ebde76e47bdeae',
  },
]

export const totalDownloads = releases.reduce((sum, release) => sum + release.downloads, 0)
export const latestRelease = releases[0]

export const requirements = [
  { label: 'Phone', value: 'Samsung Galaxy on One UI 8, 8.5, 9 or 9.5' },
  { label: 'Root', value: 'Magisk or KernelSU' },
  { label: 'Zygisk', value: 'Zygisk or ReZygisk' },
  { label: 'Framework', value: 'LSPosed, with ColorCC enabled for System UI' },
  { label: 'Languages', value: 'English, Turkish, Italian, Indonesian, French' },
]

export const installSteps = [
  {
    title: 'Download the APK',
    body: 'Grab the latest ColorCC.apk from the Releases list below — the V1.4 asset I uploaded on GitHub. Older builds stay there for rollback.',
    code: null as string | null,
  },
  {
    title: 'Enable it in LSPosed',
    body: 'Open LSPosed Manager → Modules, enable ColorCC, and tick System UI in its scope.',
    code: null,
  },
  {
    title: 'Restart System UI',
    body: 'Reboot, or run this in a root terminal:',
    code: 'su -c pkill -f com.android.systemui',
  },
  {
    title: 'Pull down the quick panel',
    body: 'ColorCC should greet you instead of the stock panel. To update later, install the new APK over the old one and restart System UI again.',
    code: null,
  },
]

export const goodToKnow = {
  fallback:
    'If something fails, the stock panel takes over. After three crashes ColorCC disables itself — remove /data/user_de/0/com.android.systemui/files/colorcc_crashes, then restart System UI.',
  uninstall:
    'To remove it from a root shell: su -c "pm uninstall dev.colorcc" — or disable ColorCC in LSPosed and restart System UI. Root manager safe mode works too.',
  source:
    'The GitHub repository holds the APK and documentation only; the source is not public. ColorCC is free to download and use. Share this page or the GitHub link instead of re-uploading the APK or images.',
  disclaimer:
    'ColorCC modifies System UI on a rooted phone. It is provided as is, without warranty, and you use it at your own risk. Make sure you have a way back, such as your root manager’s safe mode. Samsung, Galaxy and One UI are trademarks of Samsung Electronics; ColorOS is a trademark of OPPO. ColorCC is an independent project, not affiliated with or endorsed by either.',
}

export const glassFeatures = [
  {
    id: 'glass',
    kicker: 'Glass engine',
    title: 'Four looks. Seven sliders. Live blur.',
    body: 'Liquid, Frosted, Opaque or None. Tune tint, edge shine, edge width, edge glow, frost, colour strength and thickness over a live preview, then choose Light, Normal, Strong or Custom blur.',
    span: 'wide',
  },
  {
    id: 'layout',
    kicker: 'Layout',
    title: 'A panel that rearranges itself around you.',
    body: 'Hold and drag cards, sliders and tiles. Resize by dragging a corner. One to four tile rows per page, custom icon colours, and − / + to remove or bring anything back.',
    span: 'normal',
  },
  {
    id: 'media',
    kicker: 'Media',
    title: 'Album art, melted into the glass.',
    body: 'A full player opens from the media card. The seek bar borrows its colour from the artwork, with app extras, per-app volume and a two-device output switcher.',
    span: 'normal',
  },
  {
    id: 'motion',
    kicker: 'Motion',
    title: 'Springs with manners.',
    body: 'Every card pours in under your finger, stretches as it falls and settles a little past its place. Swipe between panels like a liquid sheet, with rubber-band overscroll and adjustable Slider jelly.',
    span: 'normal',
  },
  {
    id: 'reliability',
    kicker: 'Reliability',
    title: 'Fast on the phones people actually carry.',
    body: 'Moving parts are drawn once and then only moved, so budget phones keep up. If anything fails the stock panel steps in; after three crashes ColorCC switches itself off.',
    span: 'normal',
  },
  {
    id: 'languages',
    kicker: 'Localisation',
    title: 'Five languages, one panel.',
    body: 'English, Turkish, Italian, Indonesian and French are built in. Every other language falls back to English.',
    span: 'wide',
  },
] as const

export const telegram = {
  name: 'Colored Modules',
  handle: '@coloredmodules',
  url: 'https://t.me/coloredmodules',
  previewUrl: 'https://t.me/s/coloredmodules',
  avatar: './assets/profile/colored-modules.webp',
  subscribers: '2.94K',
  scopeNote: 'LSPosed modules and test builds only — my Luau work is separate.',
  stats: [
    { value: '2.94K', label: 'subscribers' },
    { value: '26', label: 'photos' },
    { value: '5', label: 'videos' },
    { value: '4', label: 'files' },
  ],
  posts: [
    {
      tag: 'Release',
      tone: 'bright',
      text: 'ColorCC v1.4 is out — One UI 9.5 support, a rebuilt media player and earbud icons.',
      attachment: { title: 'ColorCC.apk', meta: 'V1.4 · 261 KB · 4,032 downloads' },
    },
    {
      tag: 'Customisation',
      tone: 'soft',
      text: 'New glass controls: tune tint, edge shine, frost and blur strength with a live preview.',
      attachment: null,
    },
    {
      tag: 'Work in progress',
      tone: 'deep',
      text: 'Testing glass on the AOD clock and capturing ColorOS 17 transitions for the next pass.',
      attachment: null,
    },
  ],
}

export const luau = {
  since: 2024,
  status: 'Private builds · nothing public yet',
  intro:
    'It’s a separate craft from my Android work: a different runtime, smaller tools and code tuned until the timing disappears.',
  note:
    'When a build is ready to go public, it will land on GitHub and right here. Until then this space stays honest — no placeholder projects, no fake downloads.',
}

/* Palette lives in styles/tokens.css: near-black, soft white, one periwinkle accent. */
