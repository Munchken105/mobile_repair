# MendMile — mobile repair prototype

A React, TypeScript, Vite and Tailwind frontend for one repair van. MendMile is a placeholder. This is an in-memory demo: no real authentication, payment processing, dispatch, file uploads or customer data. Reloading or selecting **Reset demo** discards the current sample and earlier summaries.

## Run locally

Use Node.js 24 LTS with npm. From the project root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for type checking and production output, `npm run lint` for static checks, and `npm test` for the demo workflow tests.

## Where changes belong

| Location | Responsibility |
| --- | --- |
| [src/main.tsx](src/main.tsx) | Mount React and import global styles. |
| [src/App.tsx](src/App.tsx) and [navigation](src/navigation.ts) | URL hash navigation, shared demo state, shell and role selection. |
| [src/components](src/components) | Reusable building blocks: header, footer, progress, action, notice, item, photo and bill. No page imports. |
| [src/pages](src/pages) | Homepage and route-level screens grouped by [customer](src/pages/customer), [owner](src/pages/owner) and [technician](src/pages/technician). Keep screen-specific layouts here. |
| [src/data](src/data) | Service catalog, icons and preview copy. |
| [src/mocks](src/mocks) | Typed local job transitions, eligibility, checks, and inventory calculations. Not a backend or security boundary. |
| [src/styles](src/styles) | Theme and shared styles, homepage, workspaces, and responsive overrides. |
| [public](public) | Local artwork exported from the approved Figma file. |
| [tests](tests) | Frontend workflow checks. |

When adding a screen, put it in the relevant role folder and connect it through that role’s entry component. Move repeatable UI into components. A role switch must not create a second copy of the job. Keep availability, dispatch and handoff decisions out of the page markup.

See the [module review tracker](CODE-REVIEW.md) for open findings, regression checks and the order of the next reviews.

## Try the walkthrough

1. Select Phone repair. Use the Queens address and iPhone 14 screen example for a priced visit. Alternate devices demonstrate manual review. Try removing, replacing or skipping the sample photo.
2. Continue through sample sign-in, choose Tuesday, optionally add the preset parking note and send the request.
3. Switch to Owner, open #1042, approve the revised quote and assign Alex. The Wednesday route is proposed until you select **Hold & send sample offer**. Inspect the inventory before and after accepting the offer.
4. Review the terms as Customer. Try a decline and retry, then check that dispatch remains blocked until the **Demo: payment verified** action.
5. Open the technician stop. Start the trip, arrive, complete intake and record installation. Fail a check and use Owner resolution to retest, or pass all three. Confirm as the customer, then witness as the technician.
6. Open the service record or report a part concern. The footer lets you switch perspectives and reset. These shortcuts are for internal review, not production permissions.
7. After completion or cancellation, select **Start another repair** or **Get an estimate**. Each [demo session](src/mocks/session.ts) runs one independent sample at a time with fresh mock stock. **My account** keeps read-only summaries of earlier samples, not their photos or parking notes. During an active repair, the homepage resumes it instead.

## Why the tests exist

- `npm test` runs the [workflow tests](tests/demo.test.ts) with Node. They check owner approvals, dispatch, stock, intake, duplicate and stale check results, retest history, both confirmations, and unknown phones or removed photos.
- `npm run test:browser` runs the [technician](tests/browser/handoff.test.ts), [owner](tests/browser/owner.test.ts) and [customer](tests/browser/customer.test.ts) walkthroughs on temporary local Vite servers. They cover repeated clicks, direct navigation, draft privacy, calendar availability, rescheduling, repeat visits and late receipts. Use installed Edge on Windows or Chrome elsewhere, or set `BROWSER_CHANNEL` to the installed channel (such as `chrome` or `msedge`).

Track each bug and its intended behavior in the [review log](CODE-REVIEW.md). Extend a related test before adding a new one. These checks exercise the in-memory prototype, not live security or persistence.

See the [Figma review guide](FIGMA.md), [project plan](PLAN.md), [payment and handoff proposals](SERVICE.md) and [test plan](TEST-PLAN.md). Review the coded UI and agree on justified backend tests before implementing any server features.
