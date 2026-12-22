export const checks = [
  "Glass and fit",
  "Brightness and colors",
  "Touch and typing",
] as const;
export const instructions = [
  "Inspect the edges, glass and casing for gaps or new damage.",
  "Adjust brightness. Check for flicker or uneven color.",
  "Drag across the display and type across each keyboard row.",
];
export const windows = [
  "Tuesday, Feb 9 · 12–4 PM",
  "Thursday, Feb 11 · 12–4 PM",
] as const;
export const appointment = "Wednesday, Feb 10 · 9–11 AM";
export const sampleIntake =
  "Cracked front glass. Edges intact. Touch works before repair.";
export type Phase =
  | "draft"
  | "requested"
  | "offered"
  | "accepted"
  | "pending"
  | "booked"
  | "travel"
  | "repair"
  | "testing"
  | "customer"
  | "witness"
  | "complete"
  | "issue"
  | "expired"
  | "refund"
  | "late"
  | "claim"
  | "paused"
  | "declined"
  | "manual";
export interface Job {
  id: number;
  phase: Phase;
  offerReview: "unreviewed" | "approved" | "assigned";
  photo: "Screen damage" | "Screen close-up" | null;
  parking: boolean;
  window: string;
  model: string;
  problem: string;
  intake: string | null;
  checks: number;
  priorAttempts: readonly { passed: number; reason: string }[];
  part: "free" | "held" | "installed" | "suspect";
  reason: string;
  log: string[];
}
export const initial: Job = {
  id: 1042,
  phase: "draft",
  offerReview: "unreviewed",
  photo: "Screen damage",
  parking: false,
  window: "",
  model: "iPhone 14",
  problem: "Cracked screen",
  intake: null,
  checks: 0,
  priorAttempts: [],
  part: "free",
  reason: "",
  log: ["Received unit 084 · Bin A-04", "Unit 083 quarantined · Flicker"],
};
export const priced = (j: Job) =>
  j.model === "iPhone 14" && j.problem === "Cracked screen";
export const paid = (j: Job) =>
  [
    "booked",
    "travel",
    "repair",
    "testing",
    "customer",
    "witness",
    "complete",
    "issue",
    "claim",
    "paused",
    "refund",
    "late",
  ].includes(j.phase);
export const canDispatch = (j: Job) =>
  j.phase === "booked" && j.offerReview === "assigned" && j.part === "held";
export const canOffer = (j: Job) =>
  j.phase === "requested" &&
  j.offerReview === "assigned" &&
  inventory(j).available > 0;
export const alternativeWindows = (j: Job) =>
  windows.filter((window) => window !== j.window);
export const attemptNumber = (j: Job) => j.priorAttempts.length + 1;
export function inventory(j: Job) {
  const onHand = j.part === "installed" ? 1 : 2,
    reserved = Number(j.part === "held"),
    quarantined = j.part === "suspect" ? 2 : 1;
  return {
    onHand,
    reserved,
    quarantined,
    available: onHand - reserved - quarantined,
  };
}
const transitions = {
  draft: ["requested", "manual"],
  requested: ["offered"],
  offered: ["accepted", "expired", "requested"],
  accepted: ["pending", "expired", "requested"],
  pending: ["declined", "late", "booked"],
  declined: ["pending", "expired"],
  expired: ["requested"],
  booked: ["travel", "refund"],
  travel: ["repair"],
  repair: ["testing", "paused"],
  testing: ["issue"],
  customer: ["issue", "witness"],
  witness: ["complete", "issue"],
  issue: ["testing"],
  complete: ["claim"],
  paused: [],
  refund: [],
  late: [],
  claim: [],
  manual: [],
} satisfies Record<Phase, Phase[]>;
export type Action =
  | { type: "reschedule"; window: string }
  | { type: "approveQuote" }
  | { type: "assignAlex" }
  | { type: "recordIntake" }
  | { type: "move"; phase: Phase; reason?: string }
  | { type: "pass"; check: (typeof checks)[number]; attempt: number }
  | {
      type: "draft";
      patch: Partial<
        Pick<Job, "window" | "parking" | "photo" | "model" | "problem">
      >;
    }
  | { type: "reset" }
  | { type: "preview"; phase: "offered" | "requested" | "booked" | "complete" };
export interface DemoApi {
  update: (job: Job, action: Action) => Job;
}
function update(j: Job, a: Action): Job {
  if (a.type === "reset") return initial;
  if (a.type === "preview") {
    let sample: Job = {
      ...initial,
      id: j.id,
      window: windows[0],
      parking: true,
    };
    for (const phase of [
      "requested",
      "offered",
      "accepted",
      "pending",
      "booked",
      "travel",
      "repair",
      "testing",
      "witness",
      "complete",
    ] as const) {
      if (phase === "offered") {
        sample = update(sample, { type: "approveQuote" });
        sample = update(sample, { type: "assignAlex" });
      }
      sample = update(sample, { type: "move", phase });
      if (phase === "repair") sample = update(sample, { type: "recordIntake" });
      if (phase === "testing")
        for (const check of checks)
          sample = update(sample, {
            type: "pass",
            check,
            attempt: attemptNumber(sample),
          });
      if (phase === a.phase) break;
    }
    return sample;
  }
  if (a.type === "draft") return j.phase === "draft" ? { ...j, ...a.patch } : j;
  if (a.type === "approveQuote")
    return j.phase === "requested" && j.offerReview === "unreviewed"
      ? { ...j, offerReview: "approved" }
      : j;
  if (a.type === "assignAlex")
    return j.phase === "requested" && j.offerReview === "approved"
      ? { ...j, offerReview: "assigned" }
      : j;
  if (a.type === "recordIntake")
    return j.phase === "repair" && !j.intake
      ? { ...j, intake: sampleIntake }
      : j;
  if (a.type === "pass") {
    if (
      j.phase !== "testing" ||
      a.check !== checks[j.checks] ||
      a.attempt !== attemptNumber(j)
    )
      return j;
    const count = j.checks + 1;
    return {
      ...j,
      checks: count,
      phase: count === checks.length ? "customer" : "testing",
    };
  }
  const p = a.type === "reschedule" ? "requested" : a.phase;
  const allowed: Phase[] = transitions[j.phase];
  if (!allowed.includes(p)) return j;
  if (j.phase === "repair" && (!j.intake || j.part !== "held")) return j;
  if (p === "requested") {
    if (!j.window || !priced(j)) return j;
    if (a.type === "reschedule") {
      if (
        j.phase === "draft" ||
        !alternativeWindows(j).some((w) => w === a.window)
      )
        return j;
    } else if (j.phase !== "draft") return j;
  }
  if (p === "offered" && !canOffer(j)) return j;
  if (p === "travel" && !canDispatch(j)) return j;
  if (p === "complete" && j.checks !== checks.length) return j;
  const next: Job = {
    ...j,
    phase: p,
    reason: a.type === "move" ? (a.reason ?? "") : "",
  };
  if (p === "requested") {
    next.offerReview = "unreviewed";
    if (a.type === "reschedule") next.window = a.window;
  }
  if (j.phase === "issue" && p === "testing") {
    next.priorAttempts = [
      ...j.priorAttempts,
      { passed: j.checks, reason: j.reason },
    ];
    next.checks = 0;
  }
  const move = (part: Job["part"], message: string) => {
    next.part = part;
    next.log = [...j.log, message + ` · #${j.id} / 084`];
  };
  if (p === "offered") move("held", "Reserved with quote 02");
  if (
    ["expired", "requested", "refund", "late"].includes(p) &&
    j.part === "held"
  )
    move("free", "Hold released");
  if (p === "testing" && j.part === "held")
    move("installed", "Installed S14-B");
  if (p === "paused" && next.reason === "Damaged part")
    move("suspect", "Quarantined");
  if (p === "paused" && next.reason === "Unused part")
    move("free", "Returned unused");
  return next;
}
export const demo: DemoApi = { update };
