import { IconLayoutGrid } from "@tabler/icons-react";
export function Header({
  home,
  owner,
  tech,
  start,
  resume,
  go,
}: {
  home: boolean;
  owner: boolean;
  tech: boolean;
  start: () => void;
  resume: boolean;
  go: (path: string) => void;
}) {
  return (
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
              {resume ? "View current repair" : "Get an estimate"}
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
  );
}
