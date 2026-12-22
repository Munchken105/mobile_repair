import { useState } from "react";
import { IconLock, IconMapPin } from "@tabler/icons-react";
import { Action } from "../components";
import { services } from "../data/services";
export default function Home({
  start,
  resume,
}: {
  start: () => void;
  resume: boolean;
}) {
  const [idx, select] = useState(0);
  const [name, Icon, top, bottom, desc] = services[idx]!;
  return (
    <main className="home">
      <section className="hero">
        <div className="wrap relative">
          <div className="hero-copy">
            <div className="eyebrow flex gap-2 items-center">
              <IconMapPin size={19} /> Queens &nbsp; / &nbsp; Long Island
            </div>
            <h1>
              Phone repair.
              <br />
              <span>At your door.</span>
            </h1>
            <p>
              Tell us what broke. Get an estimate, request a time
              <br className="hidden xl:block" /> and test the repair with us
              before we leave.
            </p>
            <div className="flex gap-8 items-center">
              <Action onClick={start}>
                {resume ? "View current repair" : "Get an estimate"}
              </Action>
              <button
                onClick={() =>
                  document.getElementById("services")?.scrollIntoView()
                }
              >
                Explore services ↓
              </button>
            </div>
          </div>
          <div className="city">
            <img src="/city.png" alt="" />
            <img className="van" src="/van.svg" alt="Mobile repair van" />
          </div>
        </div>
      </section>
      <section id="services" className="wrap directory">
        <div className="eyebrow mobile">Queens &nbsp; / &nbsp; Long Island</div>
        <h2>
          <span className="desktop">Explore services</span>
          <span className="mobile">Choose a service</span>
        </h2>
        <p>Only phone repair is available in this demo.</p>
        <div className="browse">
          <div className="apps">
            {services.map(([label, Symbol, a, b], i) => (
              <button
                key={label}
                aria-label={label + (i ? " · Coming soon" : "")}
                aria-pressed={idx === i}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") select(i);
                }}
                onFocus={() => select(i)}
                onClick={() => (i ? select(i) : start())}
              >
                <span
                  className="tile"
                  style={{ background: "linear-gradient(" + a + "," + b + ")" }}
                >
                  <Symbol size="60%" stroke={2} />
                  {i > 0 && (
                    <i>
                      <IconLock size={13} />
                    </i>
                  )}
                </span>
                {label}
              </button>
            ))}
          </div>
          <div className="preview" aria-live="polite">
            <div className="desktop">
              <div className="flex items-center gap-4">
                <span
                  className="tile"
                  style={{
                    background: "linear-gradient(" + top + "," + bottom + ")",
                  }}
                >
                  <Icon size={30} />
                </span>
                <b className="eyebrow">
                  {idx ? "Coming soon" : "Sample available"}
                </b>
              </div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
            <div className="mobile">
              <div className="flex items-center gap-3">
                {!idx && <img src="/van.svg" width="100" alt="" />}
                <div>
                  <strong>
                    {idx
                      ? name + " · Coming soon"
                      : "Phone repair at your door"}
                  </strong>
                  <small>
                    {idx
                      ? desc
                      : resume
                        ? "Continue your existing request."
                        : "See a sample price in 3 steps."}
                  </small>
                </div>
              </div>
            </div>
            <Action onClick={start}>
              {resume
                ? "View current repair"
                : idx
                  ? "Get a phone estimate"
                  : "Get an estimate"}
            </Action>
          </div>
        </div>
      </section>
      <section id="process" className="wrap more">
        <div>
          <h2>How it works</h2>
          {[
            "Check your address",
            "Describe the damage",
            "Review your estimate",
          ].map((v, i) => (
            <div className="step" key={v}>
              <b>{i + 1}</b>
              {v}
            </div>
          ))}
        </div>
        <div id="coverage" className="map">
          <div>
            <strong>Queens & Long Island</strong>
            <small>Illustration only. Check your sample address.</small>
            <button onClick={start}>
              {resume ? "View current repair →" : "Check area →"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
