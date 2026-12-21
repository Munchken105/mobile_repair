import type { View } from "../navigation";
import type { Job, Phase } from "../mocks/demo";
import { Item } from "./Item";
export function customerControls({ job: j, go, act, page }: View) {
  const nav = (path: string) => () => go(path);
  const next =
    (phase: Phase, path = "account", reason = "") =>
    () =>
      act({ type: "move", phase, reason }, path);
  const preview = (phase: "offered" | "booked" | "complete") => () =>
    act({ type: "preview", phase }, "account");
  const choose = (
    patch: Partial<
      Pick<Job, "photo" | "window" | "model" | "problem" | "parking">
    >,
    path = page,
  ) => act({ type: "draft", patch }, path);
  const details = (
    <Item title={j.model + " · " + j.problem}>
      12 Sample Lane, Flushing, Queens
    </Item>
  );
  const receipt = (
    <button onClick={nav("payment")}>View payment receipt</button>
  );
  const report = (
    <button
      onClick={next("issue", "account", "Customer reported a touch issue")}
    >
      Something isn’t right
    </button>
  );
  const expired = (
    <button onClick={next("expired")}>Demo: expire this hold</button>
  );
  const newTime = (
    <button onClick={nav("reschedule")}>Request another time</button>
  );
  const back = (path: string, label: string) => (
    <button className="back" onClick={nav(path)}>
      ← {label}
    </button>
  );
  return {
    nav,
    next,
    preview,
    choose,
    details,
    receipt,
    report,
    expired,
    newTime,
    back,
  };
}
