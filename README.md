# Guest — portfolio

Personal portfolio for **Guest** (`github.com/addictedcaf`, Discord **gtsw1**). It is a Guest-first single-page site: the hero introduces the person, then the page walks through what I work on, **ColorCC** (my one public project, a ColorOS-style control centre for Samsung One UI), the **Colored Modules** Telegram channel, my private Luau work since 2024, and a live Discord profile card.

The visual system is deliberately narrow: **three colours** — near-black Ink, soft-white Paper and a single periwinkle accent (Volt) with tints — and native OS cursors. No dock, no mood picker, no browser toy. Motion is everywhere, tuned for 120 Hz and fully disabled under `prefers-reduced-motion`. The fixed ambient background changes with the chapter you are reading and with the pointer, and each card, panel and list has its own hover motion.

Each fact appears once: the hero carries the current release, Work carries the downloadable builds and case study, Community carries the channel detail, Luau stays private, About carries identity, and Contact is the single hub for every channel.

## Stack

- **React 19** + **TypeScript**, bundled with **Vite 8** (`base: './'`, so the build works from any host or subfolder)
- **Motion** (`motion/react`) for masked line reveals, springs, scroll parallax, pointer tilt, `layoutId` nav marker and count-ups
- **lucide-react** icons (GitHub mark lives in `src/components/ui/GithubIcon.tsx`)
- **Fontsource** self-hosted fonts: Geist, Geist Mono, Instrument Serif
- Hand-written CSS with **OKLCH** primitives → semantic tokens in `src/styles/tokens.css`. Every chromatic colour shares hue **282** (periwinkle); neutrals are the same hue at near-zero chroma.

## Run it

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run optimize:images
```

## Live deployment

- **Custom domain:** `guest.devs.surf` (registered at Devs.Surf, attached to GitHub Pages). It is currently served over **HTTP** at http://guest.devs.surf/.
- **HTTPS:** blocked. GitHub Pages `https_certificate.state` is `bad_authz` and **Enforce HTTPS** is unavailable, so https://guest.devs.surf/ presents GitHub's `*.github.io` certificate. `devs.surf` is not on the [Public Suffix List](https://publicsuffix.org/), so all `*.devs.surf` subdomains share Let's Encrypt's 50-new-certificates-per-7-days limit; the same GitHub Pages failure was reported for another `*.devs.surf` site in December 2026. Removing and re-adding the custom domain, lowering the DNS TTL to 60 s, and waiting out DNS caches did not clear it.
- **Repository:** https://github.com/A1ternative-hub/guest-portfolio — **GitHub Pages project URL:** https://a1ternative-hub.github.io/guest-portfolio/ (redirects to the custom domain).
- **DNS:** one `CNAME` record at Devs.Surf: `@` → `a1ternative-hub.github.io` (TTL 60). The old parked `CNAME @ → devs.surf` was removed.
- **HTML metadata:** canonical, `og:url`, `og:image` and `twitter:image` point at `https://guest.devs.surf/`.
- **is-a.dev:** earlier fallback, not used. [PR #67104](https://github.com/is-a-dev/register/pull/67104) was auto-denied by their AI-generated PR filter and human-submitted [PR #67109](https://github.com/is-a-dev/register/pull/67109) was closed on 22 Dec 2026; see [`domain-submission/`](./domain-submission/README.md).

Possible HTTPS fixes are hosting the same `dist/` on a provider that issues its own edge certificate outside the shared `devs.surf` Let's Encrypt bucket (for example Cloudflare Pages), or using a domain that has its own Let's Encrypt quota (such as a registered domain or a PSL-listed free subdomain provider). GitHub Pages also says certificate provisioning will retry automatically, but that has not succeeded.

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs, builds and deploys `dist/` to GitHub Pages. The build uses `base: './'`, so the same output works at a root domain as well as under a sub-path.

Deploy by uploading the contents of `dist/` to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel, nginx…). There is no router or backend — every link is either a hash anchor or an external URL — so no rewrite rules are needed.

For a temporary public link without an account, `vite preview` accepts proxy hosts ending in `.trycloudflare.com` and `.tunnelmole.net` (see `preview.allowedHosts` in `vite.config.ts`), for example `cloudflared tunnel --url http://127.0.0.1:4173` or `npx tunnelmole 4173`. A tunnel only lives as long as its process; use a static host for a permanent URL.

## What's on the page

| Section | What it does |
| --- | --- |
| **Hero** | Guest-first intro: “Guest.” + “I build interfaces that feel alive.”, CTAs (“Explore my work”, “More about me”) and snapshot stats. On the right: a glass **Now card** for the current ColorCC release (version, one-line headline, release date / APK size / downloads, “Read case study” and “Get v1.4”) beside an auto-cycling mini ColorCC phone and its three-tab preview switcher. The card tilts toward the pointer with a local spotlight and a sheen sweep; the phone has a pointer-following glare. |
| **Marquee** | Kinetic strip of topics: LSPosed modules, Luau since 2024, ColorCC, motion design, Colored Modules, 60 fps or nothing. Hovering a topic spins its star. |
| **What I do** | Three compact focus cards — Android systems, Luau / Roblox, motion & interaction — each linking to its chapter (`#work`, `#luau`, `#about`), with pointer-tracked glow, rotating dashed ring and icon/arrow micro-motion. |
| **01 · Selected work** | ColorCC case card: real metrics, three fanned ColorCC screenshots, primary “Read the case study” button, latest release download (`v1.4`) and GitHub link. Each phone opens the case-study modal at the matching gallery tab. The card tilts toward the pointer, its screenshot phones lift and its stat cells respond to hover. |
| **02 · Community** | Colored Modules Telegram promo (`@coloredmodules`): channel stats, join/preview buttons and an *explicitly illustrative* feed preview of channel topics. The feed card tilts slightly with the pointer and posts lift on hover. |
| **03 · Luau** | Honest “private builds” section: Luau exploit scripting since 2024, no public repos yet, with an illustrative code window labelled as not a real script. A highlight drifts down the lines while the editor is in view (hover pauses it), and the editor has a pointer spotlight and terminal caret. |
| **04 · About** | A first-person lede with a short pull quote, a three-row timeline (2024 → today) and a guns.lol-style **live Discord card** (avatar, decoration, display name, username, clan tag, member-since). The card tilts toward the pointer with a spotlight; avatar, verified badge and clan badge animate on hover. |
| **Contact + footer** | Single contact hub: “DM @Guestoss”, “Join Colored Modules”, plus a click-to-copy Discord strip and GitHub link. The panel tilts toward the pointer, its glow and three glass tiles parallax, the copy sits under a spotlight, and the footer’s giant “GUEST” wordmark follows the pointer with a sheen. |

The case-study modal (opened from the work card) contains the full ColorCC story, gallery tabs, feature list, requirements, setup steps, every official release APK with size/date/downloads, source & sharing notes, the disclaimer and a final download CTA. It traps focus, closes on Escape / backdrop / button, locks page scroll and restores focus to whatever opened it. Gallery tabs support arrow keys, Home and End.

The minimal top navigation lists four chapters (Work, Modules, Luau, About) with a shared `layoutId` active marker; a chapter rail on the right appears on wide screens. On narrow screens the links collapse into a burger button that opens a full-screen menu.

## Ambient background & interaction

`src/components/Ambient.tsx` renders one fixed, `pointer-events: none` atmosphere behind the page:

- **Scene-aware.** A scroll spy picks whichever of `.focus`, `#work`, `#modules`, `#luau`, `#about`, `#contact` has crossed the middle of the viewport and writes `data-scene` (`hero | focus | work | modules | luau | about | contact`) on `.ambient`. CSS in `base.css` repositions and recolours the four orbs per scene and reveals that chapter’s motif: stars for hero/contact, three light beams for focus, glass panes for work, broadcast rings for modules, scan lines for Luau, an orbit for about and slow rays for contact.
- **Pointer-aware.** On fine pointers (and outside reduced motion) a single rAF loop with frame-rate-independent easing publishes `--mx` / `--my` (-1…1), `--px` / `--py` (viewport percentage) and `--gx` / `--gy` (pixels). The orbs parallax, the grid has a cursor flashlight, and a spotlight and loom layer drift with the pointer. When the loop settles it stops until the next pointer move.
- **Element-level motion.** Cards, panels and lists set their own local CSS variables from mouse-only `pointermove` handlers (`--mx/--my` for a radial spotlight, `--nx/--ny` for a small perspective tilt). They are skipped for touch input, on `prefers-reduced-motion`, and reset on `pointerleave`. Under `prefers-reduced-motion` the ambient pointer loop never starts and scene motifs remain static; under `@media (hover: none)` hover lifts and tilts are switched off.

## Editing content

Everything content-related lives in **`src/data/portfolio.ts`**:

- `SNAPSHOT_DATE` — the date shown next to every statistic
- `sections`, `sectionIds` — chapter ids, numbers, labels and nav labels
- `profile` — name, role, handles, URLs, avatar fallback, `discordAvatar`, `discordDecoration`, typewriter phrases, copyright
- `discordAccount` — live Discord identity used by the About Discord card: `id` (`938854770670706718`), `username` (`gtsw1`), `displayName` (`Guest`), `memberSince`, `clanTag`, `clanGuildId`, `clanBadge`, `decorationAsset`, plus immutable snapshot fields (`avatarHash`, `bannerColor`, `accentColor`, `clanBadgeUrl`, `decorationUrl`, `createdAt`) used as the fallback
- `focusAreas`, `marqueeItems` — focus cards (each with its `href` chapter link) and marquee topics
- `github`, `telegram`, `luau` — links, counts, channel stats and copy (channel description lives once at `telegram` level; feed topics are illustrative only)
- `gallery` — the three ColorCC screenshots, titles, descriptions and labels used by the hero, work card and modal
- `releases` — newest first. `latestRelease` is `releases[0]` and `totalDownloads` is the sum of `release.downloads`; to add a build, prepend a new entry with `latest: true` and remove `latest` from the previous one. Each entry carries `tag`, `version`, `dateLabel`, `dateISO`, `sizeLabel`, `downloads`, `downloadUrl`, `sha256`, `headline`, `summary` and `highlights`
- `glassFeatures`, `requirements`, `installSteps`, `goodToKnow` — modal features, setup and fine print

When releases or stats change, update the `releases` array and `SNAPSHOT_DATE` (and `github.stars` / `github.forks` / `telegram.subscribers`) so every number stays truthful. `gallery[].src`, `profile.avatar` and the Discord snapshot images reference files under `public/assets/…`.

### Images

`public/assets` ships only optimised WebP files plus `og-image.jpg`:

```
public/assets/colorcc/banner.webp       1920w hero/modal banner
public/assets/colorcc/logo.webp         app icon
public/assets/colorcc/panel.webp        738w screenshot
public/assets/colorcc/player.webp       738w screenshot
public/assets/colorcc/editor.webp       738w screenshot
public/assets/profile/guest-avatar.webp
public/assets/profile/colored-modules.webp
public/assets/profile/discord-avatar.webp     live avatar snapshot (fallback + OG)
public/assets/profile/discord-decoration.webp avatar decoration snapshot (optimised from Discord)
public/assets/og-image.jpg              1200×630 social card
```

Discord serves its avatar decoration as a ~1.9 MB PNG for any requested size, so `DiscordCard` uses the bundled WebP when the live decoration asset id matches the snapshot, and only falls back to the CDN URL if the decoration changes.

To regenerate the ColorCC images from the original PNG/JPEG exports (from the ColorCC repo and GitHub profile README), copy them back into `public/assets/colorcc/` as `banner.png`, `logo.png`, `panel.png`, `player.png`, `editor.png` and into `public/assets/profile/` as `guest-avatar.jpeg`, `colored-modules.jpg`, then run:

```bash
npm run optimize:images
```

Delete the original raster files from `public/` afterwards so they are not shipped.

## Live Discord profile

The Discord card in **04 · About** is pulled live from Discord user ID **938854770670706718** (`gtsw1`):

- `useDiscordProfile()` in `src/components/DiscordCard.tsx` fetches `https://japi.rest/discord/v1/user/938854770670706718` on mount and refreshes every 60 seconds (9 s timeout). It reads the live avatar hash, global display name, avatar decoration asset, clan tag/badge, accent colour and `createdAt` (shown as “Discord member since Feb 2022”).
- Set `VITE_DISCORD_USER_ID` in `.env.local` to override the ID without editing code.
- If the API is unreachable, the card falls back silently to the bundled snapshot (avatar, decoration, clan tag, member since) and keeps the same layout — the hint under the card only claims “live” while the request is succeeding.
- **Online presence** (online/idle/dnd dot, custom status, Spotify or activity line) is optional: `useLanyard()` calls `https://api.lanyard.rest/v1/users/938854770670706718` only if you want real presence. Lanyard only returns data for users who have joined the Lanyard Discord server, so with the current account it returns 404 and the card shows “Profile synced” instead of a status. Presence is never fabricated.
- `japi.rest` is a third-party API; if it changes or rate-limits, the snapshot keeps the card working. Update the snapshot fields in `discordAccount` when you want the fallback to match a new profile.

## Honesty notes baked into the content

- **ColorCC** is the only public project. It is free to download and use; the repository holds the APK + docs, not source. Downloads, stars, forks and per-release counts are a snapshot dated **22 Dec 2026** and are labelled as such.
- **Telegram / Colored Modules** is the LSPosed-module channel. It is not a Luau or Roblox channel; the UI says so in the Luau section and the channel card.
- **Luau** has no public repos or downloads yet. The code window in section 03 is explicitly illustrative and the section says so in the status pill, the single code comment, the “Illustrative” chip and an accessible label.
- The Colored Modules feed cards are an illustrative preview of channel topics, labelled “Illustrative preview of channel topics” — they are not embedded live posts.
- No testimonials, invented projects, fake download numbers or fake online presence are shown.

## Accessibility & motion

- **Native cursor**: no custom cursor component and no `cursor: none` rules; buttons and links use the OS pointer.
- **Reduced motion**: the global `prefers-reduced-motion` rule collapses animations and transitions, and `useReducedMotion()` disables reveals, masked line splits, hero auto-cycle, typewriter, Luau line cycling, ambient pointer tracking, tilt and parallax in components. `SplitLines` attaches its in-view observer to the unclipped wrapper so headings still appear when the line masks are transformed.
- **Fine pointers only**: pointer tilt/glow, the ambient pointer loop and hover lifts are skipped on coarse pointers (`@media (hover: none)` and `pointerType === 'mouse'` / `pointer: fine` checks). Scene changes still happen on touch as you scroll.
- Hero mini phone, gallery tabs, modal, mobile menu and copy buttons are keyboard operable; the modal and mobile menu trap/restore focus where appropriate.
- Text and UI colours are OKLCH semantic tokens; body text stays ≥ 4.5:1 on Ink surfaces, boundaries ≥ 3:1.

## Project structure

```
portfolio/
├─ index.html
├─ public/
│  ├─ favicon.svg
│  └─ assets/…                 optimised WebP images + og-image.jpg
├─ scripts/optimize-images.mjs sharp pipeline for WebP + OG card
└─ src/
   ├─ main.tsx                 fonts + style imports, mount App
   ├─ App.tsx                  scroll spy, progress bar, layout + modal
   ├─ data/portfolio.ts        all copy, links, releases, Discord snapshot
   ├─ hooks/
   │  ├─ useScrollSpy.ts
   │  └─ useTypewriter.ts
   ├─ lib/useCopy.ts
   ├─ components/
   │  ├─ ui/                   Reveal, SplitLines, SectionIntro, Magnetic, CountUp, GithubIcon
   │  ├─ Ambient, Nav, SectionRail
   │  ├─ Hero, Marquee, Focus, Work, CaseStudyModal
   │  ├─ Modules, Luau, DiscordCard, About, Contact
   └─ styles/
      ├─ tokens.css            Ink / Paper / Volt OKLCH tokens (single hue 282)
      ├─ base.css              reset, scene-aware ambient, minimal nav, mobile menu, buttons, section heads, rail, reduced motion
      ├─ hero.css              hero, Now card, mini phone, marquee
      ├─ focus.css             “What I do” lanes
      ├─ sections.css          imports focus / work / modules / luau / about / contact
      ├─ work.css, modules.css, luau.css, about.css, contact.css
      ├─ modal.css             ColorCC case-study modal
      └─ responsive.css        breakpoints + motion/pointer fallbacks
```

## Credits

Design and development by Guest. ColorCC, its banner and screenshots belong to Guest. Fonts are SIL OFL (Geist, Instrument Serif). Icons by lucide. Samsung, Galaxy, One UI, ColorOS and OPPO are trademarks of their respective owners; ColorCC is an independent project and is not affiliated with or endorsed by them.
