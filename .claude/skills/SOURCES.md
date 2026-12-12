# Installed skills: sources

Copied from the upstream repositories (no install scripts were run). To update, re-copy from the same paths.

| Skill folder(s) | Upstream | Path in repo | Commit | License |
| --- | --- | --- | --- | --- |
| `design-taste-frontend` | https://github.com/Leonxlnx/taste-skill | `skills/taste-skill` | `952435f` | MIT |
| `animate`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `break-ui`, `choreograph`, `emil-design-eng`, `find-animation-opportunities`, `fix-layout-shift`, `gestures`, `improve-animations`, `interrupt-ui`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations` | https://github.com/emilkowalski/skills | `skills/*` | `8191efe` | MIT |
| `impeccable` (+ `.claude/agents/impeccable-*.md`, hooks in `.claude/settings.json`) | https://github.com/pbakaus/impeccable | `.claude/skills/impeccable`, `.claude/agents`, `.claude/settings.json` | `d5d8b75` | Apache-2.0 |
| `frontend-design` | https://github.com/anthropics/skills | `skills/frontend-design` | `c82f95b` | see `frontend-design/LICENSE.txt` |

Not installed from emilkowalski/skills (not relevant to a static website): `animate-expo` (React Native),
`write-swift` (Swift), `ask-sonner` (React toast library).

Impeccable's engine binary is not committed: its launcher downloads it from the project's GitHub releases on first
use and verifies it against `impeccable/scripts/engine-checksums.txt`.
