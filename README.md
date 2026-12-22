# EyeKhanic

[Interactive concept](https://eyekhanic-collective.netlify.app/) · [Design and production blueprint](DESIGN_SYSTEM.md)

This branch presents a Chicago cultural collective. The earlier demo is preserved on main at 728e2e5. This is a prototype. Sample dates and products are not offers. RSVP counts and shopping bag items are stored in the visitor's browser. No email, payment, real order, or reservation is processed.

## Development

Use Node 22. Run `npm ci` and `npm run dev`. For a production check run `npm run lint`, `npm run typecheck`, `npm run build`, then `npm start`. With the server running, install the browsers using `npx playwright install chromium webkit` and run `npm test`. To check a deployed build, set `BASE_URL` to its origin before running the tests.

Edit gathering, Instagram and product details in `lib/content.ts`. The App Router pages share the site chrome and use Radix Dialog for focus and dismissal. The 2027 gatherings, merchandise names, prices, specifications and copy are illustrative. The CORS-free, same-origin artwork in `public/art` is original generated concept art inspired by the supplied social post. Font and icon notices are in `public/licenses.txt`.

## Deployment

Use the separate Netlify project `eyekhanic-collective` on the free team. Local Netlify links do not automatically switch with a Git branch. For this branch, set the target explicitly with `--site 547cf74d-0735-499b-8e05-67ffb07be262` when running `npx netlify-cli deploy`. Include the project origin in the URL environment variable for sharing metadata. Verify a draft before adding `--prod`. Keep review files, credentials and team notes out of public/. The hosted concept is marked noindex.
