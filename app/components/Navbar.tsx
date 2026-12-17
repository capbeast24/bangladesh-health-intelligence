
import type { ReactNode } from "react";
import Link from "next/link";

type NavbarProps = {
  children?: ReactNode;
  className?: string;
};

export default function Navbar({
  children,
  className = "",
}: NavbarProps) {
  return (
    <header className={className}>
      {children ?? (
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#172B43]"
          >
            Bangladesh Health Intelligence
          </Link>

          <div className="flex items-center gap-6 text-sm text-[#526174]">
            <Link href="/">Home</Link>
            <Link href="/knowledge">Knowledge</Link>
            <Link href="/about">About</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
