import { customerControls } from "../../components/customerControls";
import { Action, Item, Note, Pair, Bill, Title } from "../../components";
import type { View } from "../../navigation";
import { appointment, windows } from "../../mocks/demo";
export function Checkout(view: View) {
  const { job: j, page, act } = view;
  const p = view.job.phase;
  const { nav, next, details, receipt, expired, newTime, back } =
    customerControls(view);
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
  }
}
