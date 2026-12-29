# Anthony Uy Portfolio - Frontend

The public portfolio and project administration interface for Anthony Joshua T. Uy. It presents production work as evidence-led case studies while retaining a restrained ultraviolet space aesthetic.

Backend repository: [portfolio-backend](https://github.com/pixelDigitTony/portfolio-backend)

## Features

- Responsive single-page portfolio with stable section deep links
- Ten Orbit sections with natural scrolling, section navigation, keyboard focus and replay
- Resume-derived experience, expertise, education, and contact content
- Authenticated project administration with drafts, publishing, preview, ordering, and image uploads
- Continuous Blender playback with mouse or hold-and-drag lensing, a scroll-controlled payroll dial and reduced motion
- API recovery state, SEO metadata, structured data, social preview, and SPA host rewrites

## Stack

- React 18 and TypeScript
- Vite and Tailwind CSS 4
- Motion, Web Animations, and Iconify
- Axios with credentialed API requests

## Local Development

Requirements: Node.js 20+ and the backend running on port `5000`.

```bash
npm install
npm run dev
```

The Vite development server proxies `/api` to `http://localhost:5000`, so an environment file is optional for the default local setup.

To use a different backend origin:

```bash
copy .env.example .env
```

```env
VITE_API_URL=http://localhost:5000
```

`VITE_API_URL` should be the backend origin. The client appends `/api` automatically unless the value already ends with `/api`.

Set `VITE_PAYROLL_PROJECT_ID` if the published payroll case has a custom title. The client otherwise recognizes the seeded title. The rate card uses `GET /api/pricing` and includes a dated display fallback.

The production build renders the public summaries and saved rates into `dist/index.html` for visitors without JavaScript. React replaces this snapshot with independently loaded project and pricing records. The opening and payroll assets live under `public/orbit`. Serve the MP4 files with byte-range support and preserve the font licenses.

## Commands

```bash
npm run dev      # start Vite
npm run build    # type-check and create dist/
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## Deployment

1. Use the GitHub repository `porfolio-frontend` (current remote name).
2. Import it into a static host such as Vercel, Netlify, or Cloudflare Pages.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Set `VITE_API_URL` to the deployed backend origin, for example `https://api.example.com`.
5. Add the deployed frontend origin to `CLIENT_URLS` in the backend environment.

`vercel.json` and `public/_redirects` provide SPA fallback routing so `/admin` and section URLs continue to work when opened directly.

## Project Structure

```text
src/
  api/          API client and project operations
  components/   Orbit sections, navigation, playback, project views and layout
  data/         Resume-derived content
  hooks/        Motion and viewport behavior
  pages/        Public portfolio and admin interface
public/         Resume, social preview, favicon, and host redirects
```

## Repository Safety

- Commit `.env.example`, but never commit `.env`.
- Browser environment variables are public after build. Do not place Supabase secret keys or database credentials in `VITE_*` variables.
- The admin session is stored in an HttpOnly cookie issued by the backend, not in local storage.
