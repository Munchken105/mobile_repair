import { useState } from "react";
import { Bill } from "./Bill";
import { Note } from "./Note";
import type { PreviousRepair } from "../mocks/session";
import { CompletedRecord } from "./CompletedRecord";

export function PreviousRepairs({ repairs }: { repairs: PreviousRepair[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  if (!repairs.length) return null;
  return (
    <>
      <hr />
      <h2>Earlier sample visits</h2>
      {repairs.map((repair) => {
        const open = expanded === repair.id;
        return (
          <div key={repair.id} className="grid gap-3">
            <button
              className="item"
              aria-expanded={open}
              onClick={() => setExpanded(open ? null : repair.id)}
            >
              <span>
                <strong>Previous repair #{repair.id}</strong>
                <small>
                  {repair.model} · {repair.problem}
                </small>
              </span>
              {open ? "−" : "+"}
            </button>
            {open && (
              <>
                {repair.phase === "complete" ? (
                  <CompletedRecord priorAttempts={repair.priorAttempts} />
                ) : (
                  <Note warn title="Visit cancelled">
                    Refund pending to the original method.
                  </Note>
                )}
                <strong>Sample payment receipt · #MM-{repair.id}</strong>
                <Bill />
              </>
            )}
          </div>
        );
      })}
    </>
  );
}
