import { Action, Note, Pair, Title } from "../../components";
import type { View } from "../../navigation";

import { canDispatch } from "../../mocks/demo";
export function Dispatch(view: View) {
  const { job: j, go } = view;
  const p = j.phase;
  const ready = canDispatch(j);
  const nav = (s: string) => () => go(s);
  const customer = (
    <button onClick={nav("account")}>Demo: customer account</button>
  );
  return (
    <>
      <Title>Dispatch review</Title>
      <Note
        title={ready ? "Cleared for departure" : "Dispatch locked"}
        warn={!ready}
      >
        {ready
          ? "Payment verified · Van 01 · Alex Rivera · S14-B reserved."
          : "Requires a confirmed, paid booking with an assigned van and a held part. No manual override."}
      </Note>
      <Pair title={`Job #${j.id}`} value={p} />
      <Pair title="Unit 084" value={j.part} />
      {ready && <Action onClick={nav("tech")}>Demo: technician stops</Action>}
      {customer}
    </>
  );
}
