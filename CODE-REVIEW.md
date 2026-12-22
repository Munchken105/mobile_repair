# MendMile module reviews and bug log

**7 fixed · 2 open.** Scope: the single-visit frontend demo. First review: `c6a8a7f`. No backend, persistent records or live payments are covered here.

## Review order

| Module | Status | Next check |
| --- | --- | --- |
| [Technician](src/pages/technician) and [workflow](src/mocks/demo.ts) | CR-01–03 and CR-09 verified | Keep the intake → retest → witness path working across roles. |
| [Owner](src/pages/owner) | CR-04–06 verified | Keep van availability and stock consistent when rescheduling. |
| [Customer](src/pages/customer) | CR-07 open, next | Try both starting windows. Then review payment exceptions, photo removal and account recovery. |
| [App shell](src/App.tsx) and [navigation](src/navigation.ts) | CR-08 open | Check Back, refresh and invalid links at role boundaries. |
| [Shared components](src/components), [home](src/pages/Home.tsx), [catalog](src/data) and [styles](src/styles) | Responsive and inactive-service smoke checks passed | Check full keyboard navigation and selection announcements. Keep booking eligibility independent of catalog sort order. |

## Fixed and verified

The [workflow tests](tests/demo.test.ts) check state changes. The [technician](tests/browser/handoff.test.ts) and [owner](tests/browser/owner.test.ts) walkthroughs check what users can see and do through real clicks and direct links. Regression commits: `53dc6f9`, `83c19d5` and `bfceb64`. Each failed for the recorded reason before the fix.

| ID · priority | Reproduction and intended result | What the test protects | Fix |
| --- | --- | --- | --- |
| CR-01 · High · Skipped check | Double-click **Passed** on check 1. Stop on check 2, not 3. Reject repeated results, including a pass from an earlier attempt. | Prevent a check being certified without a demonstration. Browser covers gestures; workflow covers replay. | `feb5645` |
| CR-02 · High · Lost failure | Fail the second check, correct it and retest. Restart at zero and keep the previous result and reason after completion. | Extended the existing retest case to protect [H2](TEST-PLAN.md) and ensure the part is consumed once. | `38c55d2` |
| CR-03 · High · Missing intake | After arrival open `#part` directly. Show intake and reject installation until the intake is recorded. | The browser checks the screen; the workflow protects the reserved unit even if navigation is bypassed. | `ce31db7` |
| CR-09 · High · Unintended quarantine | Double-click **Record intake and continue**. Stay on part verification instead of applying the second click to **Quarantine damaged unit**. | One extra assertion in the same walkthrough protects stock and prevents an unintended pause. | `feb5645` |
| CR-04 · High · Owner review bypass | Open Calendar immediately after submitting. Only quote approval followed by assignment may enable sending the offer. Start review again on a changed request. | Stops a direct action or reused approval from reserving the last display. The browser also verifies the proposed route is not a hold. | `32a9c7d` |
| CR-05 · Medium · Draft exposure | Add a parking note and open Needs a quote → #job. Hide the address, photo and note until the customer submits. | The same walkthrough checks visibility before and after submission, protecting both privacy and legitimate owner access. | `5b25c9d` |
| CR-06 · Medium · Stale van blocks | Cancel a booked visit, expire an offer or receive late payment. Release the visit and both travel blocks, preserving #1044. | One browser case with three inputs checks that the [van schedule](src/mocks/vanSchedule.ts) frees only the affected time. | `e8d9d0f` |

Verification: eight workflow tests, three browser tests, formatting, lint and build passed. Checked owner direct links and proposed versus held routes at 390 and 1440 px. The previous technician pass also verified double-clicks, a mobile double-tap, and retained failure history through claim review.

## Open bugs and planned regression checks

### Medium — screens disagree with the job

7. **CR-07 · Rescheduling repeats an unavailable time.** Request Thursday, receive an offer saying Thursday is unavailable, then request another time. Both [Checkout](src/pages/customer/Checkout.tsx) and the [workflow](src/mocks/demo.ts) force Thursday and release the hold. Validate a different selected window before release. Test both original windows and ensure backing out keeps the existing hold.

### Low — single-visit demo navigation

8. **CR-08 · Get an estimate opens a completed visit.** From Service history, choose All services → Get an estimate. [App](src/App.tsx) sends every non-draft visit to the account. Label the action for the actual destination or offer an explicit new sample after completion. Verify that starting a new visit never silently discards an active one.

## Maintainability notes

- [Home](src/pages/Home.tsx) uses list position zero to identify phone repair for badges, previews and clicks. Moving another service to the top would make it open the phone flow. Give each [service](src/data) a stable ID and explicit availability before changing the directory. Check that reordering leaves only phone repair bookable.
- Routes are free-form strings in [navigation](src/navigation.ts), and owner pages are listed again in [Owner](src/pages/owner/Owner.tsx). When adding the admin settings screen, derive valid paths and role membership from one typed route list so a missing registration cannot silently fall through to the customer account.

## How to review the next change

- Pick one behavior and trace the page action, job transition and result in the other roles. Keep business rules in the workflow, not in URLs or duplicated button conditions. Keep reusable controls separate from role pages.
- Log new bugs under a stable CR ID with priority, reproduction, expected result and the risk. Link related symptoms to the same ID when they have the same cause.
- Reproduce the failure before fixing it. Extend an existing test or add one focused case per distinct risk. Use data variants for equivalent inputs, not duplicate tests. Capture the edge case that would bypass the rule.
- Review the diff, run `npm test`, `npm run test:browser`, `npm run lint` and `npm run build`, and repeat the affected browser path. Record the fix commit and verification before moving a bug to the fixed list.
- Keep fixes in small commits. After the workflow review, continue [Phase 3A](TEST-PLAN.md) with one-van scheduling and inventory (S1–S2, I1–I5). Review remaining cases and commit approved failing acceptance tests before production backend work.
