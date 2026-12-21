import type { ReactNode } from "react";
import {
  IconArrowRight,
  IconCircleCheck,
  IconAlertCircle,
  IconChevronRight,
} from "@tabler/icons-react";
export function Action({
  children,
  onClick,
  disabled = false,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button className="cta" disabled={disabled} onClick={onClick}>
      {children}
      <IconArrowRight size={21} />
    </button>
  );
}
export function Item({
  title,
  children,
  onClick,
  active = false,
}: {
  title: string;
  children?: ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  const content = (
    <>
      <span>
        <strong>{title}</strong>
        {children && <small>{children}</small>}
      </span>
      {onClick && <IconChevronRight className="shrink-0" size={19} />}
    </>
  );
  return onClick ? (
    <button className={"item " + (active ? "selected" : "")} onClick={onClick}>
      {content}
    </button>
  ) : (
    <div className="item">{content}</div>
  );
}
export function Note({
  title,
  children,
  warn = false,
}: {
  title: string;
  children: ReactNode;
  warn?: boolean;
}) {
  const Icon = warn ? IconAlertCircle : IconCircleCheck;
  return (
    <div role="status" className={"note " + (warn ? "warn" : "")}>
      <Icon className="shrink-0" />
      <div>
        <strong>{title}</strong>
        <small>{children}</small>
      </div>
    </div>
  );
}
export function Pair({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span>{title}</span>
      <strong className="text-right">{value}</strong>
    </div>
  );
}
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
export function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <img src="/city.png" alt="" />
      <img className="van" src="/van.png" alt="" />
    </div>
  );
}
export function Photo({ photo }: { photo: string | null }) {
  return photo ? (
    <div className="flex items-center gap-4 rounded-2xl bg-violet-50 p-3">
      <span className="overflow-hidden rounded-xl">
        <img
          src="/screen.png"
          width="56"
          height="56"
          className={photo.includes("close") ? "scale-150" : ""}
          alt=""
        />
      </span>
      <div>
        <strong>{photo}</strong>
        <small>Sample photo</small>
      </div>
    </div>
  ) : (
    <small>No photo attached</small>
  );
}
export function Title({ children }: { children: ReactNode }) {
  return <h1>{children}</h1>;
}
