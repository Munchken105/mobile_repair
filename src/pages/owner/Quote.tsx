import { RequestDetails } from "./RequestDetails";
import { Action, Item, Note, Bill, Title } from "../../components";
import type { View } from "../../navigation";
import { appointment } from "../../mocks/demo";
export function Quote(view: View) {
  const { job: j, go, act } = view;
  const p = j.phase;
  if (p === "requested")
    return (
      <>
        <Title>Prepare offer</Title>
        <Item title="S14-B · Compatible display">
          Original $89 assembly unavailable. Replacement costs $10 more.
        </Item>
        <Bill />
        <Note title="Explain changes" warn>
          {j.window} is full. Offer {appointment} ET instead.
        </Note>
        {j.offerReview === "unreviewed" ? (
          <Action onClick={() => act({ type: "approveQuote" }, "assign")}>
            Approve quote & review assignment
          </Action>
        ) : (
          <Action onClick={() => go("assign")}>Review assignment</Action>
        )}
      </>
    );
  return <RequestDetails {...view} />;
}
