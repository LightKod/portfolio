# Portfolio — Project Guidelines

Stack: React 19 + Vite 6 + Tailwind CSS 3 + React Router 7. Plain JSX (no TypeScript). Deployed to GitHub Pages (base `/portfolio/`) by `.github/workflows/main.yml` on push to `main`.

## Structure

- `src/data/` — all content (profile, projects, timeline, skills). Edit data here, not in components.
- `src/components/` — page sections (`Hero`, `Work`, `ProjectDialog`, `Experience`, `Skills`, `Contact`, `Header`).
- `src/pages/` — routes (`Home`, `Privacy`).
- `src/index.css` — all styling. Color/font tokens on `:root` (warm black + orange dark theme is the default); light theme via `[data-theme="light"]`, set by the header toggle and saved in localStorage.
- `src/themes/` — selectable design styles ("skins"). Registry in `src/themes/index.js` (name, group, light/dark support, Google Fonts loaded on demand); each `<id>.css` is scoped to `:root[data-skin="<id>"]` and overrides `index.css`. `classic` = plain `index.css`. Visitors pick one from the header dropdown (saved in localStorage); default is `DEFAULT_SKIN`.
- Asset paths go through `asset()` in `src/lib/asset.js` (handles the Vite base URL).

## Design & UI resources

Use these as references and sources when designing or building UI. Not all are installed — add a package only when a feature needs it.

### Design guidance (for AI agents / reviews)

| Resource | What it is | Link | How to use |
|---|---|---|---|
| **Taste Skill** | Agent skill set for "anti-slop" premium frontend design: layout, typography, color, spacing, motion. Tunable dials (variance / motion / density). Independent project, not by Anthropic. | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` |
| **Web Interface Guidelines** (Vercel) | Living checklist of UI decisions: interactions, a11y, forms, animation, layout, performance. Mostly framework-agnostic. | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) · [vercel.com/design/guidelines](https://vercel.com/design/guidelines) | Review UI against it. Agent skill: `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` |
| **Awesome DESIGN.md** | Collection of `DESIGN.md` files (markdown design-system specs) extracted from popular brand sites, for agents to generate matching UI. | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) · [getdesign.md](https://getdesign.md) | Use as inspiration/format reference. Don't copy a real brand's look wholesale — portfolio should have its own identity. |

### Component libraries (copy-paste, shadcn-style)

These distribute components as source you copy into `src/` (via shadcn CLI or manual copy), not as an npm dependency. Most target Tailwind + TypeScript — convert to JSX and check Tailwind version compatibility (project is on Tailwind **v3**) before pasting.

| Resource | What it is | Link |
|---|---|---|
| **React Bits** | 100+ animated React components: text effects, backgrounds, UI. Has JS/TS × CSS/Tailwind variants. License: MIT + Commons Clause (don't resell). | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · [reactbits.dev](https://reactbits.dev) |
| **Kokonut UI** | Free MIT React components built with Tailwind + Motion (Framer Motion). Needs `motion` package. | [kokonut-labs/kokonutui](https://github.com/kokonut-labs/kokonutui) · [kokonutui.com](https://kokonutui.com) |
| **Watermelon UI** | Components, blocks and templates built on shadcn + Tailwind. Free tier + paid. No public GitHub repo confirmed — use site docs. | [ui.watermelon.sh](https://ui.watermelon.sh) |

### npm packages

| Package | What it is | Link | Install |
|---|---|---|---|
| **Apache ECharts** | Charting library (bar, line, radar, graph, maps…). Heavy — import only needed modules (`echarts/core` + chosen charts/renderers) to keep bundle small. Optional React wrapper: `echarts-for-react`. | [apache/echarts](https://github.com/apache/echarts) · [echarts.apache.org](https://echarts.apache.org) | `npm i echarts` |
| **anime.js** | Lightweight JS animation engine (CSS, SVG, DOM, timelines, stagger). v4 uses named imports: `import { animate, stagger } from 'animejs'`. | [juliangarnier/anime](https://github.com/juliangarnier/anime) · [animejs.com](https://animejs.com) | `npm i animejs` |

### Usage rules

- Pick one animation approach per component (AOS, anime.js, or Motion) — don't stack them on the same element.
- Respect `prefers-reduced-motion` for any animation.
- Keep bundle lean: GitHub Pages static site, no SSR. Lazy-load heavy pieces (ECharts, big background effects).
