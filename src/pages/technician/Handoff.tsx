import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
import type { Phase } from "../../mocks/demo";
import { attemptNumber, checks, instructions } from "../../mocks/demo";
export function Handoff(view: View) {
  const { job: j, act, go } = view;
  const p = j.phase;
  const move =
    (phase: Phase, reason = "") =>
    () =>
      act({ type: "move", phase, reason }, "tech");
  const customer = (
    <button onClick={() => go("account")}>Demo: customer view</button>
  );
  switch (p) {
    case "testing": {
      const check = checks[j.checks]!;
      const attempt = attemptNumber(j);
      return (
        <>
          <Title>{check}</Title>
          <p>
            {attempt > 1 && `Attempt ${attempt} · `}
            Check {j.checks + 1} of {checks.length} · Customer present
          </p>
          <progress value={j.checks} max={checks.length} />
          <p>{instructions[j.checks]}</p>
          <Item
            title="Passed"
            onClick={() => act({ type: "pass", check, attempt })}
          >
            Customer demonstrated this check.
          </Item>
          <Item title="Failed" onClick={move("issue", check + " failed")}>
            Return phone and keep the job open.
          </Item>
          <Item
            title="Unable to test"
            onClick={move("issue", check + " unavailable")}
          >
            Escalate without recording a pass.
          </Item>
        </>
      );
    }
    case "customer":
      return (
        <>
          <Title>Awaiting Jordan</Title>
          <p>All checks passed. Never confirm on the customer’s behalf.</p>
          <Action onClick={() => go("account")}>
            Demo: customer confirmation
          </Action>
          <button onClick={move("issue", "Unable to confirm")}>
            Unable to confirm
          </button>
        </>
      );
    case "witness":
      return (
        <>
          <Title>Witness the handoff</Title>
          <Note title="Jordan confirmed">I tested these and they worked.</Note>
          <p>
            Confirm only if you saw all three checks and returned the phone.
          </p>
          <Action onClick={move("complete")}>
            I witnessed all three checks
          </Action>
          <button onClick={move("issue", "Witness reported issue")}>
            Something went wrong
          </button>
        </>
      );
    case "complete":
      return (
        <>
          <Title>Visit complete</Title>
          <Note title="Handoff recorded">
            Customer and technician confirmed separately. One screen consumed.
          </Note>
          {customer}
        </>
      );
    case "paused":
    case "issue":
      return (
        <>
          <Title>Visit paused</Title>
          <Note warn title={j.reason}>
            Return the device. Never withhold it for a signature.
          </Note>
          <button onClick={() => go("exceptions")}>
            Demo: escalate to owner
          </button>
          {customer}
        </>
      );
  }
}
