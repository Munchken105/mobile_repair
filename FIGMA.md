# Figma work tracker

[Product plan](./PLAN.md) · [Test cases](./TEST-PLAN.md) · [Service rules](./SERVICE.md)

## Resume here

**In review: 1A.7 — Consistent desktop and mobile repair requests** (Figma version 2435537729710901101). [Play desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=29-127&scaling=contain&content-scaling=fixed&starting-point-node-id=29%3A127) · [Play mobile](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=2-8&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A8) · [Compare previous desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=2-7&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A7).

The approved 1A.6 directory is the visual reference. Choose **Phone repair → Continue to phone details → See estimate → Try a sample request → Back to services**. The comparison desktop is an older design, not the implementation target. MendMile, addresses, prices, photos and device details are examples. No real uploads, bookings, messages or charges.

**Try these branches on either layout:**

- **Coverage:** Change → 48 Example Road → Try a different address. Simulate outage → Try again should keep 12 Sample Lane. A manual coverage check must not promise a visit.
- **Photos:** Remove → Add a sample photo → Try a failed upload. Retry shows simulated progress and a close-up. Skip instead and check that the estimate says “No photo attached.” Neither camera nor file access is used.
- **Unlisted phone:** My phone isn’t listed → Review phone details → Request manual review. Check that no sample price is offered for an unknown model.

**Next review:** Compare the booking screens at both sizes. Is it clear when a photo is optional and that a request is not a confirmed appointment? Account access, preferred times, parking notes, FAQs and the staff workflows are still to design. Stay in Figma until design approval.

## Shared design rules

- Use the [booking header, primary actions and colour roles](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-16) and [progress and artwork components](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-563). Update the main components rather than restyling individual screens. Keep the prototype disclosure visible on direct entry.
- Desktop: 1440 × 1024, indigo illustrated progress panel, fixed form origin, white 640 px card with 544 px content. Mobile: 390 × 844, compact horizontal steps and 22 px gutters. Keep the same order and labels; do not shrink a desktop screenshot to fit mobile.
- Use Inter, dark indigo headings, violet links and one mint primary action. Use words and icons as well as colour for success and errors. Show the selected attachment or its absence before submission.
- The clickable examples use preset choices, not editable form fields. Real model search, keyboard interaction, responsive reflow and upload validation still need separate checks in the coded prototype.

## Section index

The Starter file permits three pages. The ten work areas keep their original IDs as sections: Plan & wireframes (00–02), Design & screens (03–07), Prototype & future (08–09). Planned sections are empty until their design pass.

| Page | Planned work | Status / Figma link |
| --- | --- | --- |
| 00 — Cover & Project Overview | Working title, one-van scope and checkpoint | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-4) |
| 01 — User Flows | Six-step customer journey through witnessed handoff | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-5) |
| 02 — Wireframes | Directory and 18 booking states per size, including exceptions and sample confirmations. | [Main frames](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-6) · [Recovery paths](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-1119) |
| 03 — Design System | Shared colour roles, navigation, buttons, progress and artwork. Focus and other input states still to design. | [Foundations](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-16) · [Progress](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=39-563) |
| 04 — Customer Website | Booking walkthrough lives in 02 to preserve existing prototype links. Account, scheduling and FAQs pending. | In review |
| 05 — Customer Dashboard | Offer changes, simulated payment, technician ID, progress, handoff, history and claims | Planned |
| 06 — Owner Dashboard | Request queue, private photo review, quote editor, shared van calendar, assignment, stock counts, reservations, low-stock alerts and movement history | Planned |
| 07 — Technician Dashboard | Assigned stop, access notes, photos, reserved parts, installation and returns, status, witnessed checks and escalation | Planned |
| 08 — Interactive Prototype | Customer estimate demo linked from 02. Full cross-role visit, revisions and failed handoff remain planned. | Customer sample in review |
| 09 — Future Services | [Home technology](./PLAN.md#home-technology--future-service) and other inactive categories. No trade-specific bookings. | Directory previews in 02; separate section planned |

For 06 and 07, use the [inventory workflow](./PLAN.md#inventory-tracking) and [proposed cases I1–I4](./TEST-PLAN.md#van-inventory--proposed-launch-cases). Show what happens when the last compatible screen is reserved, released, installed or returned as faulty.

## 01 — Draft walkthrough

Use a fictional Queens visit for a cracked screen. The customer picks phone repair and an example address, then identifies the phone and issue. They can add a sample photo or continue without one. If the model is missing, preserve their description for manual review. A priced repair shows an estimate, not a confirmed booking.

The customer requests Tuesday afternoon and adds an optional parking note. The owner reviews the attached image if present and proposes Wednesday with an explanation for any price change. The customer sees both changes before the mock checkout. After confirmation they see who is coming and the current status. At return, the customer checks the screen with the technician present. A dead touch zone routes back to resolution, not completion.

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
| Sample request sent | [Desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3880) | [Mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=25-436) |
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
| 02-02 to 02-05 / 1A.7 / In review | Checked the Figma interaction graph from both homepages: all 36 booking frames reachable. Inspected representative renders and checked text bounds. These are design checks, not backend or browser test results. | Review photo recovery, manual quotes and confirmation (UI2, UI3, B1–B3). |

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
