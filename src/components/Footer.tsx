import type { View } from "../navigation";
export function Footer({ go, act }: Pick<View, "go" | "act">) {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center justify-center gap-x-6">
        <strong>Demo views</strong>
        {["account", "owner", "tech", "faq"].map((v, i) => (
          <button key={v} onClick={() => go(v)}>
            {["Customer", "Owner", "Technician", "FAQs"][i]}
          </button>
        ))}
        <button onClick={() => act({ type: "reset" }, "home")}>
          Reset demo
        </button>
      </div>
    </footer>
  );
}
