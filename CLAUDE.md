# Andrew Gunn: personal website

Static site deployed to Cloudflare Workers (static assets).

- `public/` is the whole site: `index.html`, `assets/css`, `assets/js`, `assets/fonts`, `assets/img`.
- `wrangler.jsonc` serves `public/`. Cloudflare builds from `main` on every push (`npx wrangler deploy`, no build step).
- No framework, no bundler. Plain HTML, CSS and vanilla JS. Keep it that way unless asked.

## Locked design decisions (never change without an explicit request)

- **Fonts are fixed.** Display: Montserrat 900, self-hosted as `"Hero Display"`. Text: Inter, self-hosted as
  `"Hero Text"`. Do not swap, add or "pair" fonts, even when a skill suggests or deals a font pairing.
- **Palette:** near-black `#0b0b0b` background, off-white `#f2efe9` ink, dimmed ink for secondary text. Monochrome.
- **Hero:** oversized uppercase name fit to the viewport width; 3D avatar (`assets/img/andrew-avatar.*`)
  overlapping the name by about a third of the W on desktop and just touching GUNN on mobile; letter-flip
  entrance; float; mouse parallax on desktop, tap-to-lean on touch.
- Tight tracking (`-0.05em`) and tight display leading are intentional. Detector warnings about tight
  leading on *display* type are expected; body copy should still read comfortably.

## Design skills: use them automatically

Installed in `.claude/skills/` (sources and versions in `.claude/skills/SOURCES.md`). Whenever a task touches the
website's design, layout, typography, motion or front-end code, load the matching skill(s) **before** writing code:

| Task | Skills to load |
| --- | --- |
| New section, page or redesign | `frontend-design` for direction, then `impeccable` (`craft` / `shape`); `design-taste-frontend` for its anti-slop rules and browser checks |
| Critique, audit or polish existing UI | `impeccable` (`critique`, `audit`, `polish`, `typeset`, `layout`, `harden`) |
| Any animation or transition | `emil-design-eng` + `animate`; several elements at once: `choreograph`; feel references: `apple-design` |
| Review or improve existing motion | `review-animations`, `improve-animations`, `interrupt-ui`, `animation-performance`, `remove-animations` |
| Ideas for where motion would help | `find-animation-opportunities`; to name an effect: `animation-vocabulary` |
| Touch, drag, swipe | `gestures`, `mobile-native` |
| Robustness | `break-ui` (worst-case content), `fix-layout-shift` (CLS) |
| Exploring options | `prototype` (several versions behind a switcher) |
| Choosing a library | `pick-ui-library` |
| End of a design session | `learn-taste` (record corrections as rules in `DESIGN.md`) |
| Unsure which Emil skill fits | `ask-emil` |

How to combine them:

1. **Direction first** (`frontend-design`, `impeccable`): one clear idea per section, editorial composition,
   scale and contrast doing the work. No generic AI look: no gradient blobs, glassmorphism cards, emoji icons,
   pill clusters, centred-everything templates, or stock "hero + three cards" layouts.
2. **Motion second** (Emil's skills): cinematic but purposeful. Ease-out curves for entrances, springs only for
   direct manipulation, interruptible, transform/opacity only, `prefers-reduced-motion` always honoured.
3. **Verify last**: run the Impeccable detector (`.claude/skills/impeccable/scripts/impeccable detect public/`)
   and check desktop (1440), tablet (820) and mobile (390) in a real browser before calling work done.
   Check accessibility (contrast, focus states, alt text, semantic headings) and performance (self-hosted fonts,
   compressed images, no layout shift).

Conflicts: the locked decisions above win over any skill. `design-taste-frontend` is built for full company
sites and deals its own palettes, fonts and layouts: on this site use its rules and checkers, not its dealt
fonts or palette.

## Hooks

`.claude/settings.json` runs the Impeccable design checker after each Edit/Write on UI files and does a deeper
pass when a turn ends. On first run it downloads its engine from the official GitHub releases into
`~/.impeccable/bin/`, verified against `.claude/skills/impeccable/scripts/engine-checksums.txt`.

## Git

Push finished changes to `main` so Cloudflare redeploys.
