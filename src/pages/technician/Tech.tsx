import { Stop } from "./Stop";
import { Intake } from "./Intake";
import { Handoff } from "./Handoff";
import { Note, Title } from "../../components";
import type { View } from "../../navigation";
import { canDispatch } from "../../mocks/demo";
export function Tech(view: View) {
  const { job: j, go } = view;
  const p = j.phase;
  const customer = (
    <button onClick={() => go("account")}>Demo: customer view</button>
  );
  const blocked = (
    <>
      <Title>Assigned stops</Title>
      <Note warn title="No departure available">
        Only verified assigned visits appear here. Demo status: {p}.
      </Note>
      <button onClick={() => go("dispatch")}>
        Demo: owner dispatch review
      </button>
      {customer}
    </>
  );
  if (canDispatch(j)) return <Stop {...view} />;
  if (["travel", "repair"].includes(p)) return <Intake {...view} />;
  if (
    ["testing", "customer", "witness", "complete", "paused", "issue"].includes(
      p,
    )
  )
    return <Handoff {...view} />;
  return blocked;
}
