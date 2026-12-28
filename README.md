# Antony Cyriac Thekkedath

A personal portfolio for software and AI engineering roles in Ireland. It uses Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lucide, local Geist fonts and selected Simple Icons. Native disclosure controls and a native dialog handle the expandable material and résumé preview.

## Run locally

Use Node.js 22.18 or newer. The project was tested with Node.js 24 and npm 11. From the directory containing `package.json`, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No credentials are needed to browse the site. The navigation opens a preview of the original PDF. The separate hero link downloads it.

## Deploy on Vercel

1. Unzip the source. Push this folder to a Git repository you control, keeping `.env.local` out of Git.
2. In [Vercel](https://vercel.com/new), import the repository, select the directory containing `package.json` as the root, and use the Next.js preset with the default output directory. Set the build command to `npm run build` if it is not detected.
3. Set the environment variables below in project settings. Use a valid HTTPS origin without a trailing slash for `NEXT_PUBLIC_SITE_URL`. Leave it blank until you have a domain if needed. The site falls back to Vercel's production hostname, then the deployment hostname, then localhost.
4. Deploy. Redeploy after adding a domain or changing email settings. The form’s delivery mode and canonical links are determined at build time.
5. Check the home page, three case studies, résumé download, `/robots.txt`, `/sitemap.xml` and social image. Send a test message to your own inbox after email setup and confirm receipt and reply behaviour.

The PDF contains the contact details from the uploaded résumé, including the phone number. The portrait is a studio-style AI adaptation of Antony’s saved headshot. Review both before making the site public.

## Contact form

Copy the example for local development.

```sh
cp .env.example .env.local
```

| Variable | Purpose | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Exact public origin used for metadata, canonical links and request checks | `https://www.example.com` |
| `RESEND_API_KEY` | Private API key for email delivery | Create a sending key in Resend |
| `CONTACT_FROM` | Verified sender on your domain | `Portfolio <contact@example.com>` |
| `CONTACT_TO` | Fixed recipient address | `antonycyriact@gmail.com` |

For direct sending, [verify your sending domain](https://resend.com/domains) and [create an API key](https://resend.com/api-keys). Set all three mail variables on the server. Keep them out of client code and out of variables prefixed with `NEXT_PUBLIC_`. For local tests, leave the public URL blank or set it to the exact local origin. If you use preview or alternate domains, set the correct origin for each deployment or redirect visitors to the configured URL.

The form validates all four fields in the browser and in the POST handler at `/api/contact/`. The handler checks origin, content type and body size, uses a hidden spam field, and limits bursts to four attempts per minute per source on each running instance. On a public multi-instance deployment, add a shared provider rate limit for this route. The visitor’s address goes in the reply-to field. The sender and recipient come from configuration. The request to [Resend](https://resend.com/docs/api-reference/emails/send-email) uses plain text. Success means the provider accepted the message. The application does not persist form submissions in a database.

When credentials are absent or the site is exported as static files, the form makes a prefilled email draft. The visitor reviews and sends it in their own mail app. Visitors who prefer webmail can copy the entire message, including the subject and recipient. If clipboard access is blocked, they can select the text manually. The static preview uses this mode. Server-side mail delivery requires the standard Next.js deployment.

## Tests and builds

| Command | Result |
| --- | --- |
| `npm run check` | Strict TypeScript check |
| `npm test` | Offline tests of field validation, draft encoding, request checks, throttling, simulated email responses and the model comparison data |
| `npm run build` | Next.js production build with the contact route |
| `npm start` | Serve the standard production build |
| `npm run build:static` | Optional standalone export to `out/` for a static host serving directory indexes |
| `npm run social` | Rebuild the 1200 × 630 social sharing image from the portrait and local fonts |

The build script selects static export automatically inside the managed preview environment. For a server build in that environment, run `node scripts/build.mjs --server`. Vercel uses the standard server build. Use a fresh standard build before running `npm start` after a static export.

## Editing the portfolio

- `src/data/profile.ts` holds contact details, navigation, employment and education. Replace the PDF in `public/resume/` if the résumé changes.
- `src/data/skills.ts` defines the skill groups, icons and examples. The grid renders on the server.
- `src/data/projects.ts` defines project content, filters, status, technologies, optional links and processing stages. Add a project with a unique URL-safe slug and a non-empty flow. Use `visual: "pipeline"` for a general illustration. New entries automatically receive a detail route, navigation links and a sitemap entry. Custom visuals live in `src/components/ProjectVisual.tsx` and `CaseFigures.tsx`.
- `src/data/thesis.ts` holds the verified study values. The source is Antony's TU Dublin thesis *Toward Responsible AI Deployment for Patient No-Show Prediction in Healthcare*, sections 3.2 and 4.3, figure 5.2, and tables 4.1, 6.1 and 6.2. `src/components/ModelComparison.tsx` lets readers compare four classifiers over five training methods and three measures from table 4.1. The random split and later-period tests are separate. The thesis is research with no clinical deployment.
- `src/components/GitHub.tsx` displays selected [public repositories](https://github.com/antony462000) and queries GitHub's public API as the section approaches the viewport. It can show recent push, release, issue and review events. These are recent public events, not a complete contribution history. When requests are blocked or throttled, the verified repository links and a profile link remain available. No access token is needed.
- `src/lib/field.ts` draws the network and particle surface. The drawing pauses off screen, honours reduced motion and can be paused manually. The hero uses two pre-optimised WebP sizes. Replace both when changing the portrait and regenerate the social card.
- `src/app/` contains the home page, case-study routes, layout, theme and metadata. The 404 page and case-study loading screen are independent route files.

The employment and degree dates come from the supplied software engineering résumé. Postify’s visual is an interface concept. The like interaction and the sleep project’s explanation selector in `src/components/CaseInteractions.tsx` run locally in the browser. The sleep illustration is decorative, and the factor summary is qualitative. Repository and live demo links are optional and only appear when supplied.

