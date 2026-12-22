import { Action, Item, Note, Photo, Title } from "../../components";
import type { View } from "../../navigation";
export function RequestDetails(view: View) {
  const { job: j, go } = view;
  const p = j.phase;
  const nav = (s: string) => () => go(s);
  const customer = (
    <button onClick={nav("account")}>Demo: customer account</button>
  );
  const details = (
    <>
      <Item title={j.model + " · " + j.problem}>
        12 Sample Lane, Flushing · {j.window}
      </Item>
      <Photo photo={j.photo} />
      {j.parking && <small>Private note: Use the side driveway</small>}
    </>
  );
  return (
    <>
      <Title>Request #{j.id}</Title>
      {details}
      <Note title="Private attachment">
        Only the owner and assigned technician should see the sample damage
        photo.
      </Note>
      {p === "requested" ? (
        <Action onClick={nav("quote")}>Prepare revised quote</Action>
      ) : p === "manual" ? (
        <p>
          Check compatible parts and labor before setting a price. No automatic
          checkout.
        </p>
      ) : (
        customer
      )}
    </>
  );
}
