# Public Portfolio

Next.js App Router website for the public portfolio. The site retrieves Profile,
Resume, Projects, Skills, Experience, and active Social Links from the Portfolio
Backend at request time. The Backend remains the content source of truth; the
existing service descriptions, education fact, decorative images, theme, and
motion treatment remain frontend-owned.

## Local setup

Install dependencies with `npm install`. Set `PORTFOLIO_API_URL` in the local
environment to a complete API base URL ending in `/api/v1`, such as the local
backend origin. The default is `http://localhost:8000/api/v1`. Start Next.js
with `npm run dev`.

For production, set `PORTFOLIO_API_URL` to the deployed Backend API base URL.
This variable is read by the server and should not contain credentials. The
public site calls only unauthenticated GET endpoints and never calls Admin
routes. API errors and missing collections degrade to empty content or a
generic profile fallback instead of rendering the old hardcoded portfolio
records as though they were current.

## Content endpoints

- `GET /api/v1/profile`
- `GET /api/v1/resume`
- `GET /api/v1/projects` (soft-deleted projects are excluded)
- `GET /api/v1/skills`
- `GET /api/v1/experience`
- `GET /api/v1/social-links` (inactive links are excluded)

Experience appears only when public records exist. Project, skill, profile,
resume, and social content comes from the API. Resume and image URLs are
Cloudinary URLs returned by the backend.

## Quality checks

Run `npm run lint` and `npm run build`. The production build uses the existing
Outfit and Ovo `next/font/google` fonts and needs access to Google Fonts unless
the font assets are available in the build cache.
