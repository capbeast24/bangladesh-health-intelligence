
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-[#E5E3DC] bg-[#FAFAF7]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center bg-[#172B43] text-white font-serif text-xl">
            B
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-wide">
              BHI
            </h1>
            <p className="text-[9px] tracking-[0.2em] text-[#687586]">
              BANGLADESH HEALTH INTELLIGENCE
            </p>
          </div>
        </Link>

        <div className="hidden gap-8 text-sm md:flex">
          <Link href="/" className="hover:text-[#9A7545]">Home</Link>
          <Link href="/knowledge" className="hover:text-[#9A7545]">Knowledge</Link>
          <Link href="/health" className="hover:text-[#9A7545]">Health in Bangladesh</Link>
          <Link href="/about" className="hover:text-[#9A7545]">About</Link>
        </div>
      </nav>
    </header>
  );
}
