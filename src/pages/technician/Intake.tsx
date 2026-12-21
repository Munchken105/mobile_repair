import { Action, Item, Note, Photo, Title } from "../../components";
import type { View } from "../../navigation";
import type { Phase } from "../../mocks/demo";
export function Intake(view: View) {
  const { job: j, page, act, go } = view;
  const p = j.phase;
  const move =
    (phase: Phase, reason = "") =>
    () =>
      act({ type: "move", phase, reason }, "tech");
  const customer = (
    <button onClick={() => go("account")}>Demo: customer view</button>
  );
  switch (p) {
    case "travel":
      return (
        <>
          <Title>On the way</Title>
          <img src="/map.png" alt="Illustrative route" />
          <Item title="12 Sample Lane">Flushing, NY · 9:20 AM ET</Item>
          <p>Show staff ID AR-07. Confirm the device and customer.</p>
          <Action onClick={move("repair")}>Mark arrived</Action>
          {customer}
        </>
      );
    case "repair":
      if (page === "part")
        return (
          <>
            <Title>Verify the part</Title>
            <Note title="Reserved for #1042">
              iPhone 14 · S14-B · Lot Q27 · Unit 084 · Bin A-04
            </Note>
            <p>
              Record only after fitting. Installation uses one unit even if a
              test fails.
            </p>
            <Action onClick={move("testing")}>Record installed screen</Action>
            <button onClick={move("paused", "Unused part")}>
              Return sealed unit
            </button>
            <button onClick={move("paused", "Damaged part")}>
              Quarantine damaged unit
            </button>
            <button
              onClick={move("paused", "Additional work requires approval")}
            >
              Pause for scope change
            </button>
          </>
        );
      return (
        <>
          <Title>Device intake</Title>
          <Photo photo={j.photo} />
          <Item title="Sample intake record">
            Cracked front glass. Edges intact. Touch works before repair.
          </Item>
          <p>
            Agree on damage, get consent before photos and let the customer
            unlock the phone.
          </p>
          <Action onClick={() => go("part")}>Record intake and continue</Action>
          {customer}
        </>
      );
  }
}
