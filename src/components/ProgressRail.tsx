import type { View } from "../navigation";
import { Scene } from "./Scene";
export function ProgressRail({
  job,
  page,
  tech,
}: Pick<View, "job" | "page"> & { tech: boolean }) {
  const booking =
    job.phase === "draft" &&
    [
      "area",
      "outside",
      "offline",
      "check",
      "address",
      "phone",
      "photo",
      "failed",
      "estimate",
    ].includes(page);
  const steps = booking
    ? ["Coverage", "Phone & damage", "Estimate"]
    : [
        "Your account",
        "Request a visit",
        "Review & pay",
        "Track repair",
        "Service history",
      ];
  const step = booking
    ? page === "estimate"
      ? 2
      : ["phone", "photo", "failed"].includes(page)
        ? 1
        : 0
    : job.phase === "draft"
      ? ["schedule", "review"].includes(page)
        ? 1
        : 0
      : ["requested", "manual"].includes(job.phase)
        ? 1
        : ["complete", "claim"].includes(job.phase)
          ? 4
          : [
                "offered",
                "pending",
                "declined",
                "accepted",
                "expired",
                "late",
              ].includes(job.phase)
            ? 2
            : 3;
  return (
    <aside>
      <div className="desktop rail">
        <div className="eyebrow">QUEENS　/　LONG ISLAND</div>
        <h2>
          {tech ? "Van 01" : booking ? "Phone repair." : "Your repair,"}
          <br />
          <span>
            {tech ? "Alex Rivera" : booking ? "At your door." : "in one place."}
          </span>
        </h2>
        {!tech &&
          steps.map((t, i) => (
            <div className={"step " + (step >= i ? "done" : "")} key={t}>
              <b>{step > i ? "✓" : i + 1}</b>
              <div>
                {t}
                {booking && (
                  <small>
                    {
                      [
                        "Check the service address",
                        "Describe the issue and add a photo",
                        "Review the sample price",
                      ][i]
                    }
                  </small>
                )}
              </div>
            </div>
          ))}
      </div>
      <Scene />
      <div className="mobile">
        {booking ? (
          <div className="progress">
            {steps.map((v, i) => (
              <span key={v} className={step >= i ? "done" : ""}>
                {step > i ? "✓" : i + 1}　{v}
              </span>
            ))}
          </div>
        ) : (
          <div className="flex justify-between eyebrow">
            <span>{tech ? "Technician / Van 01" : steps[step]}</span>
            <span>#MM-{job.id}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
