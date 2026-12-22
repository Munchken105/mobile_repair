import { checks, type Job } from "../mocks/demo";
import { HandoffHistory } from "./HandoffHistory";
import { Item } from "./Item";
import { Note } from "./Note";
import { Pair } from "./Pair";

export function CompletedRecord({ priorAttempts }: Pick<Job, "priorAttempts">) {
  return (
    <>
      <Note title="Repair complete">
        Feb 10 · Customer confirmed and Alex witnessed all three checks.
      </Note>
      <Item title="iPhone 14 · Screen replaced">
        S14-B · Lot Q27 · Unit 084
      </Item>
      {checks.map((c) => (
        <Pair key={c} title={c} value="Passed" />
      ))}
      <HandoffHistory priorAttempts={priorAttempts} />
    </>
  );
}
