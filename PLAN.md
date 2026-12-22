# Mobile phone repair van — web app plan

Status: Phase 2 — frontend prototype. Figma 1B.1 approved for UI implementation. Review each phase together before starting the next. Items marked proposed are recommendations, not approved business rules.

## Decisions so far

- The van travels to the customer. Start with phone repairs and a responsive website. Keep a future mobile app in mind.
- Launch in New York City with **one van**, focusing on Queens and Long Island, NY. These are priority areas, not a promise of coverage for every address. Display appointment times in New York local time.
- Accept requests for **all phone brands and models**. If a model isn't listed, allow free text and manual review. Accepting a request does not guarantee a part is available.
- Design direction: **modern and colourful**. Keep the iPhone-style icons on indigo with soft blue, violet and teal gradients. Use clean type and a mint action. No rainbow ribbons, confetti or sparkles. See the [design handoff](./FIGMA.md#resume-here).
- Use placeholders for the business name, branding assets, sample pricing, service boundaries and demo job details. Keep unresolved policies visibly marked as drafts, not customer promises.
- The homepage is a service picker inspired by the owner's sketch. Mobile phone repair is the only launch service. The other categories are future options, not launch commitments.
- **Pricing (1C):** Estimate known, currently priced repairs automatically. The owner reviews each request and can adjust the final quote. Unlisted models or missing prices go to manual review. Preserve revisions and explain changes before customer acceptance.
- **Travel (2C):** Use driving distance. Travel is free through a configured threshold; charge for the additional distance within the standard service area. Show travel as a separate line before payment, including when it is free.
- **Outside area (3B):** Beyond the standard driving limit, allow a review request, not automatic booking. The owner can decline or approve an eligible location with a custom travel fee instead of the standard fee. No payment until coverage is confirmed and the customer accepts the quote. Owner approval cannot override territorial restrictions.
- **Authority (4A):** Only the owner may change prices, set travel charges or approve discounts. Technicians can flag additional work for review, not change the price.
- Customers request preferred times, not instant bookings. They use an account to review the final quote and track their jobs. **Selected: full payment before dispatch (Option A).** Verify capture of the entire accepted quote before releasing the van. See the [approved payment cases](./TEST-PLAN.md#payment-review). New York review is still required before implementing collection.
- The dashboard serves an owner and technicians. Plan for assignment and separate permissions.
- Track repair parts in the van against individual jobs. See [inventory tracking](#inventory-tracking).
- Include **Home technology** as a future category, starting with camera installation. Phone repair remains the only bookable launch service.
- At handback, the customer must visually inspect the phone and personally test the repair in front of the technician. Technician-only checks cannot substitute for this.
- Business intent: no additional voluntary post-service warranty except for a clearly defective replacement part. **Coverage duration: OPEN — owner will decide later.** No default duration, claim cutoff or automatic rejection. Preserve mandatory rights. Exact terms and remedies need local review before publication.

See [payment controls and handoff checklist](./SERVICE.md) and the [test-first plan](./TEST-PLAN.md).

### New York launch checks

**Review at each release, not just before the first payment.** Sources checked December 21, 2026. These are planning checks, not legal clearance. Unchecked items are open. Recheck current rules when the service, territory, collection of data or payment flow changes.

#### Before sharing a public prototype

- [ ] **Make the demo unmistakable.** Show “Prototype — no real bookings or payments” on every entry path, including shared links. Use “Try a sample repair” and “Simulate payment.” Mark every amount, appointment and receipt as an example. No live service offers, fabricated license numbers, guaranteed arrival times or warranty promises. Keep future trades clearly unavailable.
- [ ] **Run a demo-only walkthrough.** Use fictional customers, preset addresses and simulated checkout. Verify that direct links and finish buttons cannot create a real account, send a message, collect card details, book the van or dispatch anyone. Check network requests, logs and analytics for personal form data. A waitlist or contact form collecting real details needs a separate privacy review.
- [ ] **Review public copy before publishing.** A demo label is not a legal exemption. If the page promotes a real business, solicits repairs or takes requests, complete the relevant advertising and licensing checks below first, even without checkout. If still unclear, use a private design review instead of public promotion.

#### Before advertising or accepting real requests in each area

| Area | Review and evidence to record |
| --- | --- |
| Queens / NYC | [NYC definitions](https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCadmin/0-0-0-219220) include telephones. Verify the [DCWP electronics license](https://www.nyc.gov/site/dca/businesses/license-checklist-electronics.page) for the business and how a van satisfies location and posting rules. Match public copy, van signage and receipts to the [inspection checklist](https://www.nyc.gov/assets/dca/downloads/pdf/businesses/DCWPInspectionChecklist-Electronics.pdf) and [advertising rule](https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCrules/0-0-0-17089). Include required license identification, distinguish coverage from a storefront, and omit warranty claims until terms are settled. |
| Nassau County | [County code §§21-28.1–2 and 21-28.10](https://www.nassaucountyny.gov/DocumentCenter/View/53074/Nassau-County-Administrative-Code?bidId=) includes telephones and advertising or accepting requests. Verify [county licensing](https://www.nassaucountyny.gov/1563/Licensing-Registrations) separately. Check the licensed business name, number and all price and warranty disclosures against the [service dealer regulations](https://www.nassaucountyny.gov/DocumentCenter/View/4141). Do not assume NYC approval carries over. |
| Suffolk County and other municipalities, if included | Confirm exact towns served, county and local licensing, where the van may operate, and advertising rules before enabling them. No Suffolk coverage is assumed. A short driving distance alone does not establish permission to operate. |

#### Before a live pilot, including a small test with real customers

- [ ] **Estimate, consent and payment:** provide a written estimate and record authorization before work or changes. [NYC rule 2-251](https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCrules/0-0-0-17075) prohibits charges for repairs not made or parts not replaced. Confirm with DCWP or local counsel how prepayment applies to the van and whether [premises](https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCrules/0-0-0-156416) or [home](https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCrules/0-0-0-156417) disclosures apply. Full prepayment is selected for planning, not cleared for launch. If the review requires different timing, revisit the policy and affected tests before implementation.
- [ ] **Nassau scheduling and cancellation:** the county sources above describe written signed agreements and changes, cancellation through midnight of the third business day, required notices and restrictions on starting early. Verify how online acceptance, van visits, notice delivery and any immediate-repair exception apply. Do not promise same-day service or treat a standard checkout checkbox as the separate signed statement described in the regulations. Apply required rights even after dispatch.
- [ ] **Taxes:** for taxable sales or services, [NY registration instructions](https://www.tax.ny.gov/pdf/current_forms/st/dtf17i.pdf) require applying for a Certificate of Authority at least 20 days in advance. Verify authorization before selling, then check the quote and receipt against the applicable [address-specific tax rate](https://www.tax.ny.gov/bus/st/rates.htm).
- [ ] **Data:** before real accounts or customer records, document what is collected, access, deletion periods, incident response and safeguards for covered private information under the [NY SHIELD Act](https://ag.ny.gov/resources/organizations/data-breach-reporting/shield-act). Never request a phone unlock code in the app.
- [ ] **Handoff:** verify invoice, parts-return and safe battery handling procedures. Provide the required notices and a customer copy. Document observed results, not a liability waiver. Keep defective-part duration open until reviewed and agreed. Do not deny statutory remedies based on a passing test.

**Release record:** for each applicable item, record the area, source and date rechecked, decision, reviewer, evidence reference and affected screen or test. Keep sensitive documents outside Git. Leave an unverified area or action disabled rather than blocking unrelated prototype work.

## Proposed booking flow

1. Customer checks coverage, picks a phone and repair, and sees an itemized estimate when pricing and distance are known. Distinguish an estimate from the final charge. Offer manual review for missing prices, uncertain routes or out-of-area requests; never present an unknown fee as free.
2. Customer signs in or registers, confirms the service address and contact details, selects preferred windows, and submits. Show “Request received — not booked yet.” Preserve entered details through sign-in.
3. Owner checks parts, repair duration, technician availability, and travel between jobs. If stock is missing, follow [special-order review](#special-order-review) before offering a time. Otherwise offer a specific arrival window with an itemized final quote, or propose another time. Explain any change from the estimate.
4. Temporarily hold capacity for the offer. Show the expiry time, total, cancellation terms, and actions to accept and pay, request another time, or decline. Release expired holds. Agree on hold duration and late-payment handling before implementing checkout.
5. Confirm the booking only after verified payment and a valid reservation. Show pending payment separately; never ask a customer to pay twice while verification is pending. Flag late payments without capacity for owner resolution, not dispatch.
6. Assigned technician sees the visit, updates progress, and records the outcome. Customer sees status and receipt, not internal notes. If the work changes, pause for a revised quote and explicit approval before extra work or charges.
7. Technician returns the phone for in-person inspection and testing. Customer confirms the actual checks or reports an issue. Only a successful witnessed handoff permits normal completion. Send the customer a copy and provide a way to report a suspected part defect.

Keep requests, appointments, and money distinct. For example, a cancelled visit may still have a pending refund. Prevent overlapping bookings for the same technician or van, including travel time.

## Phase 1 — Figma design and review

Use the [Figma work tracker](./FIGMA.md) as the index for pages 00–09, frame IDs, review decisions and the next task. Start with wireframes before styling.

### Homepage — “What do you need help with?”

Keep the original sketch's service order, but present each service like an app on a phone home screen. The table below is the original category inventory, not the current column layout or a list of live services.

| Left | Center | Right |
| --- | --- | --- |
| **Phone repair — We come to you** | Plumbing | Electrical |
| Garage door repair | Home improvement / handyman | Roofing |
| Computer & IT | Moving services | Concrete services |
| Excavation | Exterminator / pest control | Home technology |

The twelfth slot now previews home technology. Keep it separate from computer support, electrical work and general home improvement.

**Selected layout: Option A — service directory**

- **Mobile:** Keep the four-column home-screen grid and estimate dock. Fill the last slot with a locked Home tech icon. No other service can be booked.
- **Desktop:** Combine a phone-repair hero, illustrated van and skyline with an interactive service directory, three-step explanation, illustrative coverage map and footer. Preview future services without promising availability. Retain the earlier desktop grid for comparison.
- **Interaction:** Phone repair → check coverage → identify phone and issue → optional damage photos → estimate or manual review → request a visit. A direct phone-repair link skips the picker. No extra category step for returning phone customers.
- **Scope:** Keep category labels and availability separate from phone-specific questions. No plumbing or electrical forms, trade pricing, contractor onboarding, multi-trade dispatch or payments in the first release. When another service launches, define its questions, permissions, qualifications and tests then.
- **Brand:** Use a service-neutral parent name and “Phone repair at your door” as the phone category's description, not a permanent promise for every category. The name remains undecided.

### Home technology — future service

- Camera installation is the first requested offering. Related candidates: video doorbells, Wi-Fi and mesh networks, smart lighting, hubs and TV setup. Decide which devices and installation types to support before advertising them. No credentials, camera feeds or real installation requests in the prototype.
- Proposed visit: confirm equipment ownership, mounting permission, indoor/outdoor placement, power, network and cable needs. Quote hardware and labor separately. Have the customer sign in themselves, test live view and alerts with them, hand over sole account control and remove technician access. Never retain customer passwords or footage.
- Before advertising or enabling bookings, review the specific work and territory. [NY Department of State, 19 NYCRR §195.2(b), page 8](https://dos.ny.gov/system/files/documents/2024/05/security_0.pdf#page=8) requires licensing for covered video surveillance work, including monitoring movement or intrusion. Check applicable exemptions, employee credentials, local wiring permits, privacy and recording rules, and [NYC](https://portal.311.nyc.gov/article/?kanumber=KA-01808) and [Nassau](https://www.nassaucountyny.gov/3464/About-Licensing) contractor requirements. Do not treat repair licensing as camera-installation approval.

### Admin dashboard — travel settings

**Owner Dashboard → Settings → Travel & fees** (planned). The owner can edit the starting values without code changes or a deployment.

| Setting | Starting value | Effect |
| --- | --- | --- |
| Free driving distance | 5 miles | No mileage charge through 5 miles inclusive. |
| Rate per additional mile | $2.50 | Charge only for distance beyond the free threshold. |
| Standard driving limit | 15 miles | Beyond this limit, require owner review and a custom fee instead of automatic mileage pricing. |
| Tolls | Itemized separately | Let the owner enter or adjust applicable tolls per quote. Show them before acceptance and payment. |

**Proposed controls:** Preview mileage fees before saving (5 mi → $0, 10 mi → $12.50, 15 mi → $25, 16 mi → manual review, excluding tolls). Reject negative values or a free distance above the standard limit. Save or discard changes. Record who changed what and when. Apply new settings to new estimates; never silently reprice existing offers or bookings. Revising an issued quote requires renewed customer acceptance.

### Inventory tracking

**Goal:** Before offering a visit, know whether the right part is physically in the van and free for that job. Start with one van. The following workflow is proposed for review.

| Stage | Dashboard behavior | Why |
| --- | --- | --- |
| Receive | Owner records SKU, part type, compatible model variants, grade, supplier, cost, quantity, bin and lot/serial if available. | Similar screens can look identical and still be incompatible. |
| Quote | Show on-hand, reserved, quarantined and available counts. Hold compatible units with a firm visit offer in the same transaction as the slot. If none are available, offer [special-order review](#special-order-review) instead of rejecting the request. | Two customers cannot both get the last screen. |
| Confirm or release | Carry the same hold into confirmation. Release unused parts once on expiry, decline or cancellation. Preserve reservations on a time change; recheck changed parts before switching. | Payment retries and reschedules must not double-count stock. |
| Use or return | Assigned technician verifies SKU and records installation against the job. Reduce on-hand and reserved together. Release unused units or quarantine damaged ones. A failed handoff does not automatically put an installed part back. | Counts reflect physical use, not whether the job was marked complete. |
| Reconcile | Owner reviews low-stock alerts, counts, corrections with reasons, supplier returns and defective-part claims linked to the original job. Quarantine returns until inspected. | Supports reordering and tracing defects without reselling faulty parts. |

Available = physical on-hand − active reservations − quarantined units. Keep these buckets disjoint; no negative balances. Record a dated movement history with actor, SKU, quantity, reason and job when applicable. Correct mistakes with reversing entries rather than erasing history. Keep costs and adjustments owner-only. Low-stock thresholds are per SKU, not an automatic purchase order.

**Illustrative check:** Two screens in the van, one quarantined, one held → zero available. Cancelling the job frees one. Installing it instead leaves one quarantined and zero available. Decide initial stock, thresholds and whether an off-van storage location is needed before implementation. Barcode scanning and automated purchasing can wait.

### Special-order review

**Example:** A customer needs an iPhone 6 screen. The van has none available, even though the model may already have a catalog price.

1. **Customer:** Show “This screen isn’t in stock. Request an estimate and we’ll check whether we can order it.” Keep the device, issue, location and any selected photo. A request is not a purchase or appointment.
2. **Owner:** Review the request in “Parts to source.” Check the exact variant, supplier availability, cost and expected delivery. Decline with a customer-facing explanation, or accept and send an itemized estimate. Show the customer's part price, labor, any shipping or travel charges, estimated tax and total. Mark unknown delivery dates as unconfirmed. Keep supplier cost private.
3. **Customer:** Review the estimate and accept or decline. Owner acceptance alone does not authorize a supplier order or charge. No van slot is held by the estimate.
4. **Selected payment policy (A):** After customer acceptance, collect the quoted customer-facing part price upfront. Only verified capture authorizes the owner to place the supplier order. Show “Part paid — visit not booked.” Do not reserve van time or mark the supplier order placed just because payment cleared.
5. **Receive and schedule:** Track the order against the request. Inbound stock is not available stock. Verify the received part and allocate it to the intended job before offering a visit. Show the final itemized total, credit the verified part payment once, and collect only the remaining balance after the customer accepts the visit offer. Require full verified payment before dispatch.

**Selected special-order cancellation policy (A), before dispatch:**

- Customer cancels before the supplier order is placed: stop purchasing and refund everything paid. Taking the part payment is not proof of a supplier order.
- Customer cancels after the order is placed: refund everything paid less only documented, unrecoverable costs attributable to that order, and only where legally permitted. No automatic forfeiture or flat fee. If costs are recoverable, unsupported or not cleared for deduction, refund in full.
- We cancel or cannot supply the part: refund everything paid, even if the supplier charged us.

**Still open:** Confirm tax treatment and complete the [New York review](#new-york-launch-checks) before live collection or deductions. Show the policy before payment and the itemized refund in the next customer and owner prototype review.

### Feature priorities for the prototype

**Damage photos are the first new flow to design.** Propose optional uploads: someone with a broken phone may have no second camera. Offer “Take a photo,” “Choose a photo” and “Continue without photos.” Explain that photos help assess damage but do not guarantee an exact diagnosis. Ask for the damaged area only, with the screen off and no personal information visible.

- Show preview, remove, replace, progress, failure and retry. Preserve the device and issue if a photo fails. Let customers review attachments before submitting. Show relevant photos on the owner's quote screen and the assigned technician's job detail, not in a public gallery.
- In Figma and the public demo use only preset sample photos and simulated upload states. No camera permission or real upload in the demo. For live service, agree on file limits, validation, metadata removal, private access and deletion before enabling storage. These customer-supplied photos are distinct from technician intake photos.
- **Include in the walkthrough:** repair progress, technician identification before arrival, optional parking/access instructions and FAQs explaining estimates, payments and handoff. Keep building entry details off notifications and remove them after the visit.
- **Explore in design:** customer reviews and English/Spanish support. Try longer translated labels early. Use clearly labeled sample reviews only, never fabricated endorsements. Decide launch scope, moderation and translation review before building these features.

| Checkpoint | Deliverable | Review question |
| --- | --- | --- |
| 1A: Flows and rough layouts | Customer phone screens, owner desktop queue and calendar, technician phone view | Can everyone tell what to do next and whether a time is confirmed? |
| 1B: Modern and colourful | Use an indigo backdrop and bright accents without clutter. Keep prices, visit times and actions easy to read. Use text as well as colour for status. | Is the active service obvious and are details readable outdoors? |
| 1C: Clickable prototype | Connect the three roles using one sample job; include mobile and desktop layouts, form validation, empty, loading, and error states | Can a request become a paid, completed visit without someone explaining the screens? |

**Screen inventory**

- Customer: landing and coverage, device and issue, estimate, sign-in and recovery, address and timing, request summary, account and job history, offer and checkout with terms, confirmation, tracking, witnessed test and issue reporting, receipt, cancellation and part claims.
- Owner: incoming requests, job detail and quote editor, [travel settings](#admin-dashboard--travel-settings), schedule and assignment, [van stock](#inventory-tracking), job reservations, low-stock alerts, movement history, payment and refund exceptions, unresolved handoffs and part claims. Prioritize jobs needing action over summary charts.
- Technician: today's assigned stops, address and directions, repair details, status controls, intake condition, reserved part verification, installation or return, customer testing and exception notes. Proposed access: assigned visits only, no refunds or price edits.

**Walkthrough:** A customer requests Tuesday afternoon. The owner can only offer Wednesday morning and needs a different part. The customer sees both changes before paying. Verify the technician sees the right address and the customer sees completion. Repeat with an out-of-area address, expired offer, failed payment, and unavailable part.

**Gate:** Review the linked Figma prototype together. Run the [public prototype checks](#before-sharing-a-public-prototype) before publishing a link. Record approved frame links, named Figma version, decisions, and unresolved questions in Git. No UI implementation before design approval.

## Phase 2 — Implement the approved UI

Proposed stack: React, TypeScript, Vite, Tailwind CSS. Use typed mock data behind an API interface; no real payments or customer records. Keep business logic out of page components.

1. Set up the project, routing, design tokens, shared controls, and test harness.
2. Build coverage, device selection, simulated damage photos, estimate, account, and request flow.
3. Build offer review, simulated checkout, tracking, and history.
4. Build owner queue, quoting, scheduling, assignment and mock inventory views: stock list, part details, movement history and job-linked reservations. Add technician use/return controls.
5. Build technician views and connect the mock job across roles. Demonstrate both successful handoff and a failed test routed to the owner.

**Gate:** Compare against Figma at phone and desktop widths. Walk through the prototype scenarios in the browser. Check keyboard use, focus, labels, contrast, touch targets, and error recovery. Run type checks, lint, tests and production build. Review diffs and demo before backend work.

## Phase 3A — Test cases before backend implementation

Review [TEST-PLAN.md](./TEST-PLAN.md) together before any backend implementation, including schema migrations, routes or payment integration. Keep, merge, defer or drop each case based on its reason. Resolve any outstanding rule before testing that behavior. Use approved scenarios in the earlier Figma walkthroughs and UI mocks where relevant.

**Gate:** Agree on the complete launch test set first. Write the executable acceptance tests against the agreed contracts before production backend code. Commit tests separately; confirm they fail for the missing behavior rather than a broken setup. Then implement the smallest change that passes each group, rerun relevant regressions and review. For later features, repeat the same test-first cycle.

## Phase 3B — Backend, integration, and launch

Proposed: a TypeScript API and PostgreSQL. Use a documented API that a future mobile client can also use. Share types and validation where useful; don't assume web screens transfer directly to native mobile.

1. Define API contracts, database migrations and test fixtures for accounts, roles, addresses, devices, repairs, jobs, quote versions, appointments, assignments, payments, refunds, and status history. Enforce ownership and staff permissions on the server.
2. Implement coverage checks and server-calculated estimates. Save the price breakdown the customer saw. Build request review, scheduling, part movements, job reservations, expiring holds and conflict checks in database transactions after inventory cases are approved and written.
3. Integrate hosted checkout (Stripe proposed). Charge the accepted quote version only. Verify payment notifications, handle retries without duplicate charges or bookings, and verify full capture before dispatch. Reconcile payments and refunds daily and prepare dispute evidence (P9–P10). Never store card details.
4. Connect dispatch, status history, notifications, witnessed handoff, claims and completion. Run the approved [acceptance tests](./TEST-PLAN.md).
5. Compare AWS cost and operating effort before provisioning. Candidate setup: private S3 origin with CloudFront for the web UI, a managed API service, and private RDS PostgreSQL. Separate staging and production. Set up HTTPS, secrets, redacted logs, alarms, spending alerts, backups and restore tests.

**Gate:** Demonstrate a complete staging booking with test payments, including failure and refund paths. Review security, recovery, operating costs and the [New York launch checks](#new-york-launch-checks) for each enabled territory before any live pilot.

## Review and commit routine

- At each checkpoint, review the diff and relevant tests, fix issues, then make a small local commit per coherent change. Split large checkpoints into smaller commits. Keep design decisions in Git and editable designs in Figma.
- Share commit IDs, what changed, checks run, and anything not verified. Pause for your review at phase boundaries. Never commit secrets or real customer details.

## Open decisions

These are proposals for discussion, not approved settings. Numerical examples are pilot targets, not actual prices, legal limits or operating commitments.

### Before detailed layouts

| Decision | Recommendation and case | Tradeoff or missing input |
| --- | --- | --- |
| Service origin | Use a fixed dispatch base for eligibility. A customer's coverage shouldn't change when a van moves. Use the previous stop for actual scheduling. | Need a starting point and intended Long Island boundaries. Don't publish a home address. |
| Radius and route | Start with a 15-mile driving limit for standard quotes. Longer routes require owner review. | Check peak-hour travel times before launch. A time-based review threshold remains undecided. |
| Instant estimates | Selected: automatic estimates for current model and repair prices, followed by owner review. | Confirm the first price list and suppliers. Keep manual requests possible without inventing a price. |
| Repair menu | Start with screens and batteries on supported devices. Route charging issues to diagnosis before promising a port replacement. | Narrower menu, but fewer uncertain jobs in a van. Confirm skills, safe working conditions and available tools before listing a repair. |
| Estimate source | Maintain a dated price table by model, repair and part grade. Use landed part cost, labor, overhead and margin. Flag stale or missing entries for review rather than guessing. | Manual updates are simpler to audit than supplier automation but need an owner. Use clearly marked examples in design only. |
| Travel and fees | Start with 5 miles free, then $2.50 per additional mile through 15 miles. See [owner-editable settings](#admin-dashboard--travel-settings). Itemize tolls, discounts and applicable tax. | Confirm the origin, trip basis, fractional-mile rounding and any diagnostic fee. |
| Brand | Use a short expandable name with “Phone repair at your door” prominent on the van and homepage. Lead with the estimate and explain testing before the customer pays. | A descriptive phone-only name needs less explanation but limits expansion. See shortlist below. |

### Before prototype approval

| Decision | Recommendation and case | Tradeoff or missing input |
| --- | --- | --- |
| Account timing | Let people see coverage and an estimate first. Require an account at submission, preserving the draft. | Less friction upfront than sign-in on arrival; anonymous estimates need rate limits. |
| Recovery | Offer verified email access from a laptop or borrowed device, short-lived single-use recovery links and session revocation. Never depend solely on SMS to the broken phone. | Email can also be inaccessible. Define a support verification path; a job number alone is not proof of identity. |
| Notifications | Use account history and email for quotes, receipts and decisions. Offer opted-in SMS for arrival changes with an alternate contact option. | SMS is timely but costs money and may be unreadable. Keep sensitive details behind sign-in and respect opt-outs. |
| Permissions | Owner sets prices, approves quotes, assigns visits and issues refunds. Technicians see only assigned work, propose changes and record checks. | Owner can become a bottleneck. Add a separate dispatcher role later if needed, without payment privileges. |
| Staffing | Use one shared van calendar. Reserve the van and assigned technician for each visit, including travel. | Changing technicians cannot create a second van. Technician count and shifts remain open. |
| Offer and hold | Pilot a 60-minute hold from offer issuance; reserve stock and capacity when offering, revalidate at checkout. Show local expiry and a request-new-time action. Expire open checkout when the hold ends. | Long holds block other jobs; short ones penalize customers with broken phones. Don't reset the deadline on refresh. Reconcile any payment racing expiry. See [Checkout expiration](https://docs.stripe.com/payments/checkout/managing-limited-inventory). |
| Rescheduling | Allow free changes before dispatch, keeping the old slot until the replacement is secured atomically. Carry over payment if unchanged; disclose and settle any difference. | More scheduling logic, but customers don't lose their booking or pay twice. After dispatch, route changes to the owner. |
| Cancellation and no-show | For ordinary repairs, propose full refund before dispatch. For special orders, use the [selected cancellation policy](#special-order-review). After departure, log arrival and contact attempts for owner review. Start without an automatic penalty. | Absorbs wasted travel. Only introduce a clearly disclosed, locally permitted fee if actual losses justify it. |
| Refunds | If we cancel or cannot deliver the agreed repair, offer a full refund or customer-chosen rebooking. For partial work, document what was authorized and agree on a remedy; don't invent deductions afterward. | Costs more than blanket store credit but makes prepayment easier to trust. Refund to the original method and show progress. |
| Handoff and warranty | Require witnessed visual and functional checks. No extra voluntary warranty beyond verified replacement-part defects. Recommend covering the faulty part, fitting and return trip so the customer isn't charged twice. | A part-only remedy costs less but may leave the customer paying to fix the same fault. Confirm duration, diagnosis cost and remedy after checking local rules and supplier terms. See [handoff and claims](./SERVICE.md#witnessed-handoff). |

### Before backend integration

| Decision | Recommendation and case | Tradeoff or missing input |
| --- | --- | --- |
| Payment provider | Prefer [Stripe-hosted Checkout](https://docs.stripe.com/checkout/fulfillment) for online prepayment and server verification. Evaluate a point-of-sale-first alternative if in-person collection becomes central. | A hosted page gives less styling control. Verify local availability, fees, payout timing, dispute support and PCI requirements. Follow the [payment controls](./SERVICE.md#payment-before-dispatch). |
| Maps | Pilot [Google Routes](https://developers.google.com/maps/documentation/routes/compute_route_directions) for road distance and duration. Compare against Mapbox on the same local addresses, routes and expected volume. | Routes cost more effort than a simple circle. Check usage terms and costs. If routing fails, offer manual review, not an automatic rejection or charge. |
| Tax | [NY Tax Law §1105(c)(3)](https://www.nysenate.gov/legislation/laws/TAX/1105) generally taxes tangible property repairs. Validate charge categories, registration and sourcing. Use [NY's address lookup](https://www.tax.ny.gov/bus/st/rates.htm) to check examples and save the tax breakdown with each quote. | Do not assume a Queens rate applies to every Long Island visit. |
| Address retention | Limit technician access to the assigned visit, then remove it. Propose deleting transient directions and access instructions at closure. Keep exact addresses only for documented operational, claim, accounting or legal needs; separate saved addresses by opt-in. | Less convenience for repeats, lower privacy exposure. Define deletion periods for records, logs and backups, with dispute/legal holds, before launch. |
| Hosting region | Compare US East regions for New York customers, with tested backups and recovery. | Less overhead with one region but a regional outage remains a risk. Need acceptable downtime. |
| Monthly budget | Compare small production and staging configurations in the [AWS calculator](https://calculator.aws/). Include database, backups, networking, logs, maps and messages; track processing fees per job separately. Set [budget alerts](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) at 50%, 80% and 100% of the agreed ceiling. | Alerts do not guarantee a spending cap. Need monthly ceiling, likely requests and paid jobs per month before sizing; don't trade away backups or payment security. |

### Name shortlist

| Candidate | What it communicates | Weakness |
| --- | --- | --- |
| **MendMile** — first choice | Repair plus travel, easy to say, room to add tablets and laptops. | Needs a phone-repair descriptor. |
| **CurbCircuit** | On-location electronics work; distinctive on a van. | Harder to spell after hearing it once; might sound electrical. |
| **Pocket Pitstop** | Friendly and memorable; suggests a quick fix. | Can sound automotive or imply a storefront. Less suitable for larger devices. |

Suggested van layout: **MendMile** / **Phone repair at your door** / **Get an estimate** with a short URL once secured. For the homepage, test “We fix it. You test it before we leave.” Avoid unsupported promises about speed or guarantees.

Preliminary web search only. Skip MendRoute because a [repair app already uses that name](https://apps.apple.com/us/app/mendroute/id6840330956). Before buying a domain or wrapping a van, check similar spellings and pronunciations, local competitors, business registries, trademark databases, domains and social handles. For a US launch, see the [USPTO clearance checklist](https://www.uspto.gov/trademarks/search/comprehensive-clearance-search-similar-trademarks). No name is cleared or registered yet.
