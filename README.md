# David W. Davis's portfolio

Personal portfolio site for David W. Davis. Built with Vite and React.

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Visual defaults

Colors and type live in CSS variables on `:root` in `src/index.css`:

- Background: `#0f1412`
- Surface: `#1a2420`
- Text: `#e8efe9`
- Accent: `#3d8b6e`
- Font: `"IBM Plex Sans", system-ui, sans-serif`

## Page structure

The homepage is a single scrolling page: hero, experience, selected work, skills, education, and contact. The resume PDF is served at `/David_Davis_Resume.pdf`.

## Featured project

Habit is the selected project from the resume. It links to the live demo and the GitHub repository.

## `/habit` on dwdavis187.dev

Production serves a path-prefixed Habit build at `/habit`, with `/api` and `/__clerk` proxies. Rebuild that copy from current Habit `main`:

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_live_... npm run build:habit-path
```

The generated `habit/` directory is a deploy artifact and is not committed. Keep the existing Clerk and API proxy files when deploying the combined site.
