import { customerControls } from "../../components/customerControls";
import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
export function Help(view: View) {
  const { nav, back } = customerControls(view);
  return (
    <>
      {back("home", "All services")}
      <Title>Common questions</Title>
      <Item title="Is an estimate a booking?">
        No. We check the exact part and travel time. Review both before
        accepting.
      </Item>
      <Item title="How does payment work?">
        No real payment here. In the proposed flow a hosted checkout is verified
        before dispatch.
      </Item>
      <Item title="What happens at handoff?">
        Test the phone together. Report an issue immediately or from the service
        record later.
      </Item>
      <Action onClick={nav("account")}>My account</Action>
    </>
  );
}
