import type { View, Phase } from "./demo";
import {
  inventory,
  canDispatch,
  checks,
  instructions,
  appointment,
  paid,
} from "./demo";
import { Action, Title, Note, Photo, Item, Bill, Pair, Scene } from "./ui";
export const ownerPages = [
  "owner",
  "job",
  "quote",
  "assign",
  "calendar",
  "stock",
  "movement",
  "exceptions",
  "dispatch",
];
const navLabels = [
  "Requests",
  "Calendar",
  "Inventory",
  "Exceptions",
  "Dispatch",
];
export function Owner({ page, job: j, act, go }: View) {
  const p = j.phase,
    stock = inventory(j),
    ready = canDispatch(j);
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
  function panel() {
    switch (page) {
      case "stock":
      case "movement":
        return (
          <>
            <Title>Van inventory</Title>
            <Item title="S14-B · iPhone 14 display">
              Lot Q27 · Bin A-04 · Supplier NY-04
            </Item>
            <Pair title="On hand" value={String(stock.onHand)} />
            <Pair title="Reserved" value={String(stock.reserved)} />
            <Pair title="Quarantined" value={String(stock.quarantined)} />
            <Pair title="Available" value={String(stock.available)} />
            <Note warn title="Reorder soon">
              Threshold: 1 available. Do not substitute a Pro display.
            </Note>
            {page === "stock" ? (
              <>
                <Item title="S14-A · Original assembly">Out of stock</Item>
                <Item title="B14 · Battery">4 available · 1 reserved</Item>
                <Action onClick={nav("movement")}>
                  Inspect S14-B movements
                </Action>
              </>
            ) : (
              <>
                <h2>Movement log</h2>
                {j.log
                  .slice()
                  .reverse()
                  .map((v, i) => (
                    <Item key={i} title={v} />
                  ))}
              </>
            )}
          </>
        );
      case "exceptions":
        return (
          <>
            <Title>Resolution desk</Title>
            {!exception ? (
              <Note title="No open exception">
                Payment and handoff holds appear here.
              </Note>
            ) : (
              <>
                <Note warn title={"#1042 · " + p}>
                  {j.reason ||
                    "Dispatch blocked. Review the payment record before any action."}
                </Note>
                {details}
                {p === "issue" && (
                  <>
                    <p>
                      Return the device, record the concern and agree on a
                      correction before retesting.
                    </p>
                    <Action
                      onClick={() =>
                        act({ type: "move", phase: "testing" }, "tech")
                      }
                    >
                      Demo: agreed correction & retest
                    </Action>
                  </>
                )}
                {p === "refund" && (
                  <>
                    <Pair title="Pending refund" value="$151.34" />
                    <Pair title="Refundable balance" value="$0.00" />
                    <small>
                      Duplicate refund blocked. Original method only.
                    </small>
                  </>
                )}
                {p === "late" && (
                  <p>
                    Do not dispatch. Offer a refund or obtain explicit agreement
                    to a new time.
                  </p>
                )}
                {p === "claim" && (
                  <p>
                    Inspect part Q27-084 and installation separately. Provide
                    written findings. No automatic rejection.
                  </p>
                )}
              </>
            )}
            {customer}
          </>
        );
      case "dispatch":
        return (
          <>
            <Title>Dispatch review</Title>
            <Note
              title={ready ? "Cleared for departure" : "Dispatch locked"}
              warn={!ready}
            >
              {ready
                ? "Payment verified · Van 01 · Alex Rivera · S14-B reserved."
                : "Requires a confirmed, paid booking with an assigned van and a held part. No manual override."}
            </Note>
            <Pair title="Job #1042" value={p} />
            <Pair title="Unit 084" value={j.part} />
            {ready && (
              <Action onClick={nav("tech")}>Demo: technician stops</Action>
            )}
            {customer}
          </>
        );
      case "calendar":
        return (
          <>
            <Title>Van calendar</Title>
            <p>Wednesday, February 10 · New York time</p>
            <Item title="8:30–9 AM">Travel to Flushing</Item>
            <Item title="9–11 AM · Alex Rivera">
              #1042 ·{" "}
              {p === "requested"
                ? "Proposed"
                : p === "offered" || p === "accepted"
                  ? "Held"
                  : p === "booked"
                    ? "Confirmed"
                    : p}
            </Item>
            <Item title="11–11:30 AM">Travel buffer</Item>
            <Item title="11:30 AM–1 PM">#1044 · Battery replacement</Item>
            {p === "requested" && stock.available > 0 ? (
              <Action
                onClick={() =>
                  act({ type: "move", phase: "offered" }, "account")
                }
              >
                Hold & send sample offer
              </Action>
            ) : (
              customer
            )}
          </>
        );
      case "assign":
        return (
          <>
            <Title>Assign the visit</Title>
            <p>{appointment} ET · Includes 30 minutes of travel each way.</p>
            <Item title="Alex Rivera · AR-07" active>
              Qualified · Available · Van 01
            </Item>
            <Item title="Other technician">Outside shift · Not available</Item>
            <Action onClick={nav("calendar")}>
              Assign Alex & review route
            </Action>
          </>
        );
      case "quote":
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
        break;
      case "job":
        return (
          <>
            <Title>Request #1042</Title>
            {details}
            <Note title="Private attachment">
              Only the owner and assigned technician should see the sample
              damage photo.
            </Note>
            {p === "requested" ? (
              <Action onClick={nav("quote")}>Prepare revised quote</Action>
            ) : p === "manual" ? (
              <p>
                Check compatible parts and labor before setting a price. No
                automatic checkout.
              </p>
            ) : (
              customer
            )}
          </>
        );
    }
    return (
      <>
        <Title>Requests</Title>
        <p>Review the next action before committing the van or a part.</p>
        <div className="stats">
          {[
            [
              "Needs a quote",
              Number(["requested", "manual"].includes(p)),
              "job",
            ],
            ["Screens available", stock.available, "stock"],
            ["Exceptions", Number(exception), "exceptions"],
          ].map(([label, n, path]) => (
            <button key={label} onClick={nav(String(path))}>
              {label}
              <b>{n}</b>
            </button>
          ))}
        </div>
        <h2>Action queue</h2>
        {p === "draft" ? (
          <Action onClick={() => act({ type: "preview", phase: "requested" })}>
            Load sample request
          </Action>
        ) : (
          <Item
            title="#1042 · Jordan Lee"
            onClick={nav(exception ? "exceptions" : "job")}
          >
            {j.model} · {j.problem} · {p}
          </Item>
        )}
        <Item title="S14-B · Reorder watch" onClick={nav("stock")}>
          {stock.available} compatible display available
        </Item>
        {customer}
      </>
    );
  }
  return (
    <main className="owner">
      <aside>
        <b className="eyebrow">VAN 01 / QUEENS</b>
        {["owner", "calendar", "stock", "exceptions", "dispatch"].map(
          (s, i) => (
            <button
              key={s}
              onClick={nav(s)}
              aria-current={page === s ? "page" : undefined}
            >
              0{i + 1}　{navLabels[i]}
            </button>
          ),
        )}
        <Scene />
      </aside>
      <div className="ownerbody">
        <section className="panel">{panel()}</section>
        <section className="panel">
          <h2>Van 01</h2>
          <Pair title="Technician" value="Alex Rivera" />
          <Pair title="Location" value="Queens" />
          <Pair title="Unit 084" value={j.part} />
          <Note
            warn={!ready}
            title={ready ? "Ready to dispatch" : "Dispatch locked"}
          >
            {ready
              ? "Verified sample payment."
              : "Only paid, confirmed stops can depart."}
          </Note>
          <button onClick={nav("dispatch")}>Review departure →</button>
          <button onClick={nav("owner")}>Request queue</button>
        </section>
      </div>
    </main>
  );
}
export function Tech({ job: j, page, act, go }: View) {
  const p = j.phase;
  const move =
    (phase: Phase, reason = "") =>
    () =>
      act({ type: "move", phase, reason }, "tech");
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
  if (canDispatch(j))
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
  if (!paid(j)) return blocked;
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
    case "testing":
      return (
        <>
          <Title>{checks[j.checks]}</Title>
          <p>Check {j.checks + 1} of 3 · Customer present</p>
          <progress value={j.checks} max="3" />
          <p>{instructions[j.checks]}</p>
          <Item title="Passed" onClick={() => act({ type: "pass" })}>
            Customer demonstrated this check.
          </Item>
          <Item
            title="Failed"
            onClick={move("issue", checks[j.checks] + " failed")}
          >
            Return phone and keep the job open.
          </Item>
          <Item
            title="Unable to test"
            onClick={move("issue", checks[j.checks] + " unavailable")}
          >
            Escalate without recording a pass.
          </Item>
        </>
      );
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
    default:
      return blocked;
  }
}
