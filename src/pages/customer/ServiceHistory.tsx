import { customerControls } from "../../components/customerControls";
import { Action, CompletedRecord, Item, Title } from "../../components";
import type { View } from "../../navigation";
export function ServiceHistory(view: View) {
  const { page, job } = view;
  const { nav, next, receipt } = customerControls(view);
  return (
    <>
      <Title>Service history</Title>
      <CompletedRecord priorAttempts={job.priorAttempts} />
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
