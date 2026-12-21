# Payment and repair handoff — proposed controls

[Project plan](./PLAN.md) · Design requirements, not a live payment system or final legal terms.

## Payment before dispatch

Recommend Stripe-hosted Checkout with immediate card payments where supported. Customers enter card details with Stripe, not on our server or a technician's device. This reduces exposure, not all PCI responsibilities. No provider, signature or encryption makes payments immune to disputes.

1. **Before payment:** show the actual business name, phone and repair, part type, itemized total including travel and applicable tax, currency, time window, expiry, cancellation/refund terms, witnessed test and part policy. Explain any difference from the estimate. Record the authenticated customer's explicit acceptance of this quote and these policy versions, with timestamp. Email a copy.
2. **Create checkout on the server:** check ownership, quote version, expiry, part and slot availability. Calculate in integer currency units at the smallest supported denomination. Never trust browser amounts. Reserve van, technician and stock atomically. Keep one active checkout per accepted offer. Reuse a stable idempotency key for retries of the same operation; do not reuse it for a changed quote. Expire superseded sessions.
3. **Verify independently:** use the official SDK to verify Stripe's webhook signature and timestamp against the raw request body. Save valid events durably before acknowledging. Deduplicate event IDs; also enforce one allocation per payment and one confirmed booking per reservation in PostgreSQL. Re-read current provider state server-side to handle out-of-order events. Match live/test mode, merchant, stored session and payment IDs, internal job, accepted quote version, exact amount and currency. Require successful capture, not merely authorization, checkout completion, a redirect, screenshot or email.
4. **Confirm once:** in a transaction, lock the job and reservation, check they are still valid and not cancelled, record funds and confirm once. If the customer closes the tab, verification must still work. While uncertain show “Checking payment — don't pay again.” Reconcile stuck payments with the provider. A second successful charge or a late payment without a valid slot goes to an urgent owner queue for refund or explicitly agreed rebooking; never silently dispatch.
5. **Check again before departure:** require confirmed capacity, current approved total paid in full, assigned technician, and no cancellation, pending refund, dispute or fraud hold. Enforce this on the API, not just the button. Block dispatch if payment cannot be verified. Use fraud screening and risk-based 3D Secure. Never allow manual “mark paid” overrides.
6. **Changes:** stop for new work. Keep the original transaction. Collect only an explicitly accepted increase through a new hosted checkout before extra work, or refund a decrease. Never charge a saved card without authorization. If the phone is unusable, allow another authenticated device or pause; don't ask for card details or a passcode.
7. **Refunds and disputes:** require owner reauthentication, reason and audit entry. Lock refund allocation, cap against captured funds less prior and pending refunds, and issue idempotently to the original payment method. Track pending, succeeded and failed separately. Check open disputes before refunding to avoid double reimbursement. Reconcile daily; alert on mismatches, failed events and dispute deadlines. Keep the accepted quote, policy version, customer correspondence, part and handoff record for evidence subject to retention rules.

## Security baseline

- Use HTTPS throughout with managed certificates and renewal alerts, TLS 1.3 preferred, TLS 1.2 minimum, no legacy SSL. Enforce HSTS after domain testing. Use verified TLS to the database and encrypt storage and backups with managed keys. Don't build custom encryption.
- Staff MFA, individual accounts, least privilege, server-side access checks, secure HttpOnly cookies, CSRF protection, rate limits and a restrictive content security policy. Separate test/live keys and webhook secrets; store them in a secrets manager, never in the frontend or Git. Restrict and audit payment-provider dashboard access too.
- No raw card numbers, security codes, device unlock codes or private screen contents in records, logs or analytics. Keep sensitive identifiers off public URLs. Review PCI obligations with the processor before launch.

## Witnessed handoff

**At intake:** agree on the affected functions, visible damage and any checks not possible before work. Record the installed part identifier and supplier reference. The customer unlocks the device themselves. Avoid photos by default; if needed, request permission and keep private content out of frame.

**At return:** hand the phone to the customer with the technician present. Ask them to inspect fit, glass and casing, then perform the relevant checks. Do not preselect results. Record pass, fail or unable to test for each applicable item.

| Repair | What the customer demonstrates | What this cannot prove |
| --- | --- | --- |
| Screen | Inspect edges, brightness and colors; drag across the display and type across the keyboard. | Long-term reliability or water resistance |
| Battery | Power on, inspect fit and see charging begin. | Full-day runtime or future capacity |
| Charging port | Connect a known-good cable and confirm charging; test data only if included. | Every cable or accessory will work |

**Customer action:** on their account or a restricted customer-facing screen, choose “I tested these items with the technician and they worked” or “Something isn't right.” Record the customer's action separately from the technician's witness confirmation, with job, check results and time. No staff impersonation. Provide an accessible alternative such as a witnessed paper record if offline. Show a copy to the customer and send it with the service summary. Keep the payment receipt available even when handoff fails.

**If anything fails:** keep the job open, record the issue, attempt an agreed correction and retest. If unavailable, declined, unsafe or impossible to verify, record the actual reason, return the device, and escalate for owner resolution. Never withhold a phone for a signature. An unresolved job can be resolved by a documented remedy, not by inventing a passing test.

## Faulty replacement parts

Business preference: no extra voluntary coverage after successful handoff except for a verified defect in a supplied part. A passing test records only what worked at that moment. It cannot rule out a latent defect, excuse installation damage, or remove statutory rights.

**Proposed claim process:** receipt → report symptom → match installed part and check history → inspect and reproduce safely → record findings and give a written decision. A confirmed fault merits a proposed no-charge replacement including fitting and return visit. If the defect is intermittent or disputed, offer owner review rather than automatically rejecting it. Route workmanship concerns separately. Do not exclude unrelated claims solely because the customer confirmed handoff.

**Draft for review, not publication:** “Please inspect your phone and test the repaired functions with us before we leave. Tell us immediately if anything isn't right. After handoff, our voluntary coverage is limited to confirmed defects in replacement parts we supplied. This does not limit your legal rights.”

Before taking payment, settle claim duration, start date, evidence, who pays for diagnosis, labor and travel, and the remedy if a replacement is unavailable. Check the actual jurisdiction's repair, warranty, cancellation and disclosure requirements. If operating in the US, see the [FTC warranty guide](https://www.ftc.gov/business-guidance/resources/businesspersons-guide-federal-warranty-law); a written parts promise may affect implied warranty disclaimers.

## Acceptance tests

| Scenario | Required result |
| --- | --- |
| Altered price, another user's job, forged success page, invalid webhook | No confirmation or dispatch; log the exception without sensitive data. |
| Double click, timeout, repeat event, simultaneous workers | One checkout for the active attempt, one booking, no duplicate receipt or refund. |
| Browser closed after paying; notification delayed or lost | Reconcile with Stripe; no second payment prompt. |
| Two jobs compete for one van; payment races expiry or cancellation | At most one valid booking; account for every captured payment. |
| Payment in review, refund pending, dispute before departure | Dispatch blocked; alert owner. |
| Customer reports a dead touch zone, declines or cannot test | No normal completion. Record issue, escalate or retest, retain history. |
| Part fails later despite successful check | Claim can be filed and traced to the original repair. |

## Technical references

[Stripe security and PCI](https://docs.stripe.com/security/guide) · [Checkout fulfillment](https://docs.stripe.com/checkout/fulfillment) · [Webhooks](https://docs.stripe.com/webhooks) · [Idempotent requests](https://docs.stripe.com/api/idempotent_requests) · [3D Secure](https://docs.stripe.com/payments/3d-secure) · [Refunds](https://docs.stripe.com/refunds) · [Dispute prevention](https://docs.stripe.com/disputes/prevention/best-practices) · [OWASP TLS guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)
