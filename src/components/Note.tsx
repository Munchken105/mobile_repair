import type { ReactNode } from "react";
import { IconCircleCheck, IconAlertCircle } from "@tabler/icons-react";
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
