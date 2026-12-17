
import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#172B43]">
      <Navbar className="border-b border-[#E5E3DC]">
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

          <div className="hidden gap-9 text-sm md:flex">
            <Link href="/">Home</Link>
            <Link href="/knowledge">Knowledge</Link>
            <Link href="/health">Health in Bangladesh</Link>
            <Link href="/about">About</Link>
          </div>
        </nav>
      </Navbar>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-28 md:grid-cols-2">
        <div>
          <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#9A7545]">
            STATISTICS · EPIDEMIOLOGY · PUBLIC HEALTH
          </p>

          <h2 className="max-w-2xl font-serif text-5xl leading-[1.15] md:text-7xl">
            Understanding health through statistical evidence.
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-[#687586]">
            An open knowledge platform exploring statistics,
            epidemiology, and health research in Bangladesh.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/knowledge"
              className="bg-[#172B43] px-7 py-4 text-sm text-white transition hover:bg-[#294766]"
            >
              Explore statistical knowledge →
            </Link>

            <Link
              href="/about"
              className="border border-[#C9C7BE] px-7 py-4 text-sm transition hover:bg-[#F0EFE9]"
            >
              About the project
            </Link>
          </div>
        </div>

        <div className="border-l border-[#DEDCD3] py-8 pl-8 md:pl-12">
          <p className="mb-8 font-serif text-2xl italic text-[#9A7545]">
            Knowledge begins with evidence.
          </p>

          <div className="space-y-8">
            <div className="border-b border-[#E5E3DC] pb-6">
              <h3 className="font-serif text-xl">Statistical foundations</h3>
              <p className="mt-2 text-sm leading-6 text-[#687586]">
                Probability, estimation, inference, and mathematical thinking.
              </p>
            </div>

            <div className="border-b border-[#E5E3DC] pb-6">
              <h3 className="font-serif text-xl">Bayesian & spatial statistics</h3>
              <p className="mt-2 text-sm leading-6 text-[#687586]">
                Understanding uncertainty, geographical patterns, and models.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl">Epidemiology & public health</h3>
              <p className="mt-2 text-sm leading-6 text-[#687586]">
                Applying statistical evidence to population health questions.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="border-t border-[#E5E3DC] bg-[#F1F0EA]">
        <div className="mx-auto max-w-7xl px-8 py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#9A7545]">
              THE KNOWLEDGE COLLECTION
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Statistics is more than numbers.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#687586]">
              Statistical thinking provides the foundation for understanding
              uncertainty, discovering patterns, and making informed
              decisions in public health and scientific research.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-[#DAD8CF] md:grid-cols-3">
            <article className="bg-[#FAFAF7] p-8">
              <span className="text-xs tracking-widest text-[#9A7545]">
                01 / FOUNDATIONS
              </span>
              <h3 className="mt-8 font-serif text-2xl">
                The language of statistics
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#687586]">
                Probability, distributions, estimation, hypothesis testing,
                and the principles of statistical inference.
              </p>
              <Link
  href="/knowledge"
  className="mt-8 inline-block text-sm font-medium transition hover:text-[#9A7545]"
>
  Explore foundations →
</Link>
            </article>

            <article className="bg-[#FAFAF7] p-8">
              <span className="text-xs tracking-widest text-[#9A7545]">
                02 / METHODS
              </span>
              <h3 className="mt-8 font-serif text-2xl">
                Modern statistical methods
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#687586]">
                Bayesian inference, causal inference, spatial statistics,
                longitudinal analysis, and statistical learning.
              </p>
              <p className="mt-8 text-sm font-medium">
                Explore methods →
              </p>
            </article>

            <article className="bg-[#FAFAF7] p-8">
              <span className="text-xs tracking-widest text-[#9A7545]">
                03 / APPLICATIONS
              </span>
              <h3 className="mt-8 font-serif text-2xl">
                Statistics in public health
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#687586]">
                Epidemiological research, population health indicators,
                disease patterns, and evidence-based decision-making.
              </p>
              <p className="mt-8 text-sm font-medium">
                Explore applications →
              </p>
            </article>
          </div>
        </div>
      </section>


      <footer className="border-t border-[#E5E3DC]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-8 py-8 text-xs text-[#687586]">
          <p>Bangladesh Health Intelligence</p>
          <p>Statistics for a healthier understanding of Bangladesh.</p>
        </div>
      </footer>
    </main>
  );
}
