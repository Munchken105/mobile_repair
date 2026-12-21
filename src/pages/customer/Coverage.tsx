import { customerControls } from "../../components/customerControls";
import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
export function Coverage(view: View) {
  const { page } = view;
  const { nav, back } = customerControls(view);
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
            {out ? "Outside our route" : "Flushing, Queens, NY 11354"} · Change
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
  }
}
