# AI Without Fear website

React/Vite frontend for `ai-wf.org`: free community AI education, the proposed
Work & Skills Co-op, and the proposed Research Co-op. AI Without Fear remains a
nonprofit initiative in development; the site does not claim tax-exempt status.

## Local development and verification

Run from this `website/` directory:

```sh
npm ci
npm run dev
```

```sh
npm test
npm run lint
npm run build
```

The build output is `dist/` inside this directory. `npm run preview` serves that
build locally. Tests cover filtering, query validation, draft content, and email
encoding; a successful build does not replace checking the responsive interface.

## Routes and content

| Route | Purpose |
| --- | --- |
| `/programs/`, `/guides/` | Existing community lab and free learning resources |
| `/work-coop/` | Proposed learning, portfolio, and paid-work pathway |
| `/research/` | Proposed public-interest research program |
| `/opportunities/` | Filterable project board; accepts `track`, `funding`, and `q` |
| `/opportunities/:slug/` | Individual project brief and participation terms |
| `/join/` | Email draft builder; accepts a validated `track` and `brief` |
| `/transparency/` | Initiative status, funding, participation, and AES relationship |

Routes and page metadata live in `src/App.jsx`. Edit proposed projects in
`src/data/cooperative.js` (`projectBriefs`). All current entries are explicitly
unfunded proposals, not vacancies or instructions to begin unpaid work. Do not
add a paid opening without a verified payer, budget, compensation, scope, dates,
and participation terms. Update the data model and related disclosure text when
introducing a genuinely funded state; the current proposal defaults intentionally
label every brief as proposed and unfunded. Keep `public/sitemap.xml` aligned
with added or removed public routes.

## Interest form behavior

`src/pages/JoinPage.jsx` keeps input in React state and prepares an email draft.
It does not submit data, register an applicant, create an account, or send mail.
Visitors review the draft, then open their email app or copy the message. The
recipient is the existing contact in `src/data/content.js`; changing it requires
an intentional contact decision. Reloading the page clears the form state.

## Hosting continuity

Preserve the existing Cloudflare Pages project **`ai-wf-org`** and production
branch **`agent/community-ai-readiness-lab-v0.1`**. This change adds no service,
database, or hosting migration. Build from `website/` and retain the existing
Pages headers and SPA redirects in `public/`. Deployment is a separate action;
building this frontend does not publish it.

Only sanitized source belongs in this public repository. Keep credentials,
private inquiries, customer records, dependencies, and local build output out of
commits.
