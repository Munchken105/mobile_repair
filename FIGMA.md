# Figma work tracker

[Product plan](./PLAN.md) · [Test cases](./TEST-PLAN.md) · [Service rules](./SERVICE.md)

## Resume here

**In review: 1A.6 — Desktop service explorer and Home tech** (Figma version 2435492807568912454). [Play desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=29-127&scaling=contain&content-scaling=fixed&starting-point-node-id=29%3A127) · [Play mobile](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=2-8&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A8) · [Compare previous desktop](https://www.figma.com/proto/YgcldRBsBcr6pXf1ZKPQrL/Mobile-Repair?page-id=0%3A1&node-id=2-7&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A7).

Try the phone icon or estimate dock → sample Queens coverage → phone and damage → estimate → sample request → back to services. Try removing the photo on a second run. This uses fixed examples, not real inputs, uploads, bookings or payments. The linked forms remain light wireframes. The [motion and alternate states](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=24-62) sit next to Section 02.

1. On [desktop](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=29-127), compare the direct estimate button with browsing services. Scroll past the skyline and van to the 12 icons, three-step visit guide and illustrative map. The map does not confirm address eligibility.
2. Hover over or select [Home tech](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3385). It previews camera installation, video doorbells, mesh Wi-Fi and smart-home setup without offering checkout. On [mobile](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-8), its locked camera icon fills the last slot in the four-column grid. The estimate dock stays in place.
3. Select Phone repair and complete the sample. Check that returning to services brings you back to the same layout. GitHub holds these notes and links; the editable designs live in Figma. Stay in Figma until design approval.

**Current checkpoint:** 1A — [wireframe review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-6). The live 02-01 frames now use an app grid. The earlier card layout is preserved in Figma version **1A.1 — Directory to estimate** (2435467909651654138). The sample path is clickable; secondary menus, model selection and staff workflows are not yet connected. MendMile, locations, prices and photos are placeholders.

**Next review:** Is the desktop estimate easy to find before scrolling, and do the locked previews read as future services? After feedback, carry the chosen style into 02-02 through 02-04, including the optional damage photo.

## Section index

The Starter file permits three pages. The ten work areas keep their original IDs as sections: Plan & wireframes (00–02), Design & screens (03–07), Prototype & future (08–09). Planned sections are empty until their design pass.

| Page | Planned work | Status / Figma link |
| --- | --- | --- |
| 00 — Cover & Project Overview | Working title, one-van scope and checkpoint | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-4) |
| 01 — User Flows | Six-step customer journey through witnessed handoff | [Draft](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-5) |
| 02 — Wireframes | First four screens and five alternate states. Account, schedule, owner queue and technician stop still to design. | [In review](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-6) |
| 03 — Design System | Indigo colour palette, service icons, typography, spacing, focus, form states, photo tiles and status labels | Planned |
| 04 — Customer Website | Directory, coverage, phone and issue, photos, estimate, request and FAQs | Planned |
| 05 — Customer Dashboard | Offer changes, simulated payment, technician ID, progress, handoff, history and claims | Planned |
| 06 — Owner Dashboard | Request queue, private photo review, quote editor, shared van calendar, assignment, stock counts, reservations, low-stock alerts and movement history | Planned |
| 07 — Technician Dashboard | Assigned stop, access notes, photos, reserved parts, installation and returns, status, witnessed checks and escalation | Planned |
| 08 — Interactive Prototype | Customer estimate demo linked from 02. Full cross-role visit, revisions and failed handoff remain planned. | Customer sample in review |
| 09 — Future Services | [Home technology](./PLAN.md#home-technology--future-service) and other inactive categories. No trade-specific bookings. | Directory previews in 02; separate section planned |

For 06 and 07, use the [inventory workflow](./PLAN.md#inventory-tracking) and [proposed cases I1–I4](./TEST-PLAN.md#van-inventory--proposed-launch-cases). Show what happens when the last compatible screen is reserved, released, installed or returned as faulty.

## 01 — Draft walkthrough

Use a fictional Queens visit for a cracked screen. The customer picks phone repair and an example address, then identifies the phone and issue. They can add a sample photo or continue without one. If the model is missing, preserve their description for manual review. A priced repair shows an estimate, not a confirmed booking.

The customer requests Tuesday afternoon and adds an optional parking note. The owner reviews the attached image if present and proposes Wednesday with an explanation for any price change. The customer sees both changes before the mock checkout. After confirmation they see who is coming and the current status. At return, the customer checks the screen with the technician present. A dead touch zone routes back to resolution, not completion.

## 02 — First wireframe review

| Screen | Desktop | Mobile | Additional mobile states |
| --- | --- | --- | --- |
| Directory | [02-01 explorer](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=29-127) · [Earlier grid](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-7) | [02-01](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-8) | — |
| Coverage | [02-02](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3667) | [02-02](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-10) | [Outside area](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-99), [route unavailable](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-113) |
| Phone and damage | [02-03](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3753) | [02-03](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-12) | [Unlisted model](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-127), [photo retry or skip](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-141) |
| Estimate | [02-04](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3819) | [02-04](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=2-14) | [Manual quote](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=6-155) |

| Frame ID | Screen | Include in review | Behavior reference |
| --- | --- | --- | --- |
| 02-01 | Service directory | Desktop preview panel, mobile app grid and dock, locked future services, phone repair estimate and demo notice | UI1, UI2 |
| 02-02 | Coverage | Example address selection, inside, outside and uncertain results | B3 |
| 02-03 | Phone and damage | Model search, manual entry, issue description, optional sample photo, preview, remove, retry and skip | B2, UI3 |
| 02-04 | Estimate / review needed | Itemized example or manual review, attachment summary, edit and request actions | B1, B2 |

## Tracking routine

Keep the same ID when refining a frame. Name it “02-03 / Phone and damage / Mobile / Retry” or equivalent. Replace a planned status with the actual frame link when created. Use Draft → In review → Changes requested or Approved. Only mark approved after user review.

At each review, record the named Figma version, frame IDs, decision, next change and related test IDs here. Commit the tracker with the matching plan changes. Keep real customer data out of Figma and Git.

| Review | Decision | Still open |
| --- | --- | --- |
| Design brief | Palette C, directory A, ten-page structure, placeholders and priority for damage photos | Final branding, theme support, imagery, live upload limits and retention, faulty-part duration |
| 02-01 / 1A.2 / Superseded | Updated both frames in place. Checked rendered layouts and moved the desktop ribbon clear of the Concrete label. [Tabler Icons](https://github.com/tabler/tabler-icons) supply the service symbols; lock badges use Simple Design System. | Keep indigo, remove the decorative ribbons and confetti. |
| 02-01 to 02-04 / 1A.5 / Comparison | Version 2435492623423400777 added an editable van, desktop hover, brief movement on selection and a reversible photo choice. Played both sizes through sample completion and tested the mobile no-photo branch. | Previous desktop retained for comparison. |
| 02-01 to 02-04 / 1A.6 / In review | [Desktop explorer](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=29-126) adds a van arrival, service previews and coverage illustration. Checked Home tech stays locked, the mobile icon fits and the desktop estimate returns to the new directory after the [sample request](https://www.figma.com/design/YgcldRBsBcr6pXf1ZKPQrL?node-id=32-3880) (UI1). | Review the desktop against the prior grid before styling the forms. |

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
