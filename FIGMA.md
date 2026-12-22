# Figma work tracker

[Product plan](./PLAN.md) · [Test cases](./TEST-PLAN.md) · [Service rules](./SERVICE.md)

## Resume here

**Approved: 1B.1 — Accounts, visits and staff dashboards** (Figma version 2435539619500948387). [Customer · desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=50-9207&scaling=contain&content-scaling=fixed&starting-point-node-id=50%3A9207) · [Customer · mobile](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=50-9209&scaling=contain&content-scaling=fixed&starting-point-node-id=50%3A9209) · [Owner · desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=43-3347&scaling=contain&content-scaling=fixed&starting-point-node-id=43%3A3347) · [Technician · mobile](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=43-3359&scaling=contain&content-scaling=fixed&starting-point-node-id=43%3A3359).

**From the beginning:** [Desktop homepage](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=29-127&scaling=contain&content-scaling=fixed&starting-point-node-id=29%3A127) · [Mobile homepage](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=2-8&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A8). Choose **Phone repair → Continue to phone details → See estimate → Continue to request**. For the returning-customer path, choose **My account**.

The prototype uses fictional data and fixed snapshots. “Demo” links jump between roles or outcomes for review, not authentication or real status changes. The owner and technician use a preset example with a photo; the prototype does not transfer choices across roles. No live card fields, emails, location tracking, uploads, inventory changes or bookings.

### One visit to try — #MM-1042

1. **Customer:** Open the sample sign-in link. Choose Tuesday, Feb 9, 12–4 PM ET. Try adding or removing the private parking note before sending the request. A preference is not a reservation.
2. **Owner:** Select “Demo: review as owner.” Review the private attachment, choose the compatible S14-B screen and assign Alex Rivera. Hold Van 01, Alex and the last available unit for Wednesday, 9–11 AM ET. Inspect [stock movements](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3353).
3. **Customer:** Preview the offer. Compare $129 before tax with $139 before tax plus $12.34 sample tax. Review the revised time and terms, explicitly accept and simulate checkout. [Checking payment](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3314) is not a booking. Try a decline, expiry or late payment separately.
4. **Dispatch:** Only follow the paid scenario after simulated verification. Compare [blocked dispatch](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=50-7745) and [verified departure](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3355). From the confirmed visit, try tracking or switch to the technician walkthrough.
5. **Technician:** Check the assigned stop, record intake, verify unit 084 and record installation. Test fit, display and touch with the customer. Each check can pass, fail or be unavailable. Return the device even when checks fail.
6. **Customer and technician:** Record the customer’s response separately from the technician witness action. Open the [service record](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3339), then try a suspected part defect. The [payment receipt](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3345) also remains accessible on unresolved visits.

**Next review:** Are price and time changes clear? Can the owner tell why departure is blocked? Do the checks make it obvious who confirms each step? These designs do not settle payment timing, policy terms or legal review. Design approved for Phase 2; review the coded demo before backend work.

**Try these branches on either layout:**

- **Coverage:** Change → 48 Example Road → Try a different address. Simulate outage → Try again should keep 12 Sample Lane. A manual coverage check must not promise a visit.
- **Photos:** Remove → Add a sample photo → Try a failed upload. Retry shows simulated progress and a close-up. Skip instead and check that the estimate says “No photo attached.” Neither camera nor file access is used.
- **Unlisted phone:** My phone isn’t listed → Review phone details → Request manual review. Check that no sample price is offered for an unknown model.

**Design checks:** Inspected representative renders and checked the Figma navigation graph, text bounds and frame placement. All 105 new screens are reachable from the request and account entry points. Traced the main role transitions and example failure paths. This does not validate browsers, access controls, stock transactions or payment processing. See [planned cases](./TEST-PLAN.md) B1, S1–S2, A1, P1–P5, H1–H3 and I1–I4; no backend implementation started.

## Shared design rules

- Use the [booking header, primary actions and colour roles](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-16) and [progress and artwork components](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-563). Update the main components rather than restyling individual screens. Keep the prototype disclosure visible on direct entry.
- Desktop: 1440 × 1024, indigo illustrated progress panel, fixed form origin, white 640 px card with 544 px content. Mobile: 390 × 844, compact horizontal steps and 22 px gutters. Keep the same order and labels; do not shrink a desktop screenshot to fit mobile.
- Use Inter, dark indigo headings, violet links and one mint primary action. Use words and icons as well as colour for success and errors. Show the selected attachment or its absence before submission.
- The clickable examples use preset choices, not editable form fields. Real model search, keyboard interaction, responsive reflow and upload validation still need separate checks in the coded prototype.

## Section index

The linked flow stays on page 01 so Figma can navigate between roles without switching pages. Page 02 contains the shared components and clickable section indexes. Page 03 remains reserved for prototype and expansion notes.

| Page | Planned work | Status / Figma link |
| --- | --- | --- |
| 00 — Cover & Project Overview | Working title, one-van scope and checkpoint | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-4) |
| 01 — User Flows | Six-step customer journey through witnessed handoff | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-5) |
| 02 — Wireframes | Directory and 18 booking states per size, including exceptions and sample confirmations. | [Main frames](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-6) · [Recovery paths](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1119) |
| 03 — Design System | Shared colour roles, navigation, buttons, progress and artwork. Focus and other input states still to design. | [Foundations](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-16) · [Progress](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-563) |
| 04 — Customer Website | Email access, recovery, FAQs, appointment preferences, access notes and request review | [In review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3283) |
| 05 — Customer Dashboard | 37 customer states per size across 04–05, including changes, checkout, tracking, testing, receipts and claims | [Offer and payment](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3302) · [Visit and receipt](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3327) |
| 06 — Owner Dashboard | 14 desktop views: queue, quote, calendar, assignment, inventory, refunds and dispatch holds | [In review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3346) |
| 06 — Settings → Travel & fees | Owner-only mileage limits and rate, fee preview, validation, save and discard. Add itemized tolls to the quote editor. | [Planned, not yet designed](./PLAN.md#admin-dashboard--travel-settings) |
| 07 — Technician Dashboard | 17 mobile states: assigned stops, intake, parts, installation, returns and witnessed checks | [In review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3358) |
| 08 — Interactive Prototype | Connected sample visit; role switches are walkthrough controls only | In review |
| 09 — Future Services | [Home technology](./PLAN.md#home-technology--future-service) and other inactive categories. No trade-specific bookings. | Directory previews in 02; separate section planned |

For 06 and 07, use the [inventory workflow](./PLAN.md#inventory-tracking) and [proposed cases I1–I4](./TEST-PLAN.md#van-inventory--proposed-launch-cases). Show what happens when the last compatible screen is reserved, released, installed or returned as faulty.

## 01 — Exception review

| Scenario | Entry | What to check |
| --- | --- | --- |
| Offer expired | [Expired offer](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3317) | No checkout against the old hold. |
| Different time | [Alternative window](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=50-7744) | Thursday remains a request, not a booking. |
| Late payment | [Payment review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=50-7742) | No repeat payment or automatic dispatch. |
| Cancellation | [Cancel visit](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3322) · [Refund review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3357) | Distinguish a pending refund from a settled refund. |
| Unused part | [Return options](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3373) | Sealed and suspect units have different available counts. |
| Failed check | [Touch test](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3367) · [Unable to test](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=50-7740) | Return the device, keep the job open and preserve the payment receipt. |
| Later issue | [Part report](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3341) · [Owner resolution](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?node-id=43-3356) | Do not reject a later fault because the device passed at return. |

## 02 — Booking review

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Directory | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=29-127) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-8) |
| Coverage | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3667) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-10) |
| Address options | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1120) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1128) |
| Outside area | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1121) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-99) |
| Route unavailable | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1122) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-113) |
| Manual coverage check | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1127) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1130) |
| Phone & damage | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3753) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-12) |
| Photo removed | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3971) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=25-516) |
| Photo options | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1926) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1930) |
| Sample progress | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1927) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1931) |
| Photo retry | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1124) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-141) |
| Replacement preview | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1928) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1932) |
| Unlisted model | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1123) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-127) |
| Estimate with photo | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3819) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-14) |
| Estimate without photo | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-4036) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=25-564) |
| Estimate with close-up | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1929) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=40-1933) |
| Manual quote | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1125) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-155) |
| Previous short confirmation (1A.7 only) | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3880) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=25-436) |
| Sample review requested | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1126) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1129) |

| Frame ID | Screen | Include in review | Behavior reference |
| --- | --- | --- | --- |
| 02-01 | Service directory | Desktop preview panel, mobile app grid and dock, locked future services, phone repair estimate and demo notice | UI1, UI2 |
| 02-02 | Coverage | Example address selection, inside, outside and uncertain results | B3 |
| 02-03 | Phone and damage | Sample model, unlisted model, preset issue, optional sample photo, preview, remove, retry and skip | B2, UI3 |
| 02-04 | Estimate / review needed | Itemized example or manual review, attachment summary, edit and request actions | B1, B2 |
| 02-05 | Sample confirmation | No payment or booking, next steps and return to the original directory | UI2 |

## Tracking routine

Keep the same ID when refining a frame. Name it “02-03 / Phone and damage / Mobile / Retry” or equivalent. Replace a planned status with the actual frame link when created. Use Draft → In review → Changes requested or Approved. Only mark approved after user review.

At each review, record the named Figma version, frame IDs, decision, next change and related test IDs here. Commit the tracker with the matching plan changes. Keep real customer data out of Figma and Git.

| Review | Decision | Still open |
| --- | --- | --- |
| Design brief | Palette C, directory A, ten-page structure, placeholders and priority for damage photos | Final branding, theme support, imagery, live upload limits and retention, faulty-part duration |
| 02-01 / 1A.2 / Superseded | Updated both frames in place. Checked rendered layouts and moved the desktop ribbon clear of the Concrete label. [Tabler Icons](https://github.com/tabler/tabler-icons) supply the service symbols; lock badges use Simple Design System. | Keep indigo, remove the decorative ribbons and confetti. |
| 02-01 to 02-04 / 1A.5 / Comparison | Version 2435492623423400777 added an editable van, desktop hover, brief movement on selection and a reversible photo choice. Played both sizes through sample completion and tested the mobile no-photo branch. | Previous desktop retained for comparison. |
| 02-01 / 1A.6 / Approved direction | Version 2435492807568912454. [Desktop explorer](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=29-126) and mobile grid with locked [Home tech](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3385) preview. Phone repair is the only active example (UI1). | Use as the visual reference. |
| 02-02 to 02-05 / 1A.7 / Approved direction | Checked the Figma interaction graph from both homepages: all 36 booking frames reachable. Inspected representative renders and checked text bounds. These are design checks, not backend or browser test results. | Priced estimates now lead to account access. |
| 04–08 / 1B.1 / Approved | Connected the customer, owner and technician designs using the approved components. Added direct entries and role-specific exception paths. | Phase 2 frontend approved. |

## Service icon license

    MIT License

    Copyright (c) 2020-2026 Paweł Kuna

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
