import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
import { canOffer } from "../../mocks/demo";
import { visitSlot } from "../../mocks/vanSchedule";
export function Calendar(view: View) {
  const { job: j, act, go } = view;
  const p = j.phase;
  const slot = visitSlot(j);
  return (
    <>
      <Title>Van calendar</Title>
      <p>Wednesday, February 10 · New York time</p>
      {slot ? (
        <>
          <Item title="8:30–9 AM">Travel to Flushing</Item>
          <Item title="9–11 AM · Alex Rivera">
            #{j.id} · {slot}
          </Item>
          <Item title="11–11:30 AM">Travel buffer</Item>
        </>
      ) : (
        <Item title="8:30–11:30 AM">Available</Item>
      )}
      <Item title="11:30 AM–1 PM">#1044 · Battery replacement</Item>
      {p !== "requested" ? (
        <button onClick={() => go("account")}>Demo: customer account</button>
      ) : j.offerReview === "unreviewed" ? (
        <Action onClick={() => go("quote")}>Review revised quote</Action>
      ) : j.offerReview === "approved" ? (
        <Action onClick={() => go("assign")}>Review assignment</Action>
      ) : canOffer(j) ? (
        <Action
          onClick={() => act({ type: "move", phase: "offered" }, "account")}
        >
          Hold & send sample offer
        </Action>
      ) : (
        <p>No compatible screen available. No hold was placed.</p>
      )}
    </>
  );
}
