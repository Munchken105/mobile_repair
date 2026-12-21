import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
import { inventory } from "../../mocks/demo";
export function Calendar(view: View) {
  const { job: j, act, go } = view;
  const p = j.phase;
  const stock = inventory(j);
  const nav = (s: string) => () => go(s);
  const customer = (
    <button onClick={nav("account")}>Demo: customer account</button>
  );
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
          onClick={() => act({ type: "move", phase: "offered" }, "account")}
        >
          Hold & send sample offer
        </Action>
      ) : (
        customer
      )}
    </>
  );
}
