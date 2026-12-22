import type { Job, Phase } from "./demo";

// A visit still occupies the van after its reserved screen is installed.
// Conversely, a late payment or pending refund does not reserve any time.
const slots: Record<Phase, string | null> = {
  draft: null,
  manual: null,
  requested: "Proposed · not held",
  offered: "Held",
  accepted: "Held",
  pending: "Held · checking payment",
  declined: "Held · awaiting retry",
  expired: null,
  refund: null,
  late: null,
  booked: "Confirmed",
  travel: "On the way",
  repair: "On site",
  testing: "Testing",
  customer: "Awaiting customer",
  witness: "Awaiting witness",
  issue: "Needs review",
  paused: "Paused",
  complete: "Completed",
  claim: "Completed · claim under review",
};

export function visitSlot(job: Job) {
  return job.offerReview === "assigned" ? slots[job.phase] : null;
}
