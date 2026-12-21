import { Help } from "./Help";
import { PaymentReceipt } from "./PaymentReceipt";
import { Coverage } from "./Coverage";
import { Device } from "./Device";
import { DamagePhotos } from "./DamagePhotos";
import { Access } from "./Access";
import { Schedule } from "./Schedule";
import { ServiceHistory } from "./ServiceHistory";
import { Visit } from "./Visit";
import { Checkout } from "./Checkout";
import type { View } from "../../navigation";
import { paid } from "../../mocks/demo";
export function Customer(view: View) {
  const { page, job } = view;
  const p = job.phase;
  if (page === "faq") return <Help {...view} />;
  if (page === "payment" && paid(job)) return <PaymentReceipt {...view} />;
  if (p === "draft") {
    switch (page) {
      case "area":
      case "outside":
      case "offline":
      case "check":
      case "address":
        return <Coverage {...view} />;
      case "phone":
      case "estimate":
        return <Device {...view} />;
      case "photo":
      case "failed":
        return <DamagePhotos {...view} />;
      case "schedule":
      case "review":
        return <Schedule {...view} />;
      default:
        return <Access {...view} />;
    }
  }
  if (p === "complete") return <ServiceHistory {...view} />;
  if (
    [
      "booked",
      "travel",
      "repair",
      "testing",
      "customer",
      "witness",
      "issue",
      "paused",
      "claim",
    ].includes(p)
  )
    return <Visit {...view} />;
  return <Checkout {...view} />;
}
