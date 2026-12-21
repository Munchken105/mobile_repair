import { RequestDetails } from "./RequestDetails";
import { Action, Item, Note, Bill, Title } from "../../components";
import type { View } from "../../navigation";
import { appointment } from "../../mocks/demo";
export function Quote(view: View) {
  const { job: j, go } = view;
  const p = j.phase;
  const nav = (s: string) => () => go(s);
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
        <Action onClick={nav("assign")}>Review assignment</Action>
      </>
    );
  return <RequestDetails {...view} />;
}
