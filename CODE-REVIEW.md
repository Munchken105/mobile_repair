# MendMile module reviews

**First pass: frontend at `c6a8a7f`.** These are open findings in the single-visit demo, not production security findings. The build, lint and five existing workflow tests passed. Desktop Edge reproduced the UI paths below; the retest history check used the reducer directly. The booking and cancellation walkthrough passed at 320, 390, 768, 912, 1280 and 1440 px. Retest, witness and claim navigation passed at 390 and 1440 px. Those walkthroughs do not check retained history. No backend or live payments were tested.

## Review order

| Module | First pass | Next check |
| --- | --- | --- |
| [Technician](src/pages/technician) and [workflow](src/mocks/demo.ts) | CR-01–CR-03 | Fix handoff integrity and intake first. Check the normal path and retry path together. |
| [Owner](src/pages/owner) | CR-04–CR-06 | Verify review, assignment, reservation and release agree across the queue, calendar and inventory. |
| [Customer](src/pages/customer) | CR-07 | Check both starting windows. Then review payment exceptions, photo removal and account recovery. |
| [App shell](src/App.tsx) and [navigation](src/navigation.ts) | CR-08 and direct links in CR-03–CR-05 | Check Back, refresh and invalid links at each role boundary. |
| [Shared components](src/components), [home](src/pages/Home.tsx), [catalog](src/data) and [styles](src/styles) | Responsive and inactive-service smoke checks passed | Check full keyboard navigation and selection announcements. Keep booking eligibility independent of catalog sort order. |
| [Tests](tests/demo.test.ts) | Five passing; gaps below | Add a regression with each fix. Use a browser for interaction problems the reducer cannot detect. |

## Findings and regression checks

### High — a step can be recorded incorrectly or skipped

9. **CR-09 · A double-click can quarantine a good part.** Double-click **Record intake and continue** in the desktop technician flow. The second click lands on **Quarantine damaged unit** in the next screen and pauses the repair. The same gesture on **Mark arrived** can open customer view. A single gesture must advance only one step. Extend the [existing browser walkthrough](tests/browser/handoff.test.ts) to assert the part is still awaiting verification after intake.

1. **CR-01 · One double-click passes two checks.** On the first [handoff check](src/pages/technician/Handoff.tsx), double-click **Passed**. The next visible check is 3 of 3, not 2. The [reducer](src/mocks/demo.ts) counts clicks without identifying the check. Require a deliberate response per check and ignore duplicate submissions for the same attempt and check. Verify a double-click advances once and three distinct passes still require customer and witness confirmation.
2. **CR-02 · Retesting erases the failure.** Fail “Glass and fit” and start a retest from [Exceptions](src/pages/owner/Exceptions.tsx). The [workflow](src/mocks/demo.ts) clears the reason and resets the count; the remaining log contains only stock movements. Preserve the previous attempt separately. Extend the existing retest test to verify the first failure survives a successful retry without consuming another screen. This protects the [H2 requirement](TEST-PLAN.md).
3. **CR-03 · Arrival is enough to install a screen.** Mark arrived, change the hash to `#part` without recording intake, then select **Record installed screen**. [Intake](src/pages/technician/Intake.tsx) only changes the URL; the workflow consumes stock and starts testing. Record intake in job state. Verify both the direct route and the installation action are blocked until intake, then consume exactly once.
4. **CR-04 · Calendar bypasses owner review.** Submit a priced request, open Owner → [Calendar](src/pages/owner/Calendar.tsx) directly and send the offer. The customer receives the changed price and a screen is reserved without reviewing it or [assigning Alex](src/pages/owner/Assignment.tsx). Require explicit approval of the current quote and assignment before holding stock, whether from Calendar or the guided flow. Check that a skipped step leaves the request and stock unchanged.

### Medium — screens disagree with the job

5. **CR-05 · An unsubmitted draft appears as a request.** Add the parking note without submitting. In the [owner queue](src/pages/owner/RequestQueue.tsx), select **Needs a quote · 0**. [Request details](src/pages/owner/RequestDetails.tsx) displays the draft photo and note. Show an empty state both there and on direct `#job` access until submission. This is a sample-data visibility issue, not evidence of a live data leak.
6. **CR-06 · Released visits still look occupied.** Cancel a confirmed visit before dispatch. [Calendar](src/pages/owner/Calendar.tsx) still lists the visit as “refund” with both travel blocks, although inventory shows the unit is free. Derive occupancy from reservation state. Verify cancellation, expiry and late payment show a free slot without travel blocks; preserve the unrelated visit.
7. **CR-07 · Rescheduling repeats an unavailable time.** Request Thursday, receive an offer saying Thursday is unavailable, then request another time. Both [Checkout](src/pages/customer/Checkout.tsx) and the [workflow](src/mocks/demo.ts) force Thursday and release the hold. Validate a different selected window before release. Test both original windows and ensure backing out keeps the existing hold.

### Low — single-visit demo navigation

8. **CR-08 · Get an estimate opens a completed visit.** From Service history, choose All services → Get an estimate. [App](src/App.tsx) sends every non-draft visit to the account. Label the action for the actual destination or offer an explicit new sample after completion. Verify that starting a new visit never silently discards an active one.

## Maintainability notes

- [Home](src/pages/Home.tsx) uses list position zero to identify phone repair for badges, previews and clicks. Moving another service to the top would make it open the phone flow. Give each [service](src/data) a stable ID and explicit availability before changing the directory. Check that reordering leaves only phone repair bookable.
- Routes are free-form strings in [navigation](src/navigation.ts), and owner pages are listed again in [Owner](src/pages/owner/Owner.tsx). When adding the admin settings screen, derive valid paths and role membership from one typed route list so a missing registration cannot silently fall through to the customer account.

## How to review the next change

- Pick one behavior and trace the page action, job transition and result in the other roles. Keep business rules in the workflow, not in URLs or duplicated button conditions. Keep reusable controls separate from role pages.
- Reproduce the failure first. Record the expected result and the risk it prevents. Extend an existing test where possible; do not add snapshots or arbitrary coverage targets.
- Review the diff, run `npm test`, `npm run lint` and `npm run build`, and repeat the affected browser path. Record the fix commit and verification beside the finding before closing it.
- Keep fixes in small commits. After the workflow review, continue [Phase 3A](TEST-PLAN.md) with one-van scheduling and inventory (S1–S2, I1–I5). Review remaining cases and commit approved failing acceptance tests before production backend work.
