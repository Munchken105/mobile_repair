import { customerControls } from "../../components/customerControls";
import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
import { checks, instructions, appointment } from "../../mocks/demo";
export function Visit(view: View) {
  const { job: j, page } = view;
  const p = view.job.phase;
  const { nav, next, details, receipt, report } = customerControls(view);
  switch (p) {
    case "booked":
      if (page === "cancel")
        return (
          <>
            <Title>Cancel your visit?</Title>
            <p>
              Before departure: proposed $151.34 refund to the original payment
              method.
            </p>
            <Action onClick={nav("account")}>Keep my visit</Action>
            <button onClick={next("refund")}>
              Cancel visit and request refund
            </button>
          </>
        );
      return (
        <>
          <Title>Visit confirmed</Title>
          <Note title="Sample payment verified">
            {appointment} ET · $151.34 USD paid.
          </Note>
          {details}
          <Item title="Alex Rivera">Technician · Van 01 · ID AR-07</Item>
          <Action onClick={nav("dispatch")}>Demo: dispatch as owner</Action>
          <button onClick={nav("tech")}>Demo: assigned technician</button>
          {receipt}
          <button onClick={nav("cancel")}>Cancel before dispatch</button>
        </>
      );
    case "travel":
    case "repair":
      return (
        <>
          <Title>
            {p === "travel" ? "Alex is on the way" : "Repair in progress"}
          </Title>
          <img src="/map.png" alt="Illustrative route, not live GPS" />
          <Item title="Alex Rivera · AR-07">
            Van 01 · Sample arrival 9:20 AM ET
          </Item>
          <p>
            Check Alex’s ID. Unlock the phone yourself and keep your passcode
            private.
          </p>
          <Action onClick={nav("tech")}>Demo: technician view</Action>
          {receipt}
        </>
      );
    case "testing":
    case "customer":
      return (
        <>
          <Title>Test your phone</Title>
          <p>With Alex present, unlock your phone and test each item.</p>
          {checks.map((c, i) => (
            <Item key={c} title={(j.checks > i ? "✓ " : "") + c}>
              {instructions[i]}
            </Item>
          ))}
          {p === "customer" ? (
            <Action onClick={next("witness")}>
              I tested these and they worked
            </Action>
          ) : (
            <Action onClick={nav("tech")}>Demo: record checks</Action>
          )}
          {report}
          <button onClick={next("issue", "account", "Customer unable to test")}>
            I can’t test right now
          </button>
        </>
      );
    case "witness":
      return (
        <>
          <Title>Your checks are saved</Title>
          <p>Alex still needs to confirm witnessing the tests.</p>
          <Action onClick={nav("tech")}>Demo: technician witness</Action>
          {report}
          {receipt}
        </>
      );
    case "issue":
    case "paused":
    case "claim":
      return (
        <>
          <Title>
            {p === "claim" ? "Report received" : "Repair stays open"}
          </Title>
          <Note warn title={j.reason}>
            Owner review needed. The phone must be returned even without a
            signature.
          </Note>
          {receipt}
          <button onClick={nav("exceptions")}>Demo: owner resolution</button>
        </>
      );
  }
}
