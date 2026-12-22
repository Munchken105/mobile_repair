import { useEffect, useReducer, useState } from "react";
import Home from "./pages/Home";
import { Customer } from "./pages/customer/Customer";
import { Owner } from "./pages/owner/Owner";
import { Tech } from "./pages/technician/Tech";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ProgressRail } from "./components/ProgressRail";
import { ownerPages, type View } from "./navigation";
import {
  canStartAnother,
  initialSession,
  updateSession,
} from "./mocks/session";
const route = () => location.hash.slice(1) || "home";
export function App() {
  const [page, setPage] = useState(route);
  const [{ job, previous }, dispatch] = useReducer(
    updateSession,
    initialSession,
  );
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
  }, [page, job.phase, job.intake, job.checks]);
  const home = page === "home",
    tech = ["tech", "part"].includes(page),
    owner = ownerPages.includes(page);
  const view = { page, job, go, act };
  const resume = job.phase !== "draft" && !canStartAnother(job);
  const start = () => {
    if (canStartAnother(job)) dispatch({ type: "newRepair" });
    go(resume ? "account" : "area");
  };
  return (
    <div className={home ? "landing" : ""}>
      <Header
        go={go}
        home={home}
        owner={owner}
        tech={tech}
        start={start}
        resume={resume}
      />
      {home ? (
        <Home start={start} resume={resume} />
      ) : owner ? (
        <Owner {...view} />
      ) : (
        <main className={"workspace " + (tech ? "technician" : "")}>
          <ProgressRail job={job} page={page} tech={tech} />
          <div className="formzone">
            <section
              className="panel"
              key={page}
              onClickCapture={(event) => {
                // A repeated click may land on the next technician action.
                // Keyboard activation has detail 0 and remains available.
                if (tech && event.detail > 1) event.stopPropagation();
              }}
            >
              {tech ? (
                <Tech {...view} />
              ) : (
                <Customer {...view} previous={previous} start={start} />
              )}
            </section>
          </div>
        </main>
      )}
      <Footer go={go} act={act} />
    </div>
  );
}
