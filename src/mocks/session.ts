import { demo, initial, type Action, type Job } from "./demo.ts";

// The prototype runs one independent sample at a time. Only keep the
// customer-facing record, not draft photos, parking notes or stock logs.
export type PreviousRepair = Pick<
  Job,
  "id" | "model" | "problem" | "priorAttempts"
> & {
  phase: "complete" | "refund";
};
type Session = { job: Job; previous: PreviousRepair[] };
export const initialSession: Session = { job: initial, previous: [] };

export function canStartAnother(job: Job): job is Job & PreviousRepair {
  return job.phase === "complete" || job.phase === "refund";
}

export function updateSession(
  state: Session,
  action: Action | { type: "newRepair" },
): Session {
  const { job, previous } = state;
  if (action.type === "reset") return initialSession;
  if (action.type === "newRepair") {
    if (!canStartAnother(job)) return state;
    const { id, model, problem, phase, priorAttempts } = job;
    return {
      // The fixed calendar already contains a second visit, #1044.
      job: { ...initial, id: 1045 + previous.length },
      previous: [{ id, model, problem, phase, priorAttempts }, ...previous],
    };
  }
  const updated = demo.update(job, action);
  return updated === job ? state : { job: updated, previous };
}
