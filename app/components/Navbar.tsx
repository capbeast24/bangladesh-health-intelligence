
import type { ReactNode } from "react";

type NavbarProps = {
  children: ReactNode;
  className?: string;
};

export default function Navbar({
  children,
  className = "",
}: NavbarProps) {
  return (
    <header className={className}>
      {children}
    </header>
  );
}
