import { customerControls } from "../../components/customerControls";
import { Item, Bill, Title } from "../../components";
import type { View } from "../../navigation";
export function PaymentReceipt(view: View) {
  const p = view.job.phase;
  const { back } = customerControls(view);
  return (
    <>
      {back("account", "My account")}
      <Title>Payment receipt</Title>
      <p>Sample · #MM-1042 · Quote 02</p>
      <Bill />
      <Item title="Demo card •••• 4242">
        {p === "refund" ? "Refund pending" : "Payment received"} · This does not
        certify a successful repair.
      </Item>
    </>
  );
}
