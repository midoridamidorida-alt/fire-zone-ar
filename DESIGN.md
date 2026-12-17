# Fire Zone — Design System (DESIGN.md)

> Source of truth for any new page, menu, card, or UI in Fire Zone (فاير زون).
> Extracted from the live build (`index.html`, 2026-12-17; UI redesign
> direction A «بطل في النص» shipped 2026-12-17) and the SEO pages
> (`about.html` et al.). Values below are copied from the code — when this file
> and the code disagree, fix this file. Follow it instead of inventing a style.

## 1. Identity in one line

Dark arena, fire-orange brand, gold reserved for stars/rewards, heavy Arabic-first
type, chunky rounded cards with soft glows, strong-but-short motion. Mobile
landscape (≈800×360) is the base size; everything scales fluidly from there.
The home screen is direction A «بطل في النص»: the hero character (equipped skin
+ gun skin) large center stage on a fiery platform, glowing logo above, giant
«العب الآن» below, systems as two side rails, modes as a bottom strip — the
pattern of world-class mobile games, in our identity. The same chunky style
propagates to every menu so the game reads as one professional product.

## 2. Color

### 2.1 Core tokens (dark theme — the live default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#14161a` | Page/app background |
| body backdrop | `radial-gradient(120% 90% at 50% 0%, #171a21, #07080b 72%)` | Behind menus |
| `--panel` | `#1e2127` | Cards, panels, menu buttons |
| panel-2 (SEO pages) | `#23262f` / `#23262e` | Raised surface |
| deep surface | `#101216` | Inset wells, bars track |
| `--ink` | `#f3efe7` | Primary text (warm off-white) |
| bright text | `#f6f1e7` | Text on dark overlays/cards |
| `--muted` | `#a79f92` | Secondary text |
| soft muted | `#cfc8ba` | Body copy on overlays, SEO pages |
| faint muted | `#b9b1a2` | Captions, hints |
| `--line` | `#33373f` | Borders on panels |
| hairline on dark | `rgba(255,255,255,.13–.16)` | Card/top-bar borders |
| `--accent` (brand) | `#e2481d` | Primary buttons, theme-color, brand |
| `--accent-dark` | `#b93410` | Primary hover/pressed |
| accent bright | `#ff6b35` | Menu accent (home), glows |
| accent hot | `#ff6b1a` | Fire rarity, flame glow |
| accent soft | `#ff7a3d` / `#ffb27a` | SEO-page accents, highlights |
| `--gold` | `#f5a623` | Stars & rewards ONLY |
| reward yellow | `#ffd23e` | Coins, legendary, big numbers |
| `--good` | `#2e9e5b` | Success, HP fill start |
| good bright | `#7be3a8` | HP fill end, success text |
| `--bad` | `#d92c2c` | Danger, low HP start |
| bad bright | `#ff8a8a` / `#f87171` | Danger text |
| `--arena-bg` | `#20242b` | Classic arena floor |
| `--arena-grid` | `rgba(255,255,255,.055)` | Arena grid lines |
| Player 2 | `#2563eb` (border `#bfdbfe`) | Everything P2: D-pad, buttons, card top border |
| Player 1 | `#1f7a5a` | P1 card top border / mode-on state |

Light tokens exist in code (`--bg:#f2ede4; --panel:#fffdf8; --ink:#1d1a16;
--muted:#6f675c; --line:#ddd3c2`) but the dark set overrides them and is what
ships. Design dark-first; do not build light screens.

### 2.2 Per-menu accents

Each menu keeps the dark base and swaps ONE accent (`--m-accent`) + glow
(`--m-glow`, same hue at ~.30–.44 alpha) + a subtle background motif. Reuse
this pattern for any new menu; pick an unused hue.

| Menu | Accent | | Menu | Accent |
|---|---|---|---|---|
| home / overlay | `#ff6b35` | | daily | `#f472b6` |
| levels | `#34d399` | | missions | `#f87171` |
| duo | `#60a5fa` | | heroes | `#fb7185` |
| rooms | `#818cf8` | | season | `#a78bfa` |
| how-to | `#38bdf8` | | skill tree | `#4ade80` |
| settings | `#94a3b8` | | progress / result | `#ffd23e` |
| records | `#f5a623` | | auth | `#22d3ee` |
| leaderboard | `#c084fc` | | social | `#2dd4bf` |
| achievements | `#fbbf24` | | | |

### 2.3 Rarity (skins, guns, draft cards, weapon tiers)

| Tier | Arabic | Color | Glow |
|---|---|---|---|
| common | عادي | `#9ca3af` (skins) / `#e5e7eb` (draft & weapons) | none |
| rare | نادر | `#38bdf8` | 12 |
| epic | ملحمي | `#c084fc` | 18 |
| legend | أسطوري | `#ffd23e` | 24 |
| fire | ناري 🔥 | `#ff6b1a` | 34 |

Rarity is shown as a pill: `border:2px solid currentColor; background:rgba(0,0,0,.45);
border-radius:999px; font-weight:900`. Higher tier = stronger glow, never a
different layout.

### 2.4 Maps / arenas

| Map | Floor | Grid | Obstacles |
|---|---|---|---|
| الكلاسيكية classic | `#20242b` | `rgba(255,255,255,.055)` | `#2b2f38` |
| الصحراء desert | `#453d2c` | `rgba(255,238,200,.07)` | `#6b5d43` / `#55663f` |
| المدينة ليلاً city | `#151b2e` | `rgba(140,170,255,.06)` | `#232c47` / `#2c3a5e` |
| الغابة forest | `#1e3324` | `rgba(190,255,200,.05)` | `#3a5a40` / `#2d6a4f` |
| الثلج snow | `#2b3648` | `rgba(255,255,255,.06)` | `#8ea2b8` / `#3f7a5c` |
| مدينة النيون neon | `#1a0b2e` | `rgba(232,121,249,.09)` | `#7c3aed` / `#e879f9` |

Arena frame: rounded glowing energy barrier in the map/brand gradient with tech
corner brackets; pulses red on low HP/boss, gold surge on wave clear. Gameplay
bounds never change with the frame.

### 2.5 HUD semantics

- HP bar: track `rgba(10,12,16,.75)`, fill `linear-gradient(90deg,#2e9e5b,#7be3a8)`;
  low HP swaps to `linear-gradient(90deg,#d92c2c,#ff8a5c)`.
- Combo hot state: text `#ffb25c`, border `rgba(255,138,92,.8)`.
- Currency chip: `background:rgba(0,0,0,.55); border:2px solid rgba(255,210,62,.5);
  color:#ffd23e; border-radius:999px; font-weight:900`, tabular numbers.
- Claimable/reward dot: red dot on the entry point; never a badge count wall.

## 3. Typography

- Stack (Arabic + EN, no webfont): `system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif`
- Weights: **900** for headings/buttons/numbers (the house weight), 800 for
  secondary buttons/labels, 700 for body emphasis. Nothing lighter than 700 in UI.
- Fluid scale (vmin-driven so it tracks the short landscape edge):

```css
--fs-xs:    clamp(.68rem, .66rem + .35vmin, .78rem);
--fs-sm:    clamp(.78rem, .75rem + .5vmin,  .9rem);
--fs-md:    clamp(.9rem,  .86rem + .7vmin,  1.02rem);
--fs-lg:    clamp(1.02rem,.96rem + 1vmin,   1.22rem);
--fs-xl:    clamp(1.25rem,1.08rem + 1.9vmin,1.72rem);
--fs-title: clamp(1.65rem,1.25rem + 4.6vmin,3.1rem);
--hud-fs:   calc(clamp(11px, 3.05vmin, 13.5px) * var(--ts,1)); /* × text-size setting */
--pill-fs:  calc(clamp(11.5px,3.2vmin,14px) * var(--ts,1));
```

- Overlay H1/H2: `clamp(1.7rem,6vw,2.6rem)`, weight 900.
- Line-height: 1.2–1.35 headings/labels, 1.6–1.9 Arabic body copy (tashkeel and
  tall glyphs need the air; never below 1.5 for paragraphs).
- Numbers that count/animate: `font-variant-numeric: tabular-nums`.
- Respect the in-game text-size setting (85–130%) via `--ts` on HUD/pills.

## 4. Shape, spacing, elevation

```css
--tap:   clamp(42px, 11.5vmin, 54px);  /* minimum touch target */
--gap:   clamp(7px, 1.8vmin, 14px);
--rad:   clamp(13px, 2.6vmin, 20px);   /* card radius */
--btn-h: clamp(46px, 12.5vmin, 58px);
--icon:  clamp(38px, 9.5vmin, 54px);
--shadow: 0 10px 30px rgba(0,0,0,.45);
```

- Radius language: pills/chips `999px`; cards/menus `16px` (or `--rad`);
  buttons `14px`; hero Play `18px`; arena `20px`; small wells `10–12px`.
- Borders: `2px` on interactive cards/chips, `1px` hairlines on panels/top bar.
- Shadows are soft and dark; colored glow only from brand/menu accent/rarity:
  primary button `0 8px 20px rgba(226,72,29,.4)`, hover `0 10px 26px rgba(226,72,29,.55)`.
- Safe areas always: `env(safe-area-inset-*)` on top bar, HUD stack, full-screen
  panels (e.g. `top:calc(6px + env(safe-area-inset-top))`).

## 5. Components

### Buttons
- **Primary** `.btn`: brand bg `#e2481d`, white 900 text, radius 14px,
  padding `10px 34px`, min-height 56px in menus, glow shadow above;
  hover `--accent-dark`, active `scale(.96)`, disabled `opacity:.45`.
- **Play (hero)**: `width:min(340px,88vw)`, min-height 68px, 1.55rem, radius 18px,
  `playPulse 1.6s ease-in-out infinite`. Play is always first and largest.
- **Ghost** `.btn-ghost`: panel bg, 1px `--line`, ink text, weight 800,
  radius 14px, padding `8px 22px`; hover border → accent; active `scale(.97)`.
- **Ghost on dark** `.btn-ghost-dark`: `rgba(255,255,255,.08)` bg,
  `rgba(255,255,255,.4)` border, white 900; hover bg `.16` alpha.
- **Danger**: bad-red fill or red border on panel; confirm destructive actions.
- Mode picker: 2px `rgba(255,255,255,.35)` border, `.08` white bg, radius 12px;
  selected inverts to white bg / `#14161a` text.

### Menu buttons / mode cards
`display:flex; gap:12px; background:#1e2127; border:2px solid rgba(255,255,255,.16);
border-radius:16px; padding:13px 15px; min-height:76px; color:#f6f1e7;
text-align:start` — icon tile `--icon` size, title 900, one-line muted subtitle.
Hover border `rgba(255,92,26,.7)`, active `scale(.97)`. Locked systems show the
unlock level in the subtitle, never a dead grey wall.

### Top bar
Sticky, `background:rgba(14,15,19,.82)`, 1px `rgba(255,255,255,.16)`, radius
16–18px, padding `6px 9px`, shadow `0 12px 32px rgba(0,0,0,.45)`. Contains
profile chip (skin avatar canvas `clamp(38px,9vmin,52px)`, radius 13px, gold
2px border `rgba(255,210,62,.55)`, radial fire backdrop; name `--fs-md` 900,
rank `--fs-xs` muted), currency chips, settings. Name truncates, never wraps
the bar taller (EN name capped `max-width:28vw`).

### Home (direction A «بطل في النص»)
- Full-viewport, **no scroll at 800×360 landscape** (verified scrollH == clientH).
  Grid: rail `clamp(72px,13.5vmin,104px)` · center · rail, max-width 1180px.
- Center column: pill top bar (profile chip with round avatar, coins/stars,
  language, fullscreen, settings) → gradient fire logo «فاير زون» + letterspaced
  `FIRE ZONE` (hidden in EN, where the title itself is English) → hero zone
  (flex-1) → giant Play → modes strip.
- Hero zone: `#homeStage` canvas behind everything — sunburst rays, halo,
  fiery platform ellipse, ~26 embers, and `drawPlayer` (the skin-preview
  renderer) wearing the equipped skin + gun skin, idle bob + aim sway,
  `noHat` (the hat emoji already lives in titles; drawn huge it covers the
  logo). Tapping the hero opens Skins (lock toast if still locked).
  Best-score / next-goal pills sit at the hero zone's top corners; pre-run
  chips at its bottom corners: hero+arena summary opening a popover panel
  (change hero + map picker, unchanged IDs) and a gun chip showing the
  equipped gun skin, opening the Skins weapon tab.
- Play `#startBtn`: `min(460px,100%)`, min-height `clamp(54px,14.5vmin,84px)`,
  orange gradient, 3px light border, hard bottom edge + glow, grid
  `▶ | title / mode chip` (اللانهائي ∞; new players get «العب المستوى الأول»).
- Modes strip (4 chunky buttons): المستويات / ثنائي / غرف أونلاين (direct to
  rooms lobby, same level-5 lock) / أوضاع تانية opening a sheet with the
  extra-modes grid + draft note + about/privacy links.
- Side rails: 7 systems each, icon + colored label (per-system accent),
  flex-1 so each is ≥42px tall at 360px height; subtitles stay in DOM
  (lock text / i18n) but hidden; locked = dimmed + 🔒 corner; red dot only
  for claimable value (daily/missions), top-inline-end corner.
- Event/challenge banners render in-flow under the logo and shrink the hero
  zone; the daily-claim toast sits under the top bar, never over Play/strip.
- Portrait (after the rotate gate escape): rails narrow to 62px, modes strip
  2×2, profile text + fullscreen button hidden (both reachable elsewhere),
  no horizontal overflow. Desktop scales up via vmin clamps.

### Chunky system (all menus)
Cards/buttons share: `linear-gradient(180deg,rgba(255,255,255,.075),…rgba(0,0,0,.28))`,
2px `rgba(255,255,255,.16)` border, radius 18px, hard bottom edge
`0 4px 0 rgba(0,0,0,.45)` + soft shadow; hover border = menu accent;
active `translateY(2px)`. Primary `.btn` gets the Play gradient + light border.
Menu overlays add a faint sunburst (`repeating-conic-gradient`, .045 alpha)
over the per-menu glow. Sub-screens: back button is a sticky pill at
top-inline-start (order -1 in a flex column panel), title pill centered —
the header pattern on every screen. Pause/draft panels and result stat
cards use the same chunky treatment; results scroll instead of clipping
at small landscape heights.

### Overlays / panels / modals
Full-screen overlay: `background:rgba(14,15,18,.84)`, text `#f6f1e7`, centered
column, gap 12px, padding 20px. Sub-panels animate `panelIn .42s
cubic-bezier(.2,1.25,.35,1)`; overlay fade `ovIn .22–.3s ease`, exit `ovOut .17s`.
One clear primary action per overlay; close/back is a `--tap`-sized ghost.

### Toasts & announcements
Short Arabic line, pill on near-black, queued — unlocks batch (2 shown + summary),
never a 29-second queue over gameplay, never covering the HUD center stack.
Announcer captions mirror the synthesized stingers.

### HUD (in-game)
Center stack under safe-area: HP bar (`width:min(340px,52vw)`, height 12px,
radius 999px), XP bar 7px below it, boss bar `min(460px,72vw)`. Corner pills
(objective, combo, weapon chip) on `rgba(16,17,20,.82)` with
`rgba(255,255,255,.35)` border, radius 999px, weight 900. Touch controls only
on touch devices; desktop stays clean. Duo: P1 left half, P2 right half (blue),
arena stays full-size.

### Skin preview (direction-a2)
Character large center wearing the skin + holding the weapon on a fiery
platform (sunburst backdrop, `noHat` on stage), name `--fs-xl`+, rarity pill,
scrollable card row below (chunky 86–122px cards, rarity border, highlighted
card lifts with rarity glow), الشخصية/السلاح pill tabs (selected = cream
fill, dark text), giant gradient equip button (grey ✓ مُختار when equipped),
wallet pills top corner, back pill top-inline-start. Locked skins
previewable with unlock condition shown. Honest count: 17 skins.

## 6. Motion

- Micro: transform `.08s ease`, color/border/shadow `.12–.15s ease`.
- Entrances: `menuIn .35s ease`, `cardIn .5s cubic-bezier(.2,1.4,.4,1)`,
  `riseIn .5s cubic-bezier(.2,1.3,.35,1)`, `skinIn .45s ease` (stagger .08/.14s),
  `skinPop .38s cubic-bezier(.2,1.6,.4,1)` — overshoot easing is the house feel.
- Loops: `playPulse 1.6s`, `skinFlame 2.2s linear`, `lowhpPulse`, `rotatePhone 1.7s alternate`.
- Home hero: canvas bob/aim sway/ember rise/slow ray rotation, rAF only while
  home is visible (stops in-game and on other menus), DPR capped 1.5, no
  shadowBlur. Reduced motion (media query or in-game setting ≥50) = one
  static frame, redrawn on show/resize.
- Feedback: `shake .3s`, `hurtFlash .3s`, `countPop .55s` on currency counters.
- **Reduced motion is mandatory**: under `prefers-reduced-motion: reduce`,
  kill pulses/shake/celebration/menu entrances (already wired for Play, arena,
  boot, menus). New animations must join that block. Also honor the in-game
  reduce shake/flash/motion settings.

## 7. Layout rules

- **Mobile landscape is the base** (~800×360). Design there first, then scale up;
  portrait gets a «لف الموبايل» rotate prompt with a portrait escape, never a
  broken layout. Fullscreen on Play (bars hidden, landscape lock), ⛶ to re-enter.
- Game page = the game only, `100dvh`, no scroll, nothing below it. Info lives
  in in-game menus; SEO copy lives in `<head>` and the separate Arabic pages.
- RTL Arabic default (`lang="ar" dir="rtl"`), EN toggle flips to LTR instantly.
  Use logical properties (`margin-inline-start`, `text-align:start`) so both work.
  Check EN for overflow (long words like "Leaderboard" stay one line).
- Touch targets ≥ `--tap` (42px floor). Primary actions ≥ 56px tall.
- Viewport: `width=device-width, initial-scale=1, maximum-scale=1,
  user-scalable=no, viewport-fit=cover`. `overscroll-behavior:none`,
  tap-highlight transparent, no text callout in game.
- PWA: `theme_color #e2481d`, `background_color #14161a`, landscape,
  `display_override: ["fullscreen","standalone"]`.

## 8. Voice & copy

- Arabic-first, Egyptian-friendly, short labels («العب», «العب مع صحابك»),
  one-line subtitles that say what you get. EN mirrors meaning, not word order.
- Honest numbers everywhere: **9 base weapons + 5 evolutions, 17 skins,
  100 levels / 300 stars, rooms 2–4 players**. No fabricated ratings, reviews,
  player counts, or countdowns.
- Emoji as icon accents in labels is house style (🔥 ⚡ 👥); bots are labeled
  «🤖 بوت» — never pass bots off as people.
- Errors say what happened in plain Arabic with a next step; never blame the
  player's internet unless truly offline.

## 9. Hard rules (owner-set, non-negotiable)

1. **Manual aiming only — zero auto-aim/auto-fire anywhere** (solo, duo P2,
   online, magnetism, assist settings). Firing without aim input shoots in
   facing/movement direction.
2. **No background music. SFX only** (layered, pitch-randomized, buses/sliders).
3. **The link opens only the game** — no content below it, ever.
4. **Features integrate into gameplay and look**, never a bolted-on corner menu.
5. **Mobile landscape base**; sizes adapt to all devices from there.
6. Owned skins/progress are never taken away; unlock conditions are shown.
7. One stable link; updates auto-publish to it.

## 10. Do / Don't

- ✅ New menu → dark panel, one `--m-accent` + motif, menu-btn cards, `panelIn`.
- ✅ Reward moment → gold `#ffd23e`, countPop, short toast, SFX sting.
- ✅ Locked feature → show condition + progress, keep it previewable.
- ❌ New bright background, light theme screen, or a second brand color.
- ❌ Gold for decoration (stars/rewards only); red for anything but danger/P2-blue confusion.
- ❌ Tiny tap targets, hover-only actions, or text below `--fs-xs`.
- ❌ Long paragraphs in menus; walls of badges; fake urgency.
- ❌ Animation without a reduced-motion off switch.

## 11. Known inconsistencies (cleanup candidates, not yet fixed)

- Orange family has many near-duplicates in code (`#e2481d`, `#ff6b35`,
  `#ff6b1a`, `#ff7a3d`, `#ff8a3d`, `#f97316`, `#ff7a2f`…) — consolidate to
  accent / accent-dark / accent-bright / accent-soft when touching those areas.
- Common-rarity grey differs: skins `#9ca3af` vs draft/weapons `#e5e7eb`.
- Panel shades drift (`#1e2127`, `#1d1f26`, `#23262e`, `#23262f`) between game
  and SEO pages; muted text likewise (`#a79f92` vs `#cfc8ba` vs `#b9b1a2`).
- Radius is mostly 14/16/999 but 10/12/13/15/18px appear ad hoc; prefer `--rad`.
- Legacy light-theme `:root` tokens remain under the dark override.

## 12. Chapters/worlds, environment, touch arc, calmer draft (2026-12-17)

### Chapters
- 50 levels = **5 chapters × 10**: 1 «صحراء البداية» (desert), 2 «غابة الظلال»
  (forest), 3 «مدينة الليل» (city), 4 «قمم الثلج» (snow), 5 «قلب الجحيم»
  (hell — chapter-only theme, excluded from the 9-map picker; Dark Emperor L50).
- Chapter select = world cards (theme gradient, icon, ★ x/30, boss preview
  name, 🔒 + unlock condition). Inside a chapter: winding snake path (SVG
  dashed line), numbered circular nodes, stars under the number, current node
  pulsing gold, boss nodes (5 & 10) bigger with 💀 (👑 on L50), locked dimmed.
- **Access is derived from existing progress** (`unlockedLevel`/`levelStars`):
  next chapter opens when the previous chapter's level 10 is completed;
  grandfathered progress counts identically — nothing earned is ever re-locked.

### «رحلة فاير زون» journey upgrade — phases 1+2 (2026-12-17, owner-approved)
- **Worlds = one connected journey**: night-sky scene with planet arc and a
  dotted route through 5 themed islands (★ x/30 or 🔒 + unlock condition,
  🎁 dot when a chest is ready), hero in equipped skin/weapon standing on the
  current island, giant «كمّل الرحلة ▶» continue button to the current level.
- **Illustrated chapter maps**: original pre-rendered canvas scenery per
  theme (desert dunes/ruins/oasis, forest pines/river/fireflies, neon
  rooftops skyline, snow peaks/aurora, hell volcano) where the path is part
  of the scenery (lava river in hell, sandy track, dirt trail, neon rooftop
  route, icy track) + DOM nodes. Boss gate arch over node 10 (👑 on L50),
  💀 boss node 5, hero on the current node with pulsing «إنت هنا ▶ العب»
  badge (tap node or badge plays). Ambient particles per theme
  (sand/leaves/neon/snow/embers), hidden under reduced-motion
  (`prefers-reduced-motion` and the in-game a11y toggle). Static layer is
  painted once per render — zero per-frame cost.
- **Chapter chest**: 24★ in a chapter opens a one-time chest of reward
  points (coins — the game has no gems currency): ch1 +300, ch2 +400,
  ch3 +500, ch4 +650, ch5 +800. Clear locked/ready/claimed bar under the
  map; claim is persisted in the additive save field `chapterChest`
  (union-merged in cloud sync; a claim made on both devices is un-paid once
  in `mergeProgress`, never double-paid, never lost).
- **Chapter intro card** on first entry to a chapter (scene, tagline, boss,
  chest) and on unlock; veterans grandfathered into a played chapter are
  marked seen silently (`chapterSeen`, additive + union-merged) and never
  interrupted. **Chapter-complete celebration** on first clearing a
  chapter's level 10 replaces the result card: stars, chest presentation
  (claimable there), «اتفتح فصل جديد» card with direct entry; L50 shows the
  Dark Emperor variant. Phase 3 (treasure/challenge nodes) NOT built —
  awaits owner balance decision.
- Level start sets the arena theme to the chapter theme; endless/duo/rooms
  keep the saved map-picker choice (restored on non-level start).

### Environment (direction A «عمق وإضاءة»)
- ONE pre-rendered static floor layer per map/size/quality (`drawFloorDecals`):
  textured alternating tiles, per-theme motifs (dunes, leaf pools, road lines,
  snow drifts, lava cracks), engraved centre emblem, scorch/cracks/runes,
  warm corner light pools, baked vignette. Per frame = one `drawImage`.
- Soft ellipse shadows under player/enemies/boss/pickups/cover/obstacles;
  obstacles get a darker side face (height); warm light pool around the hero
  (and boss) via the cached radial sprite; ambient particles per theme
  (embers desert/hell, leaves jungle, neon dust city, falling snow).
- No per-frame gradients/`shadowBlur` in the hot loop; quality setting and
  auto-quality tier shrink the static layer detail and particle counts;
  reduced-motion scales ambient motion.

### Touch controls (arc layout)
- Big fire button bottom-right (press = glow), arc around it: weapon switch
  (shows current weapon icon), bomb with ×count badge, lightning with circular
  cooldown ring + seconds, dash; team/turret/slow-mo keep their slots.
- Translucent chunky dark circles, orange rims, tiny Arabic labels (EN too).
- Movement joystick floats to where the thumb lands (left half) — now the
  default (one-time settings migration; explicit toggle-off is preserved).
  Aim stick stays manual (dashed gold), left of the arc.
- Customization preserved: control size/opacity settings, drag-to-place edit
  layout (cluster moves as one), presets, left-handed. Duo P2 layout
  functionally unchanged (restyle only). Desktop unchanged.

### Calmer draft
- XP curve raised **8+4/level → 16+10/level** (~50% fewer picks by wave 10,
  ~38% fewer by wave 20 in a typical endless run).
- Picks **queue to a calm moment** — between waves (endless/duo), level
  midpoint lull or pre-boss lull (levels) — never mid-wave; multiple queued
  picks present sequentially. FTUE's scripted first pick stays immediate.
  No draft in online rooms (unchanged). Reroll/skip-for-coins/ban/synergy/
  epic-pity unchanged; cards clearer (bigger icon, rarity-coloured border).

## 13. 100 levels + full-screen menus (2026-12-17)

### Levels 50 → 100 (10 chapters × 10)
- Chapters 1–5 unchanged. New: 6 «أطلال الفراعنة» (ruins), 7 «مدينة النيون»
  (neon), 8 «محطة الفضاء» (station), 9 «سطح القمر» (moon), 10 «عرش النار»
  (throne — new arena map). Dark Emperor at L50 is now the midpoint
  milestone; final boss L100 «إمبراطور الظلام الأبدي» (Eternal Dark Emperor).
  Chapter bosses at every 5: tomb/pharaoh, neon beast/lord, station
  guardian/fleet commander, moon beast/king, throne guardian/emperor.
- Illustrated chapter maps + arena env themes for all 10 chapters (pyramids/
  obelisks, neon skyline, station ring + Earth, moon craters + flag, throne
  silhouette + braziers); ambient particles incl. new `stars` for space/moon.
- Worlds journey is horizontally scrollable (10 islands, auto-scrolls to the
  current chapter). Chapter chest 24★ extends: ch6 +950, ch7 +1100,
  ch8 +1300, ch9 +1500, ch10 +2000 (same claim-once + sync union rules).
- Difficulty: enemy HP factor continues from the L50 value (×5.175) with a
  gentle +1.6%/level slope to L100 — no wall at 51; boss HP multiplier
  4.4 (L55) → 7.5 (L100); kill totals plateau ~112–124. Player power keeps
  growing: max HP 180 at L60 done, 200 at L90; bomb cap 5 at L70.
- Ranks extend without demotion: 210★ «ملك النجوم», 280★ «إمبراطور النار»
  (140★ «أسطوري» unchanged). New achievements: level75, level100, stars300.
  Emperor skin stays at 150★ (already earned by veterans).
- Honest counts updated everywhere: game meta/JSON-LD, home strip, SEO pages
  (about/faq/how-to-play/levels/weapons-skins), sitemap lastmod.

### Full-screen menus
- Owner rule: menus fill the screen like pro games — never a small centered
  panel. `.sub-panel` is full width (cap 1680px ultrawide) and full height;
  panel-in-panel boxes (`.fx-panel`, `.auth-box`, `.room-box`, `.daily-box`)
  are de-boxed; lists/grids auto-fill (`repeat(auto-fill,minmax(...))`):
  missions/achievements/leaderboard 2-col at 800×360, heroes/season/tree
  4-col, settings 2-col, records/how/duo stretch to fill height; sticky back
  pill + title, footer-pinned CTAs, logical properties for RTL/LTR.
- Journey scenes taller (worlds ~58dvh, chapter map ~56dvh); draft choice
  dominates (panel ~1020px, cards flex full height); pause/journey cards
  widened but stay modals over gameplay; modes sheet near-full-screen;
  home inner cap raised to 1500px. Portrait collapses grids to 1–2 columns.
