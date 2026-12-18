# EyeKhanic Eats

An unofficial, noindex concept for a Chicago-area series of culinary gatherings. Browse verified listings and sample events, coordinate a potluck, download a pass and try the host tools. Only fictional data belongs in these forms. No accounts, payment processing, email delivery or booking service are connected.

## Run locally

Use Node 22.22 or a compatible current LTS and npm. No secrets or environment file are needed.

```sh
npm ci
npm run dev
```

Open [the site](http://localhost:3000). For a production preview, stop development and run the following from the repository root.

```sh
npm run typecheck
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1
```

In a second terminal with the server running, execute the browser suite.

```sh
npx playwright install chromium webkit
npm test
npm audit
```

The tests assume the original sample events are in the future, as of December 2026. Before reusing this demonstration after January 23, 2027, update the three fixture dates in `lib/seed.ts` and the corresponding calendar expectations in `tests/journey.spec.ts`. Dates are absolute so shared links and downloaded passes agree. Restart and reset existing local data after changing fixtures.

## Architecture and routes

Next.js App Router, React, strict TypeScript, local variable fonts, scoped custom CSS, Radix Dialog, Lucide, React Hook Form, Zod, date-fns-tz, QRCode and Sharp. Motion uses CSS with reduced-motion overrides. Playwright and axe cover the guest and host flows.

| Location | Purpose |
| --- | --- |
| `app/(site)` | Homepage, gatherings, menu, story, gallery, FAQ, contact and collaboration |
| `app/(site)/events/[slug]` | Organizer listings, demo invitations and local previews |
| `app/demo/host` | Separate organizer dashboard and CSV generation |
| `components` | Illustration, forms, lightbox primitives, actions, pass and potluck pieces |
| `lib` | Types, validation, event times, historical menu, photos, browser state and fictional fixtures |
| `public` | Licensed WebP files and license notices |
| `tests` | Host, reservation, journey, responsive and accessibility coverage |

## Content and tools

- Open [Gatherings](http://localhost:3000/events). Published records with a verified source live in `lib/events.ts`. Use a stable lowercase slug, precise UTC timestamps, the organizer's link and a photo key. Keep source evidence in [business research](BUSINESS_RESEARCH.md). Display uses America/Chicago. The end time determines when a listing moves to Past, falling back to the start if necessary.
- [Ludo Club](http://localhost:3000/events/ludo-club) accepts one editable demo party per event in this browser. Try a sample guest and a dish. The PNG contains an identifier without contact details. Google Calendar links open a draft and ICS files download locally. External sites control their own registration and privacy practices.
- In the [host demo](http://localhost:3000/demo/host), choose **New gathering**, enter local times, capacity, menu and any registration question, enable potluck if needed and save a draft. Preview, publish, duplicate or edit it. **Edit menu** takes one dish per line. Only published events with dishes appear in the public menu selector. Host-created links stay local to this profile.
- Use **Reset demo** then **Reset all demo data** in the host view to restore the fixtures. The FAQ also offers reset. Local storage key `eyekhanic-demo-v1` is scoped to one origin. Keep tabs on the same scheme, hostname and port. Same-browser updates use storage events. Browser storage can be cleared or modified by anyone with profile access.
- Historical dish descriptions live in `lib/menu.ts`. The story timeline, archive pairings and regional reading links are editorial selections. For photo permissions, captions, dimensions and replacement instructions see [asset sources](ASSET_SOURCES.md). Refresh `app/opengraph-image.jpg` after hero changes.
- See [design system](DESIGN_SYSTEM.md), [references](REFERENCES.md), [skills](SKILLS_USED.md) and [verification](QA_REPORT.md).

## Deployment

Use an existing team eligible for the intended use. Review [Vercel terms](https://vercel.com/legal/terms) before selecting a plan. For an eligible project, import `GoosieGav/eyekhanic.eats`, use the repository root, Next.js preset, npm lockfile and branch `main`. Choose a new project named `eyekhanic-eats` if available. No additional environment variables are necessary. Next uses the Vercel project production URL for social image metadata. Keep noindex and verify the project, team, free alias, access settings and Git integration before release. Re-run the suite using `BASE_URL` set to the deployed origin. Verify HTTPS, menus, sharing, noindex, host reset, review the deployment commit and test in a signed-out browser.

## Before live registration

Replace the browser provider with authenticated server-side operations and transactional capacity checks. Separate host roles from guest edits, add signed check-in identifiers and enforce authorization on every operation. Minimize personal data, agree on retention and consent, and test concurrent waitlist changes. Decide whether the source of truth is a ticketing provider or a database such as Supabase. A CMS, Stripe webhooks, transactional email and opt-in mailing service can then be evaluated against the organizer's needs.

Do not publish fictional event markup. For an approved site, begin with an Organization record using the verified name and social profile, then add Event records only for confirmed dates with real venues and valid offers. Example kept out of the app until approval.

```json
{"@context":"https://schema.org","@type":"Organization","name":"EyeKhanic Eats","sameAs":["https://www.instagram.com/eyekhanic.eats/"]}
```

## Netlify

The dedicated Netlify project uses the Next.js adapter, Node 22 and the settings in `netlify.toml`. Run `npx netlify-cli status` to verify the linked project before a manual production deploy. If you clone this repo, link with `npx netlify-cli link --name eyekhanic-eats`. Publish with `npx netlify-cli deploy --prod`. Keep local Netlify state and agent settings out of Git. Manual deployments do not configure Git-based continuous delivery.
