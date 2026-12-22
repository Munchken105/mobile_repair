import { customerControls } from "../../components/customerControls";
import { Item, Bill, Note, Title } from "../../components";
import type { View } from "../../navigation";
export function PaymentReceipt(view: View) {
  const p = view.job.phase;
  const { back } = customerControls(view);
  return (
    <>
      {back("account", "My account")}
      <Title>Payment receipt</Title>
      <p>Sample · #MM-{view.job.id} · Quote 02</p>
      {p === "late" && (
        <Note warn title="Payment under review · No visit booked">
          Payment arrived after the hold expired. Do not pay again.
        </Note>
      )}
      <Bill />
      <Item title="Demo card •••• 4242">
        {p === "refund" ? "Refund pending" : "Payment received"} · This does not
        certify a successful repair.
      </Item>
    </>
  );
}
