# Launch test plan — before backend implementation

Draft for review, not executed. For each ID, **keep, merge, defer or drop** based on the failure it prevents. Approve the launch set before writing backend code. See [project phases](./PLAN.md) and [service controls](./SERVICE.md).

## Review in Figma and the mock UI

| ID | Action | Expected result | Why it matters |
| --- | --- | --- | --- |
| UI1 | Open the service picker on desktop and phone. Choose Phone repair; compare with a future trade. | Phone repair leads to coverage and estimate. Unavailable trades cannot start a booking. | Customers shouldn't mistake a preview for a service they can buy. One walkthrough covers all inactive cards. |
| UI2 | Open a shared demo link directly at checkout and finish a sample visit. In the coded prototype, inspect network requests and resulting records. | Demo status is clear without seeing the homepage. No real customer information is submitted, no live charge or booking occurs, and no messages or dispatch are triggered. | A visitor can bypass the homepage disclaimer. A convincing prototype must not accidentally operate a real service. |
| UI3 | Add a sample damage photo, remove it, then simulate a failed replacement and continue without it. | Preview shows only current selections. Offer retry or skip without losing the model or issue. No removed image appears in the submitted example. | A broken camera or weak connection must not stop a request or attach a photo the customer removed. |

## Proposed backend acceptance cases

Use synthetic data. A row with several equivalent inputs uses one shared test with data variants. No tests for plumbing, electrical or other future workflows.

| ID | Setup and action | Expected result | Specific failure prevented |
| --- | --- | --- | --- |
| B1 | Request a priced repair in Queens. Owner changes the price and time. | Show both changes, keep the job unconfirmed until written approval and the agreed payment condition. | A request mistaken for a booking or a price change without consent. |
| B2 | Enter a phone not in the price list. | Preserve the model and issue for manual review, without checkout or a made-up price. | Rejecting valid all-brand requests or selling an unavailable repair. |
| B3 | Check addresses inside and outside the agreed boundary, then simulate routing failure. | Inside can proceed; outside cannot auto-book; unknown goes to review without payment. | Sending the only van too far or rejecting customers during a maps outage. |
| B4 | Quote the same taxable repair at verified Queens and Long Island addresses in different tax jurisdictions. | Quote and receipt match independently verified address-specific tax for the service date. | Applying one city rate across jurisdiction lines. |
| S1 | Two technicians compete for the same van. Try overlapping holds, then visits too close for travel and finally a feasible gap. | At most one conflicting hold succeeds, including concurrent requests. The feasible visit succeeds. | Double-booking the only van even when different staff are available. |
| S2 | The hold expires, another job takes the slot and the first payment arrives late. | Preserve the new booking, flag late funds once for refund or agreed rebooking, no old dispatch. | Losing money or promising one visit to two people. |
| A1 | Another customer or unassigned technician opens or edits a job; an assigned technician attempts a price change or refund. | No unauthorized data or changes. Assigned staff can still record permitted progress. | Exposure of home addresses and unauthorized financial actions. |
| P1 | Alter the checkout total or submit a superseded quote. | Only the current accepted server amount and currency can be charged. Reject stale approval. | Underpayment or charging a price the customer never accepted. |
| P2 | Try dispatch after a redirect alone, invalid signature, decline or payment for a different job. Then send matching verified proof. | Reject each invalid attempt; advance only on matching provider evidence under the approved payment rule. | Treating an unrelated or failed payment as valid. |
| P3 | Double-click pay, close the tab and retry the provider notification. Repeat with a lost event recovered by reconciliation. | One charge, booking and receipt. No second payment prompt while checking. | Duplicate charges or a stranded paying customer on a weak connection. |
| P4 | Cancel, dispute or begin refunding a paid job. Replay an older success event before dispatch. | Newer block remains; departure denied. | Sending the van based on stale payment information. |
| P5 | Retry a pending refund, then receive success or failure. | No duplicate payout; pending plus refunded funds never exceed capture. Show actual outcome and flag failure. | Refunding twice or claiming money was returned when it wasn't. |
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

Home technology stays covered by UI1 as an inactive preview. Add installation-specific cases only after the scope and legal requirements are confirmed.

## Conditional cases — keep only if the feature ships

| ID | Setup and action | Expected result | Why it matters |
| --- | --- | --- | --- |
| C1 | Use email recovery on another device, then reuse the link. | First valid use restores access without the broken phone; replay fails. | Prevents customer lockout and link reuse. |
| C2 | A requested replacement slot gets taken during rescheduling. | Retain original booking and payment. | A failed move must not cost a customer the visit. |
| C3 | Cancel before departure under the proposed full-refund policy. | Release capacity and initiate one refund or release an uncaptured hold. | P4 and P5 don't verify that cancellation actually triggers repayment. |
| C4 | If Nassau is enabled and an applicable cancellation period restricts early work, request a same-day visit without the required documentation. | Show the required notice and prevent early work. Permit work once the confirmed waiting period ends or a valid exception is documented. | A free calendar slot and successful payment alone may not authorize the repair. Finalize this case only after the [local review](./PLAN.md#new-york-launch-checks). |
| C5 | If live uploads ship, open an attached photo as the submitting customer, owner, assigned technician and an unrelated account. Reassign the job and retry as the former technician. | Only currently authorized people can retrieve the image, including through a direct link. | A private job page alone does not protect a photograph shared by URL. |

## Review before coding

- Confirm collection timing for B1, P2–P4 and R1. For prepayment, authorization alone cannot release the van; require full capture. If authorization-first is selected instead, test expiry before departure and capture after work. A hold is never labeled paid. Test only the approved flow.
- Use confirmed service boundaries, tax fixtures, travel buffers and hold duration for B3–S2. Use a controlled clock. H3 has no duration until the owner decides.
- Write the approved executable tests against agreed contracts first, verify meaningful failures and commit separately. Then implement, rerun, review and commit. A broken environment is not a meaningful failure.
- Use rule tests for calculations, API tests for permissions, database transactions for concurrency and a provider sandbox for payment integration. Reuse B1 → P2 → H1 as one cross-role walkthrough. Skip per-model duplicates, cosmetic snapshots, framework internals and arbitrary coverage quotas.
