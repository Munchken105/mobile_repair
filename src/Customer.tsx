import { useEffect, useState } from "react";
import { Action, Item, Note, Bill, Photo, Title, Pair } from "./ui";
import {
  appointment,
  checks,
  instructions,
  paid,
  priced,
  windows,
} from "./demo";
import type { View, Phase, Job } from "./demo";
export function Customer({ job: j, go, page, act }: View) {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      act({ type: "draft", patch: { photo: "Screen close-up" } }, "phone");
    }, 850);
    return () => clearTimeout(id);
  }, [busy, act]);
  const p = j.phase;
  const nav = (path: string) => () => go(path);
  const next =
    (phase: Phase, path = "account", reason = "") =>
    () =>
      act({ type: "move", phase, reason }, path);
  const preview = (phase: "offered" | "booked" | "complete") => () =>
    act({ type: "preview", phase }, "account");
  const choose = (
    patch: Partial<
      Pick<Job, "photo" | "window" | "model" | "problem" | "parking">
    >,
    path = page,
  ) => act({ type: "draft", patch }, path);
  const details = (
    <Item title={j.model + " · " + j.problem}>
      12 Sample Lane, Flushing, Queens
    </Item>
  );
  const receipt = (
    <button onClick={nav("payment")}>View payment receipt</button>
  );
  const report = (
    <button
      onClick={next("issue", "account", "Customer reported a touch issue")}
    >
      Something isn’t right
    </button>
  );
  const expired = (
    <button onClick={next("expired")}>Demo: expire this hold</button>
  );
  const newTime = (
    <button onClick={nav("reschedule")}>Request another time</button>
  );
  const back = (path: string, label: string) => (
    <button className="back" onClick={nav(path)}>
      ← {label}
    </button>
  );
  if (page === "faq")
    return (
      <>
        {back("home", "All services")}
        <Title>Common questions</Title>
        <Item title="Is an estimate a booking?">
          No. We check the exact part and travel time. Review both before
          accepting.
        </Item>
        <Item title="How does payment work?">
          No real payment here. In the proposed flow a hosted checkout is
          verified before dispatch.
        </Item>
        <Item title="What happens at handoff?">
          Test the phone together. Report an issue immediately or from the
          service record later.
        </Item>
        <Action onClick={nav("account")}>My account</Action>
      </>
    );
  if (page === "payment" && paid(j))
    return (
      <>
        {back("account", "My account")}
        <Title>Payment receipt</Title>
        <p>Sample · #MM-1042 · Quote 02</p>
        <Bill />
        <Item title="Demo card •••• 4242">
          {p === "refund" ? "Refund pending" : "Payment received"} · This does
          not certify a successful repair.
        </Item>
      </>
    );
  if (p === "draft") {
    switch (page) {
      case "area":
      case "outside":
      case "offline": {
        const ok = page === "area",
          out = page === "outside";
        return (
          <>
            {back("home", "All services")}
            <Title>
              {ok
                ? "Where should we go?"
                : out
                  ? "Outside our area"
                  : "Route unavailable"}
            </Title>
            <p>Check a sample address in Queens or Long Island.</p>
            <img
              className="rounded-2xl w-full"
              src="/map.png"
              alt="Illustrative service area"
            />
            <strong>Service address</strong>
            <Item
              title={out ? "48 Example Road" : "12 Sample Lane"}
              onClick={nav("address")}
            >
              {out ? "Outside our route" : "Flushing, Queens, NY 11354"} ·
              Change
            </Item>
            <Note
              warn={!ok}
              title={
                ok
                  ? "In our service area"
                  : out
                    ? "No visit available"
                    : "Coverage not confirmed"
              }
            >
              {ok
                ? "We’ll confirm a time after reviewing your request."
                : out
                  ? "Choose another sample address."
                  : "Retry or ask for a manual check."}
            </Note>
            <Action onClick={nav(ok ? "phone" : out ? "address" : "area")}>
              {ok
                ? "Continue to phone details"
                : out
                  ? "Try a different address"
                  : "Try again"}
            </Action>
            {page === "offline" && (
              <button onClick={nav("check")}>Request a coverage check</button>
            )}
          </>
        );
      }
      case "check":
        return (
          <>
            <Title>Coverage check requested</Title>
            <Note title="Sample only">
              No address was sent and no visit booked.
            </Note>
            <Action onClick={nav("area")}>Return to coverage</Action>
          </>
        );
      case "address":
        return (
          <>
            {back("area", "Coverage")}
            <Title>Choose an address</Title>
            <Item title="12 Sample Lane" onClick={nav("area")}>
              In area
            </Item>
            <Item title="48 Example Road" onClick={nav("outside")}>
              Outside area
            </Item>
            <Item title="Simulate outage" onClick={nav("offline")}>
              12 Sample Lane
            </Item>
          </>
        );
      case "phone":
        return (
          <>
            {back("area", "Coverage")}
            <Title>Phone & damage</Title>
            <label>
              Phone model
              <select
                value={j.model}
                onChange={(e) => choose({ model: e.target.value })}
              >
                {[
                  "iPhone 14",
                  "Samsung Galaxy S24",
                  "Google Pixel 8",
                  "Other / unlisted model",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              What’s wrong?
              <select
                value={j.problem}
                onChange={(e) => choose({ problem: e.target.value })}
              >
                {[
                  "Cracked screen",
                  "Battery trouble",
                  "Charging port",
                  "Other issue",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <hr />
            <strong>Damage photos · Optional</strong>
            <small>
              Show only the damage. Turn off the screen to keep personal details
              private.
            </small>
            {j.photo && <Photo photo={j.photo} />}
            <div className="flex justify-around">
              {j.photo && (
                <button onClick={() => choose({ photo: null })}>Remove</button>
              )}
              <button onClick={nav("photo")}>
                {j.photo ? "Replace sample photo" : "Add a sample photo"}
              </button>
            </div>
            <Action onClick={nav("estimate")}>
              {priced(j) ? "See estimate" : "Review phone details"}
            </Action>
            {j.photo && (
              <button onClick={() => choose({ photo: null }, "estimate")}>
                Continue without photos
              </button>
            )}
          </>
        );
      case "photo":
      case "failed":
        return (
          <>
            {back("phone", "Phone & damage")}
            <Title>
              {busy
                ? "Adding sample photo"
                : page === "failed"
                  ? "Photo didn’t upload"
                  : "Add a damage photo"}
            </Title>
            {busy ? (
              <progress aria-label="Sample upload" />
            ) : page === "failed" ? (
              <>
                <Note title="No photo attached" warn>
                  Your phone and issue are saved.
                </Note>
                <Action onClick={() => setBusy(true)}>
                  Retry sample photo
                </Action>
              </>
            ) : (
              <>
                <p>
                  Both options use a sample close-up. No camera or file access
                  is requested.
                </p>
                <Item title="Take a photo" onClick={() => setBusy(true)} />
                <Item title="Choose a photo" onClick={() => setBusy(true)} />
                <button onClick={() => choose({ photo: null }, "failed")}>
                  Try a failed upload
                </button>
              </>
            )}
            {!busy && (
              <button onClick={() => choose({ photo: null }, "estimate")}>
                Continue without photos
              </button>
            )}
          </>
        );
      case "estimate":
        return (
          <>
            {back("phone", "Phone & damage")}
            <Title>
              {priced(j) ? "Your repair estimate" : "Manual quote needed"}
            </Title>
            <p>
              Sample only. We’ll confirm parts, cost and a time before payment.
            </p>
            {details}
            <Photo photo={j.photo} />
            {priced(j) ? (
              <Bill estimate />
            ) : (
              <Note title="No payment due">
                We need to check your phone and compatible parts before quoting.
              </Note>
            )}
            <Action onClick={nav("login")}>Continue to request</Action>
            <small>A request does not reserve an appointment.</small>
          </>
        );
      case "signup":
      case "login":
      case "recover":
        return (
          <>
            {back("estimate", "Estimate")}
            <Title>
              {page === "recover"
                ? "Recover access"
                : page === "signup"
                  ? "Create an account"
                  : "Save your repair"}
            </Title>
            {details}
            <Item title="jordan@example.com">Sample account only</Item>
            <p>
              Use a one-time link from another trusted device if your phone is
              broken. No email will be sent.
            </p>
            <Action onClick={nav("verify")}>
              {page === "recover"
                ? "Try sample recovery"
                : page === "signup"
                  ? "Create sample account"
                  : "Send sample sign-in link"}
            </Action>
            <button onClick={nav(page === "login" ? "signup" : "login")}>
              {page === "login" ? "Create an account" : "Sign in"}
            </button>
            {page !== "recover" && (
              <button onClick={nav("recover")}>Trouble signing in?</button>
            )}
          </>
        );
      case "verify":
        return (
          <>
            {back("login", "Sign in")}
            <Title>Check your email</Title>
            <Note title="Sample link ready">
              jordan@example.com · No email sent.
            </Note>
            {details}
            <Action onClick={nav(priced(j) ? "schedule" : "review")}>
              Open sample link
            </Action>
          </>
        );
      case "schedule":
        return (
          <>
            {back("login", "Account")}
            <Title>When works for you?</Title>
            <p>
              Choose a preferred window in New York time. This isn’t a confirmed
              booking.
            </p>
            {details}
            {windows.map((v) => (
              <Item
                key={v}
                title={v}
                active={j.window === v}
                onClick={() => choose({ window: v })}
              >
                {j.window === v ? "✓ Preferred time" : "Afternoon visit"}
              </Item>
            ))}
            <Item
              title={
                j.parking ? "✓ Use the side driveway" : "Add a parking note"
              }
              onClick={() => choose({ parking: !j.parking })}
            >
              Optional · Sample note for assigned staff only
            </Item>
            <Action disabled={!j.window} onClick={nav("review")}>
              Review request
            </Action>
          </>
        );
      case "review":
        return (
          <>
            {back(priced(j) ? "schedule" : "estimate", "Edit details")}
            <Title>Review your request</Title>
            {details}
            <Photo photo={j.photo} />
            {priced(j) && (
              <Item
                title={j.window || "Choose a time"}
                onClick={nav("schedule")}
              >
                {j.parking ? "Use the side driveway" : "No parking note"} · $129
                before tax
              </Item>
            )}
            <p>We’ll send a sample offer for review before any payment.</p>
            <Action
              disabled={priced(j) && !j.window}
              onClick={next(priced(j) ? "requested" : "manual")}
            >
              {priced(j) ? "Send sample request" : "Request manual review"}
            </Action>
          </>
        );
      default:
        return (
          <>
            <Title>My account</Title>
            <p>
              Jordan Lee · Sample account only. Preview a saved example below or
              start a repair.
            </p>
            <Action onClick={nav("area")}>Start a repair</Action>
            <Item title="Open sample offer" onClick={preview("offered")} />
            <Item title="Confirmed appointment" onClick={preview("booked")} />
            <Item title="Service history" onClick={preview("complete")} />
            <button onClick={nav("faq")}>Common questions</button>
          </>
        );
    }
  }
  if (page === "reschedule" && ["offered", "accepted", "expired"].includes(p))
    return (
      <>
        {back("account", "My account")}
        <Title>Request another time</Title>
        <p>The prior hold will be released. No payment will be taken.</p>
        <Item title={windows[1]}>Subject to availability</Item>
        <Action onClick={next("requested")}>Send new preference</Action>
      </>
    );
  if (page === "terms" && p === "offered")
    return (
      <>
        {back("account", "Offer")}
        <Title>Before you agree</Title>
        <p>MendMile · Sample terms 02 · Not a live contract</p>
        <Item title={appointment}>
          12 Sample Lane · $151.34 USD due before dispatch.
        </Item>
        <Item title="Changes and refunds">
          Proposed: full refund to the original method before departure. Owner
          review after dispatch.
        </Item>
        <Item title="At handoff">
          Test the display together. Proposed extra coverage is limited to
          verified faulty parts. Legal rights still apply.
        </Item>
        <Action onClick={next("accepted")}>Accept sample quote & terms</Action>
        {newTime}
      </>
    );
  if (page === "checkout" && (p === "accepted" || p === "declined"))
    return (
      <>
        {back("account", "Order summary")}
        <Title>Sample checkout</Title>
        <p>Hosted checkout simulation. Never enter card information here.</p>
        <Pair title="Total · USD" value="$151.34" />
        <Item title="Demo card •••• 4242">Test method only</Item>
        <Action onClick={next("pending")}>Simulate $151.34 payment</Action>
        <button
          onClick={() => {
            act({ type: "move", phase: "pending" });
            act({ type: "move", phase: "declined" }, "account");
          }}
        >
          Simulate a decline
        </button>
      </>
    );
  switch (p) {
    case "manual":
      return (
        <>
          <Title>Manual review requested</Title>
          {details}
          <Note title="No booking or payment">
            The owner needs to review this sample before quoting.
          </Note>
          <button onClick={nav("owner")}>Demo: owner review</button>
        </>
      );
    case "requested":
      return (
        <>
          <Title>Request received</Title>
          <Note title="Awaiting review">
            {j.window} is a preference, not an appointment.
          </Note>
          {details}
          <Action onClick={nav("owner")}>Demo: review as owner</Action>
        </>
      );
    case "offered":
      return (
        <>
          <Title>Your updated offer</Title>
          <p>Quote 02 · iPhone 14 · Cracked screen</p>
          <Note warn title="Two changes to review">
            {j.window} is unavailable. We can offer {appointment} ET. A
            compatible assembly costs $10 more.
          </Note>
          <Bill />
          <small>
            Previously $129 before tax. Held until Tue, Feb 9 at 5 PM ET.
          </small>
          <Action onClick={nav("terms")}>Review terms</Action>
          {newTime}
          {expired}
        </>
      );
    case "accepted":
    case "declined":
      return (
        <>
          <Title>
            {p === "declined" ? "Payment declined" : "Ready for checkout"}
          </Title>
          <Note warn={p === "declined"} title="Not confirmed">
            {appointment} ET · Quote 02 accepted. No charge completed.
          </Note>
          <Bill />
          <Action onClick={nav("checkout")}>Open sample checkout</Action>
          {p === "accepted" && newTime}
          {expired}
        </>
      );
    case "expired":
      return (
        <>
          <Title>This offer expired</Title>
          <Note warn title="No appointment booked">
            The van and screen have been released.
          </Note>
          {newTime}
        </>
      );
    case "pending":
      return (
        <>
          <Title>Checking payment</Title>
          <Note warn title="Verification pending">
            Please don’t pay again. A checkout return alone cannot confirm a
            visit.
          </Note>
          <Pair title="Being checked" value="$151.34 USD" />
          <Action onClick={next("booked")}>Demo: payment verified</Action>
          <button onClick={next("late")}>Demo: payment after expiry</button>
        </>
      );
    case "late":
    case "refund":
      return (
        <>
          <Title>
            {p === "late" ? "Payment needs review" : "Visit cancelled"}
          </Title>
          <Note warn title="No dispatch">
            {p === "late"
              ? "Payment arrived after expiry. Do not pay again. Owner review is required."
              : "Refund pending to the original method."}
          </Note>
          {receipt}
          <button onClick={nav("exceptions")}>Demo: owner review</button>
        </>
      );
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
    case "complete":
      return (
        <>
          <Title>Service history</Title>
          <Note title="Repair complete">
            Feb 10 · Customer confirmed and Alex witnessed all three checks.
          </Note>
          <Item title="iPhone 14 · Screen replaced">
            S14-B · Lot Q27 · Unit 084
          </Item>
          {checks.map((c) => (
            <Pair key={c} title={c} value="Passed" />
          ))}
          {receipt}
          {page === "claim" ? (
            <>
              <Item title="Sample report">
                Screen flickers at low brightness. A prior pass doesn’t rule out
                a later defect.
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
            <button onClick={nav("claim")}>
              Report a part or repair issue
            </button>
          )}
        </>
      );
  }
}
