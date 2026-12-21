import { customerControls } from "../../components/customerControls";
import { Action, Item, Photo, Title } from "../../components";
import type { View } from "../../navigation";
import { priced, windows } from "../../mocks/demo";
export function Schedule(view: View) {
  const { job: j, page } = view;
  const { nav, next, choose, details, back } = customerControls(view);
  switch (page) {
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
            title={j.parking ? "✓ Use the side driveway" : "Add a parking note"}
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
            <Item title={j.window || "Choose a time"} onClick={nav("schedule")}>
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
  }
}
