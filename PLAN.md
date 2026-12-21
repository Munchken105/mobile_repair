# Mobile phone repair van — web app plan

Status: planning. No implementation yet. Review each phase together before starting the next. Items marked proposed are recommendations, not approved business rules.

## Decisions so far

- The van travels to the customer. Start with phone repairs and a responsive website. Keep a future mobile app in mind.
- Check eligibility using a travel radius. Show an estimate before the customer submits a request.
- Customers request preferred times, not instant bookings. They use an account to review the final quote, pay in full before dispatch, and track their jobs.
- The dashboard serves an owner and technicians. Plan for assignment and separate permissions.
- At handback, the customer must visually inspect the phone and personally test the repair in front of the technician. Technician-only checks cannot substitute for this.
- Business intent: no additional voluntary post-service warranty except for a clearly defective replacement part. Preserve mandatory rights. Exact terms and remedies need local review before publication.

See [payment controls and handoff checklist](./SERVICE.md) for the proposed safeguards, exception paths and acceptance tests.

## Proposed booking flow

1. Customer checks coverage, picks a phone and repair, and sees an estimate with a breakdown. Clearly distinguish the estimate from the final charge. Offer manual review when pricing is unavailable.
2. Customer signs in or registers, confirms the service address and contact details, selects preferred windows, and submits. Show “Request received — not booked yet.” Preserve entered details through sign-in.
3. Owner checks parts, repair duration, technician availability, and travel between jobs. Offer a specific arrival window with an itemized final quote, or propose another time. Explain any change from the estimate.
4. Temporarily hold capacity for the offer. Show the expiry time, total, cancellation terms, and actions to accept and pay, request another time, or decline. Release expired holds. Agree on hold duration and late-payment handling before implementing checkout.
5. Confirm the booking only after verified payment and a valid reservation. Show pending payment separately; never ask a customer to pay twice while verification is pending. Flag late payments without capacity for owner resolution, not dispatch.
6. Assigned technician sees the visit, updates progress, and records the outcome. Customer sees status and receipt, not internal notes. If the work changes, pause for a revised quote and explicit approval before extra work or charges.
7. Technician returns the phone for in-person inspection and testing. Customer confirms the actual checks or reports an issue. Only a successful witnessed handoff permits normal completion. Send the customer a copy and provide a way to report a suspected part defect.

Keep requests, appointments, and money distinct. For example, a cancelled visit may still have a pending refund. Prevent overlapping bookings for the same technician or van, including travel time.

## Phase 1 — Figma design and review

| Checkpoint | Deliverable | Review question |
| --- | --- | --- |
| 1A: Flows and rough layouts | Customer phone screens, owner desktop queue and calendar, technician phone view | Can everyone tell what to do next and whether a time is confirmed? |
| 1B: Visual direction | Compare styles on the same estimate and job-detail screens; choose type, color, spacing, controls, and status labels | Is the price clear, and can a technician use the controls outdoors? |
| 1C: Clickable prototype | Connect the three roles using one sample job; include mobile and desktop layouts, form validation, empty, loading, and error states | Can a request become a paid, completed visit without someone explaining the screens? |

**Screen inventory**

- Customer: landing and coverage, device and issue, estimate, sign-in and recovery, address and timing, request summary, account and job history, offer and checkout with terms, confirmation, tracking, witnessed test and issue reporting, receipt, cancellation and part claims.
- Owner: incoming requests, job detail and quote editor, schedule and assignment, payment and refund exceptions, unresolved handoffs and part claims. Prioritize jobs needing action over summary charts.
- Technician: today's assigned stops, address and directions, repair details, status controls, intake condition, installed part, customer testing and exception notes. Proposed access: assigned visits only, no refunds or price edits.

**Walkthrough:** A customer requests Tuesday afternoon. The owner can only offer Wednesday morning and needs a different part. The customer sees both changes before paying. Verify the technician sees the right address and the customer sees completion. Repeat with an out-of-area address, expired offer, failed payment, and unavailable part.

**Gate:** Review the linked Figma prototype together. Record approved frame links, named Figma version, decisions, and unresolved questions in Git. No UI implementation before design approval.

## Phase 2 — Implement the approved UI

Proposed stack: React, TypeScript, Vite, Tailwind CSS. Use typed mock data behind an API interface; no real payments or customer records. Keep business logic out of page components.

1. Set up the project, routing, design tokens, shared controls, and test harness.
2. Build coverage, device selection, estimate, account, and request flow.
3. Build offer review, simulated checkout, tracking, and history.
4. Build owner queue, quoting, scheduling, and assignment.
5. Build technician views and connect the mock job across roles. Demonstrate both successful handoff and a failed test routed to the owner.

**Gate:** Compare against Figma at phone and desktop widths. Walk through the prototype scenarios in the browser. Check keyboard use, focus, labels, contrast, touch targets, and error recovery. Run type checks, lint, tests and production build. Review diffs and demo before backend work.

## Phase 3 — Backend, integration, and launch

Proposed: a TypeScript API and PostgreSQL. Use a documented API that a future mobile client can also use. Share types and validation where useful; don't assume web screens transfer directly to native mobile.

1. Define API contracts, database migrations and test fixtures for accounts, roles, addresses, devices, repairs, jobs, quote versions, appointments, assignments, payments, refunds, and status history. Enforce ownership and staff permissions on the server.
2. Implement coverage checks and server-calculated estimates. Save the price breakdown the customer saw. Build request review, scheduling, expiring holds and conflict checks in database transactions.
3. Integrate hosted checkout (Stripe proposed). Charge the accepted quote version only. Verify payment notifications, handle retries without duplicate charges or bookings, and reconcile refunds. Never store card details.
4. Connect dispatch, status history, notifications, witnessed handoff, claims and completion. Run the [service acceptance tests](./SERVICE.md#acceptance-tests) plus access tests across accounts and unassigned technicians.
5. Compare AWS cost and operating effort before provisioning. Candidate setup: private S3 origin with CloudFront for the web UI, a managed API service, and private RDS PostgreSQL. Separate staging and production. Set up HTTPS, secrets, redacted logs, alarms, spending alerts, backups and restore tests.

**Gate:** Demonstrate a complete staging booking with test payments, including failure and refund paths. Review security, recovery, operating costs and launch policies together before enabling live charges or deployment to production.

## Review and commit routine

- At each checkpoint, review the diff and relevant tests, fix issues, then make a small local commit per coherent change. Split large checkpoints into smaller commits. Keep design decisions in Git and editable designs in Figma.
- Share commit IDs, what changed, checks run, and anything not verified. Pause for your review at phase boundaries. Never commit secrets or real customer details.

## Open decisions

- Before detailed layouts: service origin, distance rule and limit; launch devices and repairs; estimate source and fees; branding.
- Before prototype approval: account timing and recovery if the phone is broken; notification channels; who can quote, assign and refund; number of vans and technicians; appointment holds, rescheduling, cancellation, refund and warranty rules.
- Before backend integration: payment and mapping providers, tax handling, address retention, hosting region and monthly budget.
