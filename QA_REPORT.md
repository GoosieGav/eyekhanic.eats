# Local release verification

Test date December 18, 2026. Next.js 16.5.3 production build on loopback, Node 22.22.1. No public hosting or external booking transaction was tested.

## Results

- Strict type checking, ESLint and optimized Next build passed. npm audit returned zero known vulnerabilities for the lockfile including development dependencies at the time of testing.
- 26 Playwright test executions across Chromium and WebKit, 13 per engine. See `tests/` and `playwright.config.ts`. The test harness uses fictional data and fresh isolated browser profiles.
- 17 routes per engine were checked for successful responses, noindex, visible image decoding, internal links, page exceptions, console errors and axe violations. No violations or errors reported on these routes. Additional dialog checks covered registration, duplicate feedback, review, ticket, host editing and gallery.
- Responsive checks included 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels, plus 844 × 390 landscape. No page overflow in the tested matrix. Production Chrome captures include desktop and phone pages, calendar, mobile menu, empty, form error and ticket states. A missing top-level page returned the custom 404. Unknown event IDs show an unavailable-invitation view after local draft lookup with HTTP 200.
- Verified the two-person registration, duplicate warning, guest dietary and access notes, pledge instead of dish, PNG ticket, calendar file, edits, cancellation, waitlist, CSV export, host status, local publishing, stale menu warning, cross-tab propagation and reset. Tested conditional inquiries and newsletter with no POST request. Reviewed the output of a draft preview and a one-page print menu.
- Verified organizer and reference links using public pages. WTTW and Dawn rejected simple HTTP probes but were available through the web reader. The Instagram profile was blocked locally. External sites can change or require login. No live calendar entry or native share was sent.

## Lighthouse 13.9.0

One local production homepage run per device profile with headless Chrome. The mobile run used the default simulated mobile throttling. These are lab values, not hosted field data.

| Profile | Performance | Accessibility | Best practices | SEO | FCP | LCP | Blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 97 | 100 | 96 | 63 | 0.9 s | 2.6 s | 10 ms | 0 |
| Desktop | 100 | 100 | 96 | 63 | 0.2 s | 0.5 s | 0 ms | 0 |

The SEO audit flagged intentional indexing prevention. Keep both the response header and robots metadata in the concept. Lighthouse also reported a DevTools content security policy issue without a specific failing URL. Browser journey tests did not report blocked application requests. Check the network dependency tree, render-blocking CSS and mobile LCP again after hosting. The smaller variable font files reduced measured mobile LCP from 3.3 s on the preceding build.

## Four review passes

1. **Identity.** Spacing made the opening words run together, the photo dominated the bottom edge on desktop and the seal fell off the first screen on small phones. Changed the optical size and tracking, rebalanced desktop proportions and compacted mobile copy and spacing. Recaptured the first view.
2. **Responsive interaction.** WebKit rendered short selects, the RSVP opener lost focus and the review action sat below a long mobile form. Set explicit heights, captured the opener before dialog child effects and kept form actions within reach. Added keyboard regression coverage. Reworked mobile filters and calendar markers.
3. **Photography and copy.** Repeated chai openings, an anonymous dinner image for game night and ambiguous contribution counts weakened the invitations. Changed the gallery sequence, used the custom game board in discovery and corrected singular and plural labels. Reviewed camera and licensing records and kept historical menu claims separate from sample offers.
4. **Engineering.** The first build loaded large font variants, local draft sharing could imply availability elsewhere and raw exports could be interpreted by spreadsheet readers. Chose lighter local font axes, kept draft links scoped to the browser with an explanation and reviewed CSV quoting and formula neutralization. Checked security headers and repeated the build and tests.

## Defensive review and limits

The trust boundary is the local browser profile. There is no production login, database, personal guest dataset, secret or payment processor. Sample entries remain readable by other users of the profile. Browser storage is validated with Zod, including removal of external-source fields from local events. The forms apply client validation. React escapes display strings. Search and review found no direct HTML injection, embedded keys or outbound form handler in the app. The QR code contains only a random demonstration ID. It does not confer admission.

The production response sets noindex, frame denial, MIME protection, referrer and permissions policy, and CSP restrictions including blocked form navigation. Next inline bootstrapping and styles currently use unsafe-inline. A production service needs a reviewed nonce or hash policy, authenticated role boundaries, server validation, durable capacity transactions, abuse prevention, consent and data retention controls. Review covers the repository and local build only. Automated checks do not establish WCAG conformance or full security assurance. Physical Safari, Instagram webview, screen reader sessions and a real mobile keyboard remain unverified.

## Independent design assessment

Subjective review of the local production experience after fixes and before the final font optimization scored 92/100 against a goal of 95. Visual design 19/20, brand 13/15, UX 14/15, functionality 15/15, mobile 10/10, photography 7/10, performance 4.5/5, accessibility 5/5 and quality/security 4.5/5. The biggest constraint is the lack of approved documentary photography. Prioritize a real host portrait, a candid shared table and photographs of the featured dishes before launch.
