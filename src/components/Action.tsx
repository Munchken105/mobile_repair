import type { ReactNode } from "react";
import { IconArrowRight } from "@tabler/icons-react";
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
