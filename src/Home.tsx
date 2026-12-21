import { useState } from "react";
import {
  IconDeviceMobileBolt,
  IconDroplet,
  IconBolt,
  IconBuildingWarehouse,
  IconHome,
  IconHome2,
  IconDeviceDesktop,
  IconTruckDelivery,
  IconWall,
  IconShovel,
  IconBug,
  IconCamera,
  IconLock,
  IconMapPin,
} from "@tabler/icons-react";
import { Action } from "./ui";
const services = [
  [
    "Phone repair",
    IconDeviceMobileBolt,
    "#16c78c",
    "#00785e",
    "Screen damage, battery trouble or something else? Start with a sample estimate.",
  ],
  [
    "Plumbing",
    IconDroplet,
    "#54caff",
    "#1264d9",
    "Leaks, drains and fixture repairs.",
  ],
  [
    "Electrical",
    IconBolt,
    "#ffcc38",
    "#ef6200",
    "Electrical troubleshooting and lighting.",
  ],
  [
    "Garage doors",
    IconBuildingWarehouse,
    "#9f8afa",
    "#4939aa",
    "Garage door repairs and openers.",
  ],
  [
    "Home improvement",
    IconHome,
    "#ff9474",
    "#e94035",
    "Small improvements and home repairs.",
  ],
  ["Roofing", IconHome2, "#f36e9d", "#aa184a", "Roof inspections and repairs."],
  [
    "Computer & IT",
    IconDeviceDesktop,
    "#6883a4",
    "#26354f",
    "Device setup and computer support.",
  ],
  [
    "Moving",
    IconTruckDelivery,
    "#35dfdf",
    "#007f85",
    "Moving and local transport.",
  ],
  [
    "Concrete",
    IconWall,
    "#b4a496",
    "#64544e",
    "Walkways, driveways and repairs.",
  ],
  [
    "Excavation",
    IconShovel,
    "#ffb331",
    "#c35602",
    "Site preparation and grading.",
  ],
  [
    "Pest control",
    IconBug,
    "#b4dc5c",
    "#448116",
    "Home pest inspections and treatment.",
  ],
  [
    "Home tech",
    IconCamera,
    "#f27ee9",
    "#9029b4",
    "Camera installation, video doorbells, mesh Wi-Fi and smart-home setup.",
  ],
] as const;
export default function Home({ start }: { start: () => void }) {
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
              <Action onClick={start}>Get an estimate</Action>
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
            <img className="van" src="/van.png" alt="Mobile repair van" />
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
                {!idx && <img src="/van.png" width="100" alt="" />}
                <div>
                  <strong>
                    {idx
                      ? name + " · Coming soon"
                      : "Phone repair at your door"}
                  </strong>
                  <small>{idx ? desc : "See a sample price in 3 steps."}</small>
                </div>
              </div>
            </div>
            <Action onClick={start}>
              {idx ? "Get a phone estimate" : "Get an estimate"}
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
            <button onClick={start}>Check area →</button>
          </div>
        </div>
      </section>
    </main>
  );
}
