import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
import { appointment } from "../../mocks/demo";
export function Assignment(view: View) {
  const { go } = view;

  const nav = (s: string) => () => go(s);
  return (
    <>
      <Title>Assign the visit</Title>
      <p>{appointment} ET · Includes 30 minutes of travel each way.</p>
      <Item title="Alex Rivera · AR-07" active>
        Qualified · Available · Van 01
      </Item>
      <Item title="Other technician">Outside shift · Not available</Item>
      <Action onClick={nav("calendar")}>Assign Alex & review route</Action>
    </>
  );
}
