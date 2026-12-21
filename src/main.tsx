import { useEffect, useReducer, useState } from "react";
import { createRoot } from "react-dom/client";
import { IconLayoutGrid } from "@tabler/icons-react";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import Home from "./Home";
import { Customer } from "./Customer";
import { Owner, Tech, ownerPages } from "./Staff";
import { Scene } from "./ui";
import { demo, initial } from "./demo";
import type { View } from "./demo";
const route = () => location.hash.slice(1) || "home";
function App() {
  const [page, setPage] = useState(route);
  const [job, dispatch] = useReducer(demo.update, initial);
  const go = (path: string) => {
    location.hash = path;
  };
  const act: View["act"] = (action, path) => {
    dispatch(action);
    if (path) go(path);
  };
  useEffect(() => {
    const change = () => setPage(route());
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    const main = document.querySelector("main");
    if (main) {
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
    }
  }, [page, job.phase, job.checks]);
  const home = page === "home",
    tech = ["tech", "part"].includes(page),
    owner = ownerPages.includes(page);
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
  const view = { page, job, go, act };
  const start = () => go(job.phase === "draft" ? "area" : "account");
  return (
    <div className={home ? "landing" : ""}>
      <header>
        <div className="demo">Prototype — no real bookings or payments</div>
        <nav className="wrap">
          <button className="brand" onClick={() => go("home")}>
            <b>M</b>MendMile
          </button>
          {home ? (
            <>
              <button className="account" onClick={() => go("account")}>
                My account
              </button>
              <button className="mobile" onClick={() => go("faq")}>
                FAQs
              </button>
              {[
                ["Services", "services"],
                ["How it works", "process"],
                ["Coverage", "coverage"],
              ].map(([t, id]) => (
                <button
                  key={id}
                  className="desktop"
                  onClick={() => document.getElementById(id!)?.scrollIntoView()}
                >
                  {t}
                </button>
              ))}
              <button className="outlineBtn desktop" onClick={start}>
                Get an estimate
              </button>
            </>
          ) : (
            <button
              className="flex items-center gap-2"
              onClick={() => go(owner ? "owner" : tech ? "tech" : "home")}
            >
              <IconLayoutGrid color="#82ffd3" size={18} />
              {owner ? "Owner workspace" : tech ? "My stops" : "All services"}
            </button>
          )}
        </nav>
      </header>
      {home ? (
        <Home start={start} />
      ) : owner ? (
        <Owner {...view} />
      ) : (
        <main className={"workspace " + (tech ? "technician" : "")}>
          <aside>
            <div className="desktop rail">
              <div className="eyebrow">QUEENS　/　LONG ISLAND</div>
              <h2>
                {tech ? "Van 01" : booking ? "Phone repair." : "Your repair,"}
                <br />
                <span>
                  {tech
                    ? "Alex Rivera"
                    : booking
                      ? "At your door."
                      : "in one place."}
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
                  <span>#MM-1042</span>
                </div>
              )}
            </div>
          </aside>
          <div className="formzone">
            <section className="panel" key={page}>
              {tech ? <Tech {...view} /> : <Customer {...view} />}
            </section>
          </div>
        </main>
      )}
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
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
