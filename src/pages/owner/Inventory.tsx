import { Action, Item, Note, Pair, Title } from "../../components";
import type { View } from "../../navigation";
import { inventory } from "../../mocks/demo";
export function Inventory(view: View) {
  const { job: j, page, go } = view;
  const stock = inventory(j);
  const nav = (s: string) => () => go(s);
  return (
    <>
      <Title>Van inventory</Title>
      <Item title="S14-B · iPhone 14 display">
        Lot Q27 · Bin A-04 · Supplier NY-04
      </Item>
      <Pair title="On hand" value={String(stock.onHand)} />
      <Pair title="Reserved" value={String(stock.reserved)} />
      <Pair title="Quarantined" value={String(stock.quarantined)} />
      <Pair title="Available" value={String(stock.available)} />
      <Note warn title="Reorder soon">
        Threshold: 1 available. Do not substitute a Pro display.
      </Note>
      {page === "stock" ? (
        <>
          <Item title="S14-A · Original assembly">Out of stock</Item>
          <Item title="B14 · Battery">4 available · 1 reserved</Item>
          <Action onClick={nav("movement")}>Inspect S14-B movements</Action>
        </>
      ) : (
        <>
          <h2>Movement log</h2>
          {j.log
            .slice()
            .reverse()
            .map((v, i) => (
              <Item key={i} title={v} />
            ))}
        </>
      )}
    </>
  );
}
