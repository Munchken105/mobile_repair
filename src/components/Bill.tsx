import { Pair } from "./Pair";
export function Bill({ estimate = false }: { estimate?: boolean }) {
  return (
    <div className="grid gap-3">
      <Pair title="Screen assembly" value={estimate ? "$89.00" : "$99.00"} />
      <Pair title="Labor" value="$40.00" />
      <Pair title="Travel" value="Included" />
      {!estimate && <Pair title="Sample tax" value="$12.34" />}
      <div className="border-t border-indigo-100 pt-3 text-xl">
        <Pair
          title={estimate ? "Est. before tax" : "Total · USD"}
          value={estimate ? "$129.00" : "$151.34"}
        />
      </div>
    </div>
  );
}
