import { Inventory } from "./Inventory";
import { Exceptions } from "./Exceptions";
import { Dispatch } from "./Dispatch";
import { Calendar } from "./Calendar";
import { Assignment } from "./Assignment";
import { Quote } from "./Quote";
import { RequestDetails } from "./RequestDetails";
import { RequestQueue } from "./RequestQueue";
import { Note, Pair, Scene, Title } from "../../components";
import type { View } from "../../navigation";
import { canDispatch } from "../../mocks/demo";
export function Owner(view: View) {
  const { job: j, page, go } = view;

  const ready = canDispatch(j);
  const nav = (s: string) => () => go(s);
  const navLabels = [
    "Requests",
    "Calendar",
    "Inventory",
    "Exceptions",
    "Dispatch",
  ];
  const panels: Record<string, typeof RequestQueue> = {
    stock: Inventory,
    movement: Inventory,
    exceptions: Exceptions,
    dispatch: Dispatch,
    calendar: Calendar,
    assign: Assignment,
    quote: Quote,
    job: RequestDetails,
  };
  const Panel = panels[page] ?? RequestQueue;
  const emptyRequest =
    j.phase === "draft" &&
    ["job", "quote", "assign", "dispatch"].includes(page);
  return (
    <main className="owner">
      <aside>
        <b className="eyebrow">VAN 01 / QUEENS</b>
        {["owner", "calendar", "stock", "exceptions", "dispatch"].map(
          (s, i) => (
            <button
              key={s}
              onClick={nav(s)}
              aria-current={page === s ? "page" : undefined}
            >
              0{i + 1}　{navLabels[i]}
            </button>
          ),
        )}
        <Scene />
      </aside>
      <div className="ownerbody">
        <section className="panel">
          {emptyRequest ? (
            <>
              <Title>No requests yet</Title>
              <p>Requests appear here after the customer submits them.</p>
              <button onClick={nav("owner")}>Back to requests</button>
            </>
          ) : (
            <Panel {...view} />
          )}
        </section>
        <section className="panel">
          <h2>Van 01</h2>
          <Pair title="Technician" value="Alex Rivera" />
          <Pair title="Location" value="Queens" />
          <Pair title="Unit 084" value={j.part} />
          <Note
            warn={!ready}
            title={ready ? "Ready to dispatch" : "Dispatch locked"}
          >
            {ready
              ? "Verified sample payment."
              : "Only paid, confirmed stops can depart."}
          </Note>
          <button onClick={nav("dispatch")}>Review departure →</button>
          <button onClick={nav("owner")}>Request queue</button>
        </section>
      </div>
    </main>
  );
}
