import {
  Action,
  HandoffHistory,
  Item,
  Note,
  Pair,
  Photo,
  Title,
} from "../../components";
import type { View } from "../../navigation";
export function Exceptions(view: View) {
  const { job: j, act, go } = view;
  const p = j.phase;
  const nav = (s: string) => () => go(s);
  const customer = (
    <button onClick={nav("account")}>Demo: customer account</button>
  );
  const exception = ["late", "refund", "issue", "claim", "paused"].includes(p);
  const details = (
    <>
      <Item title={j.model + " · " + j.problem}>
        12 Sample Lane, Flushing · {j.window}
      </Item>
      <Photo photo={j.photo} />
      {j.parking && <small>Private note: Use the side driveway</small>}
    </>
  );
  return (
    <>
      <Title>Resolution desk</Title>
      {!exception ? (
        <Note title="No open exception">
          Payment and handoff holds appear here.
        </Note>
      ) : (
        <>
          <Note warn title={`#${j.id} · ${p}`}>
            {j.reason ||
              "Dispatch blocked. Review the payment record before any action."}
          </Note>
          {details}
          <HandoffHistory priorAttempts={j.priorAttempts} />
          {p === "issue" && (
            <>
              <p>
                Return the device, record the concern and agree on a correction
                before retesting.
              </p>
              <Action
                onClick={() => act({ type: "move", phase: "testing" }, "tech")}
              >
                Demo: agreed correction & retest
              </Action>
            </>
          )}
          {p === "refund" && (
            <>
              <Pair title="Pending refund" value="$151.34" />
              <Pair title="Refundable balance" value="$0.00" />
              <small>Duplicate refund blocked. Original method only.</small>
            </>
          )}
          {p === "late" && (
            <p>
              Do not dispatch. Offer a refund or obtain explicit agreement to a
              new time.
            </p>
          )}
          {p === "claim" && (
            <p>
              Inspect part Q27-084 and installation separately. Provide written
              findings. No automatic rejection.
            </p>
          )}
        </>
      )}
      {customer}
    </>
  );
}
