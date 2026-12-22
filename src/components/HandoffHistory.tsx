import { checks, type Job } from "../mocks/demo";
import { Item } from "./Item";

export function HandoffHistory({ priorAttempts }: Pick<Job, "priorAttempts">) {
  return priorAttempts.map(({ passed, reason }, index) => (
    <Item
      key={index}
      title={`Earlier attempt ${index + 1} · ${passed} of ${checks.length} passed`}
    >
      {reason}
    </Item>
  ));
}
