import { customerControls } from "../../components/customerControls";
import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
import { priced } from "../../mocks/demo";
export function Access(view: View & { showExamples: boolean }) {
  const { job: j, page } = view;
  const { nav, preview, details, back } = customerControls(view);
  switch (page) {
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
    default:
      return (
        <>
          <Title>My account</Title>
          <p>
            Jordan Lee · Sample account only.{" "}
            {view.showExamples
              ? "Preview a saved example below or start a repair."
              : "Continue your new request or review an earlier visit."}
          </p>
          <Action onClick={nav("area")}>Start a repair</Action>
          {view.showExamples && (
            <>
              <Item title="Open sample offer" onClick={preview("offered")} />
              <Item title="Confirmed appointment" onClick={preview("booked")} />
              <Item title="Service history" onClick={preview("complete")} />
            </>
          )}
          <button onClick={nav("faq")}>Common questions</button>
        </>
      );
  }
}
