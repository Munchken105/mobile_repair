# Figma work tracker

[Product plan](./PLAN.md) · [Test cases](./TEST-PLAN.md) · [Service rules](./SERVICE.md)

**Current checkpoint:** 1A — flows and rough layouts. **Figma file:** not linked. This is the working index, not a claim that any Figma frames exist.

**Next review:** 02-01 to 02-04, mobile and desktop. Can a customer find the only bookable service, describe an unlisted phone, add or skip a damage photo and understand whether the price is an estimate?

## Page index

| Page | Planned work | Status / Figma link |
| --- | --- | --- |
| 00 — Cover & Project Overview | Working title, one-van scope, current checkpoint, review links and demo disclaimer | Planned |
| 01 — User Flows | Customer request → owner quote → approval and payment → assigned visit → witnessed handoff; branch for failed checks | Draft below |
| 02 — Wireframes | First review frames below, then account, schedule, owner queue and technician stop | Next |
| 03 — Design System | Off-white, charcoal and emerald tokens, type, spacing, focus, form states, service cards, photo tiles and status labels | Planned |
| 04 — Customer Website | Directory, coverage, phone and issue, photos, estimate, request and FAQs | Planned |
| 05 — Customer Dashboard | Offer changes, simulated payment, technician ID, progress, handoff, history and claims | Planned |
| 06 — Owner Dashboard | Request queue, private photo review, quote editor, shared van calendar, assignment and exceptions | Planned |
| 07 — Technician Dashboard | Assigned stop, access notes, photos, parts, status, witnessed checks and escalation | Planned |
| 08 — Interactive Prototype | Connect the same fictional visit across roles. Include skipped photos, revisions and failed handoff. | Planned |
| 09 — Future Services | Inactive trades from the sketch, reviews concept and expansion notes. No trade-specific booking flows. | Planned |

## 01 — Draft walkthrough

Use a fictional Queens visit for a cracked screen. The customer picks phone repair and an example address, then identifies the phone and issue. They can add a sample photo or continue without one. If the model is missing, preserve their description for manual review. A priced repair shows an estimate, not a confirmed booking.

The customer requests Tuesday afternoon and adds an optional parking note. The owner reviews the attached image if present and proposes Wednesday with an explanation for any price change. The customer sees both changes before the mock checkout. After confirmation they see who is coming and the current status. At return, the customer checks the screen with the technician present. A dead touch zone routes back to resolution, not completion.

## 02 — First wireframe review

| Frame ID | Screen | Include in review | Behavior reference |
| --- | --- | --- | --- |
| 02-01 | Service directory | Sketch grid, phone first, other services inactive, demo notice | UI1, UI2 |
| 02-02 | Coverage | Example address selection, inside, outside and uncertain results | B3 |
| 02-03 | Phone and damage | Model search, manual entry, issue description, optional sample photo, preview, remove, retry and skip | B2, UI3 |
| 02-04 | Estimate / review needed | Itemized example or manual review, attachment summary, edit and request actions | B1, B2 |

## Tracking routine

Keep the same ID when refining a frame. Name it “02-03 / Phone and damage / Mobile / Retry” or equivalent. Replace a planned status with the actual frame link when created. Use Draft → In review → Changes requested or Approved. Only mark approved after user review.

At each review, record the named Figma version, frame IDs, decision, next change and related test IDs here. Commit the tracker with the matching plan changes. Keep real customer data out of Figma and Git.

| Review | Decision | Still open |
| --- | --- | --- |
| Design brief | Palette C, directory A, ten-page structure, placeholders and priority for damage photos | Final branding, theme support, imagery, live upload limits and retention, faulty-part duration |
