import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
import type { Phase } from "../../mocks/demo";
export function Stop(view: View) {
  const { job: j, act, go } = view;

  const move =
    (phase: Phase, reason = "") =>
    () =>
      act({ type: "move", phase, reason }, "tech");
  const customer = (
    <button onClick={() => go("account")}>Demo: customer view</button>
  );
  return (
    <>
      <Title>Today’s stops</Title>
      <p>Alex Rivera · Wednesday, Feb 10 · ET</p>
      <Note title="Cleared for departure">
        Paid · Van 01 · Unit 084 reserved
      </Note>
      <Item title="9–11 AM · Jordan Lee">
        12 Sample Lane, Flushing · iPhone 14
      </Item>
      {j.parking && (
        <Item title="Private parking note">Use the side driveway</Item>
      )}
      <Item title="11–11:30 AM">Travel buffer</Item>
      <Item title="11:30 AM–1 PM">Sam K. · Battery replacement</Item>
      <Action onClick={move("travel")}>Start sample trip</Action>
      {customer}
    </>
  );
}
