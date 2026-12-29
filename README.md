# Trinode deployment tests

Each branch is a standalone site at the repository root. Select the branch in Trinode to test its deployment. The home page identifies the framework, branch and revision. Use the counter to check JavaScript after loading the page.

| Branch | Site | Output |
| --- | --- | --- |
| `main` | Plain HTML | `root` |
| `react-vite` | React + Vite | `dist` |
| `nextjs` | Next.js | `out` |
| `astro` | Astro | `dist` |
| `react-cra` | Create React App | `build` |
| `vue-vite` | Vue + Vite | `dist` |
| `svelte-vite` | Svelte + Vite | `dist` |

The main branch serves plain HTML, CSS and JavaScript. Each framework branch uses Node 22, a root npm lockfile and `npm run build`. Next.js exports static pages. No API keys or environment variables are required.

To check redeployment, update the visible revision on a test branch. Rebuild the previous verified deployment and check that it still displays the previous revision. The existing deployment URL should continue to serve its original page.
