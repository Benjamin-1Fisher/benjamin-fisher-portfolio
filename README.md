# Benjamin Fisher · Portfolio

A single-page portfolio for my software engineering studies and projects. The site renders project summaries, skills and education from one typed profile. It hides optional links when their values are empty.

**React · TypeScript · Vite · CSS**

![Portfolio landing page rendered from this repository](docs/screenshots/overview.png)

## Run locally

```sh
npm ci
npm run dev
```

Open the address Vite prints. To type-check and preview the production build, run `npm run build` followed by `npm run preview`.

## Project structure

| File | Purpose |
| --- | --- |
| [profile.ts](src/data/profile.ts) | Profile content, project summaries and optional links |
| [App.tsx](src/App.tsx) | Page sections and interactions |
| [styles.css](src/styles.css) | Layout, typography and responsive styles |
| [ASSETS.md](public/ASSETS.md) | Asset notes |

The page uses initials when `public/profile.jpg` is absent. Vite writes the static site to `dist/`. No environment variables or backend are required.

[View my current projects on GitHub](https://github.com/Benjamin-1Fisher)
