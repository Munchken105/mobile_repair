import { useState } from "react";
import { Action, Item, Title } from "../../components";
import { customerControls } from "../../components/customerControls";
import { alternativeWindows } from "../../mocks/demo";
import type { View } from "../../navigation";

export function Reschedule(view: View) {
  const { job, act } = view;
  const { back } = customerControls(view);
  const [selected, select] = useState("");
  const options = alternativeWindows(job);
  return (
    <>
      {back("account", "My account")}
      <Title>Request another time</Title>
      <p>Choose a new preference in New York time. This is not a booking.</p>
      {options.map((window) => (
        <Item
          key={window}
          title={window}
          active={window === selected}
          onClick={() => select(window)}
        >
          {window === selected ? "✓ Preferred time" : "Subject to availability"}
        </Item>
      ))}
      <small>
        {job.phase === "expired"
          ? "Your previous hold has expired."
          : "Sending this request releases your current hold."}{" "}
        No payment will be taken.
      </small>
      <Action
        disabled={!selected}
        onClick={() => act({ type: "reschedule", window: selected }, "account")}
      >
        Send new preference
      </Action>
    </>
  );
}
