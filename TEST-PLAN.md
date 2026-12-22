# Launch test plan — before backend implementation

Payment scenarios approved for planning; remaining launch cases are still under review. No backend tests have been executed. Approve the complete launch set before writing backend code. See [project phases](./PLAN.md) and [service controls](./SERVICE.md).

## Payment review

**Selected: Option A — full payment before dispatch.** Authorization alone, a deposit or a checkout redirect cannot release the van. This is a product decision, not legal clearance. Complete the [New York review](./PLAN.md#new-york-launch-checks) before implementing collection.

Keep P1–P5 and add P9–P10. Preserve the review IDs but do not create duplicate tests: P6 (late payment) belongs to S2, P7 (technician refund attempt) to A1 and P8 (provider outage) to P3. Approval of these payment scenarios does not settle unrelated scheduling or access rules.

## Review in Figma and the mock UI

| ID | Action | Expected result | Why it matters |
| --- | --- | --- | --- |
| UI1 | Open the service picker on desktop and phone. Choose Phone repair; compare with a future trade. | Phone repair leads to coverage and estimate. Unavailable trades cannot start a booking. | Customers shouldn't mistake a preview for a service they can buy. One walkthrough covers all inactive cards. |
| UI2 | Open a shared demo link directly at checkout and finish a sample visit. In the coded prototype, inspect network requests and resulting records. | Demo status is clear without seeing the homepage. No real customer information is submitted, no live charge or booking occurs, and no messages or dispatch are triggered. | A visitor can bypass the homepage disclaimer. A convincing prototype must not accidentally operate a real service. |
| UI3 | Add a sample damage photo, remove it, then simulate a failed replacement and continue without it. | Preview shows only current selections. Offer retry or skip without losing the model or issue. No removed image appears in the submitted example. | A broken camera or weak connection must not stop a request or attach a photo the customer removed. |

## Booking and pricing review

Selected: automatic estimates with owner review (1C), free travel followed by distance pricing (2C), owner-reviewed exceptions with custom travel fees (3B), and owner-only pricing and discounts (4A). Keep B1–B5 for review. Use B3 for distance variants and A1 for permissions rather than duplicating tests. Configure sample distances independently of live service boundaries.

## Proposed backend acceptance cases

Use synthetic data. A row with several equivalent inputs uses one shared test with data variants. No tests for plumbing, electrical or other future workflows.

| ID | Setup and action | Expected result | Specific failure prevented |
| --- | --- | --- | --- |
| B1 | Request a currently priced repair in Queens. Owner reviews the automatic estimate, changes the price and time and applies a discount. | Preserve both versions, itemize travel and discount, and explain the differences. Require customer acceptance of the revised quote and verified full payment before confirmation. | Prevents a preliminary estimate becoming a booking or an unapproved charge. |
| B2 | Enter a phone not in the price list. | Preserve the model and issue for manual review, without checkout or a made-up price. | Rejecting valid all-brand requests or selling an unavailable repair. |
| B3 | Test driving distances below, at and just above the free threshold, at the standard limit and beyond it. Try owner approval and refusal outside the area, then a routing outage. | Free through the threshold; charge only for excess distance through the standard limit. Beyond it, require owner review. An approved custom fee replaces the standard fee and needs customer acceptance. Declined, unconfirmed or restricted locations cannot pay or book. | Prevents boundary errors, stacked fees and treating a failed route lookup as free travel or a permanent rejection. |
| B3 settings variant | Preview 5, 10, 15 and 16 miles. Add a sample toll. Save a rate of $3 per mile and repeat the 10-mile quote. Try a negative rate and a free distance above the limit. | Initial fees are $0, $12.50, $25 and manual review respectively. Show tolls separately. New 10-mile estimates show $15 before tolls; issued quotes retain their price. Invalid edits leave saved settings intact. | Catches hardcoded rates, double-counted tolls and unexpected changes to quotes already sent. |
| B4 | Quote the same taxable repair at verified Queens and Long Island addresses in different tax jurisdictions. | Quote and receipt match independently verified address-specific tax for the service date. | Applying one city rate across jurisdiction lines. |
| B5 | Request a catalog-priced iPhone 6 screen with zero available units. Try both owner decisions. | Keep the request for sourcing review. Declining explains the decision without sending a quote. Accepting sends an itemized estimate and delivery outlook for customer approval. Neither decision alone orders a part, charges the customer or confirms a visit. | A known price does not mean the part is available. B2 covers missing prices, not missing stock. |
| S1 | Two technicians compete for the same van. Try overlapping holds, then visits too close for travel and finally a feasible gap. | At most one conflicting hold succeeds, including concurrent requests. The feasible visit succeeds. | Double-booking the only van even when different staff are available. |
| S2 | The hold expires, another job takes the slot and the first payment arrives late. | Preserve the new booking, flag late funds once for refund or agreed rebooking, no old dispatch. | Losing money or promising one visit to two people. |
| A1 | Another customer or unassigned technician opens or edits a job. An assigned technician attempts to change pricing, edit travel settings or set a travel fee, approve a discount or issue a refund. Compare with authorized owner actions. | Reject unauthorized reads and writes on the server. Only the owner can make financial changes under the applicable controls. Assigned staff can record progress and request review. | Protects home addresses and prevents unauthorized discounts, charges or refunds even if someone bypasses the UI. |
| P1 | Alter the total or currency, or submit an expired or superseded quote. | Reject mismatches and stale approvals before checkout. Use only the current accepted server price and currency. | Underpayment or charging a price the customer never accepted. |
| P2 | Attempt dispatch with a redirect, invalid signature, decline, authorization only, partial capture or unrelated payment. Then provide matching verified capture. | No manual override. Only independently verified full capture matching customer, job, quote, amount and currency satisfies the payment check. Other dispatch checks still apply. | False proof of payment or sending the van for a deposit. |
| P3 | Double-click Pay, close the tab and replay notifications. Simulate an outage after capture but before acknowledgment, then recover the lost result. | While uncertain, show “Checking payment — don’t pay again” and block dispatch. Reconcile the original attempt after recovery. With a valid hold, produce one charge, booking and receipt; otherwise follow S2. | Duplicate charges or a stranded customer when the provider is unreachable. |
| P4 | Cancel, dispute or start refunding a paid job. Replay an older success before departure. | Notify the owner, preserve the newer block and deny departure when eligibility is rechecked immediately before dispatch. | Stale payment information releasing the van. |
| P5 | Try without owner reauthentication, then submit an authorized refund twice. Exercise both success and failure outcomes. | Require owner reauthentication and a reason. Record actor, time and outcome. Refund only to the original method; pending plus completed refunds cannot exceed capture. No duplicate payout; flag failure. | Unauthorized or duplicate refunds and false promises of repayment. |
| P9 | Open a dispute on a completed repair. Include another customer’s records and a variant with missing handoff evidence. | Alert the owner to the deadline. Retrieve only the disputed job’s accepted quote, terms, receipt, work and part record, customer response, technician witness record and relevant messages. Flag gaps. | Missing the response deadline, overstating proof or exposing another customer’s data. |
| P10 | Run daily reconciliation twice with matched records, a provider-only capture, an internal-only refund and a mismatched amount or currency. | Match both directions by transaction and job. Surface each unexplained difference once for owner review, leave matches alone and issue no charges or refunds. | Silent financial discrepancies that a retry of one checkout in P3 cannot detect. |
| R1 | Technician discovers additional work on site. Customer declines or accepts the revision. | No extra work or charge without explicit approval. On acceptance settle only the approved difference. | Treating the original agreement as unlimited consent. |
| H1 | Customer inspects the returned phone and tests the repair in front of the technician. | Normal completion requires customer confirmation and technician witness. Save checks, time and a customer copy. | A technician signing off their own work without the customer's check. |
| H2 | Customer finds a dead touch zone, declines or cannot test. | Return phone, record reason and block normal completion. A witnessed retest can resolve it without erasing the first result. | Recording a false pass or pressuring a customer to sign. |
| H3 | Customer reports a suspected faulty replacement part after passing handoff. | Open review linked to the installed part. Do not reject because of handoff or an invented deadline. | Missing intermittent defects and defeating the stated exception. |

## Van inventory — proposed launch cases

Review these alongside the [stock workflow](./PLAN.md#inventory-tracking). Use the existing S1/S2 scheduling setup for the first two checks, not a second copy of the entire booking flow.

| ID | Setup and action | Expected result | Specific failure prevented |
| --- | --- | --- | --- |
| I1 | Two non-overlapping jobs compete for the last compatible screen. A similar but incompatible SKU is also on hand. | Exactly one reservation succeeds. The other request waits for parts, not checkout. | Scheduling alone won't catch selling the same screen twice or substituting the wrong model. |
| I2 | Confirm a held part, change the appointment, then cancel twice. Also exercise the release path on offer expiry. | One hold survives confirmation and rescheduling; unused stock returns once. Late payment cannot reclaim a reallocated unit. | Leaked holds hide stock; repeated release invents stock. |
| I3 | Assigned technician submits the same installation twice, then a customer reports a faulty part. | Consume once, preserve the job and lot link, and exclude the returned unit from availability until inspection. | A retried submission or failed handoff must not corrupt the count or put a bad part back in service. |
| I4 | Reach the configured low-stock threshold, then record a restock and a correction. Try the same correction as an unauthorized technician. | Alert reflects available units; only authorized adjustments succeed, with actor, time and reason preserved. | Prevents silent shrinkage and missed reorders. |
| I5 | Start with an authorized special order linked to a job. Check availability in transit, on receipt of the wrong variant, then on receipt of the correct screen. | Neither an inbound nor a mismatched screen can satisfy the job. Allocate the verified unit once to the intended request; another job cannot claim it. Check scheduling separately. | Prevents promising an undelivered part or selling a customer’s special order to someone else. |

### Special-order payment — proposed acceptance case

| ID | Setup and action | Expected result | Specific failure prevented |
| --- | --- | --- | --- |
| P11 | Customer accepts an iPhone 6 estimate with a $60 part. Try pending, failed and verified upfront payments. After correct receipt and allocation, accept a $150 final total. Replay each payment notification. | Only verified $60 capture enables one supplier purchase, never a booking or dispatch. Credit $60 once; collect only $90. Confirm once with a valid slot and $150 verified across both payments. A pending balance blocks dispatch. | Prevents ordering on an unpaid promise, charging twice for the part or dispatching after only the first payment. |

Amounts are illustrative. [Special-order payment and cancellation policies](./PLAN.md#special-order-review) are selected; B5, I5 and P11 remain for test review. B5 covers owner decisions, I5 covers physical receipt and P11 covers the two-stage balance. Reuse P3 for retries per stage, P5 for refund limits per capture, P10 for reconciliation by stage and C3 for cancellation outcomes.

Home technology stays covered by UI1 as an inactive preview. Add installation-specific cases only after the scope and legal requirements are confirmed.

## Conditional cases — keep only if the feature ships

| ID | Setup and action | Expected result | Why it matters |
| --- | --- | --- | --- |
| C1 | Use email recovery on another device, then reuse the link. | First valid use restores access without the broken phone; replay fails. | Prevents customer lockout and link reuse. |
| C2 | A requested replacement slot gets taken during rescheduling. | Retain original booking and payment. | A failed move must not cost a customer the visit. |
| C3 | Cancel before dispatch. Vary the cancellation reason, supplier order status and documented net loss using the examples below. | Block dispatch and further purchasing, release unused holds, and initiate the correct refund across original payments exactly once. Show the calculation and actual status. | P4 and P5 cover dispatch and refund integrity, not whether cancellation triggers the correct repayment. |
| C4 | If Nassau is enabled and an applicable cancellation period restricts early work, request a same-day visit without the required documentation. | Show the required notice and prevent early work. Permit work once the confirmed waiting period ends or a valid exception is documented. | A free calendar slot and successful payment alone may not authorize the repair. Finalize this case only after the [local review](./PLAN.md#new-york-launch-checks). |
| C5 | If live uploads ship, open an attached photo as the submitting customer, owner, assigned technician and an unrelated account. Reassign the job and retry as the former technician. | Only currently authorized people can retrieve the image, including through a direct link. | A private job page alone does not protect a photograph shared by URL. |

### C3 — cancellation examples

Use one parameterized case. The deduction-enabled example is a hypothetical fixture, not legal clearance.

| Scenario | Paid | Expected refund | Why |
| --- | ---: | ---: | --- |
| Ordinary repair, proposed full-refund policy | $150 | $150 | Special-order deductions must not affect ordinary visits. |
| Customer cancels before supplier purchase | $60 | $60 | Payment alone does not establish an order cost. |
| Customer cancels after purchase; $20 documented loss less $8 supplier credit, deduction explicitly permitted | $150 across both payments | $138 | Deduct only the $12 net loss, not the full part price or gross cost. |
| Customer cancels after purchase; loss fully recoverable, unsupported or not legally cleared | $60 | $60 | No unverified deduction or automatic forfeiture. |
| Company cancels or supplier cannot deliver, even with a documented loss | $150 across both payments | $150 | The customer does not bear our fulfillment failure. |

## Review before coding

- Apply verified full capture to B1 and P2–P4. For R1, require separate approval and settlement of any increase before additional work. Do not build a parallel authorization-first path.
- Use confirmed service boundaries, tax fixtures, travel buffers and hold duration for B3–S2. Use a controlled clock. H3 has no duration until the owner decides.
- Write the approved executable tests against agreed contracts first, verify meaningful failures and commit separately. Then implement, rerun, review and commit. A broken environment is not a meaningful failure.
- Use rule tests for calculations, API tests for permissions, database transactions for concurrency and a provider sandbox for payment integration. Reuse B1 → P2 → H1 as one cross-role walkthrough. Skip per-model duplicates, cosmetic snapshots, framework internals and arbitrary coverage quotas.
