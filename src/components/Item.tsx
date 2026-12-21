import type { ReactNode } from "react";
import { IconChevronRight } from "@tabler/icons-react";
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
