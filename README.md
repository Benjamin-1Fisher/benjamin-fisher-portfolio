# Benjamin Fisher Portfolio

Production-ready personal portfolio website for Benjamin Fisher, built with React, Vite, TypeScript, and plain CSS.

## Tech Stack

- React
- Vite
- TypeScript
- Plain CSS
- npm
- No backend, database, or paid service required

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Editing Personal Details

All editable profile content and links are in:

```text
src/data/profile.ts
```

Update these placeholders before sharing the site with employers:

- `email`
- `githubUrl`
- `linkedinUrl`
- `resumeUrl`
- Project links in each project's `links` array

Project buttons are displayed only when real URLs are configured. Empty links are intentionally hidden to avoid fake or broken calls to action.

## Profile Photo

Save the correct portrait as:

```text
public/profile.jpg
```

Do not use a stock image or generated portrait. If `public/profile.jpg` is missing, the site displays a clean `BF` initials placeholder.

## Vercel Deployment

1. Push this repository to GitHub.
2. In Vercel, choose **Add New Project** and import the GitHub repository.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy.

No environment variables are required.

## Project Structure

```text
public/
  404.html
  ASSETS.md
  favicon.svg
  og-image.svg
src/
  data/profile.ts
  App.tsx
  main.tsx
  styles.css
```
