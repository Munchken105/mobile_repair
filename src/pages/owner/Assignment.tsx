import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
import { appointment } from "../../mocks/demo";
import { Quote } from "./Quote";
export function Assignment(view: View) {
  const { job, act, go } = view;
  if (job.phase !== "requested" || job.offerReview === "unreviewed")
    return <Quote {...view} />;

  return (
    <>
      <Title>Assign the visit</Title>
      <p>{appointment} ET · Includes 30 minutes of travel each way.</p>
      <Item title="Alex Rivera · AR-07" active>
        Qualified · Available · Van 01
      </Item>
      <Item title="Other technician">Outside shift · Not available</Item>
      {job.offerReview === "assigned" ? (
        <Action onClick={() => go("calendar")}>Review route</Action>
      ) : (
        <Action onClick={() => act({ type: "assignAlex" }, "calendar")}>
          Assign Alex & review route
        </Action>
      )}
    </>
  );
}
