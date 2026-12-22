import { Action, Item, Title } from "../../components";
import type { View } from "../../navigation";
import { inventory } from "../../mocks/demo";
export function RequestQueue(view: View) {
  const { job: j, act, go } = view;
  const p = j.phase;
  const stock = inventory(j);
  const nav = (s: string) => () => go(s);
  const customer = (
    <button onClick={nav("account")}>Demo: customer account</button>
  );
  const exception = ["late", "refund", "issue", "claim", "paused"].includes(p);
  return (
    <>
      <Title>Requests</Title>
      <p>Review the next action before committing the van or a part.</p>
      <div className="stats">
        {[
          ["Needs a quote", Number(["requested", "manual"].includes(p)), "job"],
          ["Screens available", stock.available, "stock"],
          ["Exceptions", Number(exception), "exceptions"],
        ].map(([label, n, path]) => (
          <button key={label} onClick={nav(String(path))}>
            {label}
            <b>{n}</b>
          </button>
        ))}
      </div>
      <h2>Action queue</h2>
      {p === "draft" ? (
        <Action onClick={() => act({ type: "preview", phase: "requested" })}>
          Load sample request
        </Action>
      ) : (
        <Item
          title={`#${j.id} · Jordan Lee`}
          onClick={nav(exception ? "exceptions" : "job")}
        >
          {j.model} · {j.problem} · {p}
        </Item>
      )}
      <Item title="S14-B · Reorder watch" onClick={nav("stock")}>
        {stock.available} compatible display available
      </Item>
      {customer}
    </>
  );
}
