import { customerControls } from "../../components/customerControls";
import {
  Action,
  HandoffHistory,
  Item,
  Note,
  Pair,
  Title,
} from "../../components";
import type { View } from "../../navigation";
import { checks } from "../../mocks/demo";
export function ServiceHistory(view: View) {
  const { page, job } = view;
  const { nav, next, receipt } = customerControls(view);
  return (
    <>
      <Title>Service history</Title>
      <Note title="Repair complete">
        Feb 10 · Customer confirmed and Alex witnessed all three checks.
      </Note>
      <Item title="iPhone 14 · Screen replaced">
        S14-B · Lot Q27 · Unit 084
      </Item>
      {checks.map((c) => (
        <Pair key={c} title={c} value="Passed" />
      ))}
      <HandoffHistory priorAttempts={job.priorAttempts} />
      {receipt}
      {page === "claim" ? (
        <>
          <Item title="Sample report">
            Screen flickers at low brightness. A prior pass doesn’t rule out a
            later defect.
          </Item>
          <Action
            onClick={next(
              "claim",
              "account",
              "Intermittent flicker · Unit 084",
            )}
          >
            Send sample report
          </Action>
        </>
      ) : (
        <button onClick={nav("claim")}>Report a part or repair issue</button>
      )}
    </>
  );
}
