
import Link from "next/link";
import Navbar from "../components/Navbar";

const principles = [
  {
    number: "01",
    title: "Scientific integrity",
    description:
      "We value sound statistical methodology, accuracy, and responsible interpretation of evidence.",
  },
  {
    number: "02",
    title: "Accessibility",
    description:
      "We believe statistical knowledge should be understandable and available beyond institutional boundaries.",
  },
  {
    number: "03",
    title: "Transparency",
    description:
      "Methods, assumptions, limitations, and uncertainty should always be communicated clearly.",
  },
  {
    number: "04",
    title: "Reproducibility",
    description:
      "We encourage transparent analytical practices and research that others can examine and reproduce.",
  },
  {
    number: "05",
    title: "Open knowledge",
    description:
      "Knowledge becomes more valuable when it can be shared, questioned, and developed collectively.",
  },
];

const workAreas = [
  {
    number: "01",
    title: "Statistical knowledge",
    description:
      "A structured learning library covering probability, inference, regression, Bayesian methods, and other foundations of statistical science.",
    tag: "EDUCATION",
  },
  {
    number: "02",
    title: "Interactive learning",
    description:
      "Mathematical explanations, simulations, and visual experiments designed to make abstract statistical ideas easier to understand.",
    tag: "EXPLORATION",
  },
  {
    number: "03",
    title: "Public-health intelligence",
    description:
      "An evolving effort to explore population health patterns, health inequalities, and evidence from Bangladesh.",
    tag: "BANGLADESH",
  },
  {
    number: "04",
    title: "Research and methodology",
    description:
      "A research-oriented space for applying and exploring statistical methods in epidemiology and public health.",
    tag: "RESEARCH",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAF7] text-[#172B43]">
      <Navbar className="border-b border-[#E5E3DC]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-xl font-bold tracking-tight">
            BHI<span className="text-[#B18A52]">.</span>
          </Link>

          <div className="flex items-center gap-5 text-xs font-medium tracking-wide text-[#566273] sm:gap-8 sm:text-sm">
            <Link href="/" className="transition hover:text-[#B18A52]">
              Home
            </Link>
            <Link href="/knowledge" className="transition hover:text-[#B18A52]">
              Knowledge
            </Link>
            <Link href="/about" className="text-[#B18A52]">
              About
            </Link>
          </div>
        </nav>
      </Navbar>

      {/* HERO */}
      <section className="relative border-b border-[#E5E3DC]">
        <div className="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full border border-[#E9E4D9]" />
        <div className="pointer-events-none absolute -right-16 top-[-20px] h-[350px] w-[350px] rounded-full border border-[#E9E4D9]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-[1.3fr_0.7fr] md:py-36">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B18A52]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9B7A4C]">
                About the initiative
              </p>
            </div>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
              Knowledge in
              <br />
              service of
              <br />
              <span className="italic text-[#A17D4C]">better health.</span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-8 text-[#657080] md:text-lg">
              Bangladesh Health Intelligence is an independent knowledge and
              research initiative connecting statistical science with the
              questions that shape population health.
            </p>

            <div className="mt-11 flex flex-wrap items-center gap-6">
              <Link
                href="/knowledge"
                className="inline-flex items-center gap-4 border border-[#172B43] bg-[#172B43] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#29445F]"
              >
                Explore knowledge
                <span aria-hidden="true">↗</span>
              </Link>

              <a
                href="#our-purpose"
                className="text-xs font-semibold uppercase tracking-[0.15em] text-[#657080] transition hover:text-[#A17D4C]"
              >
                Discover our purpose ↓
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative flex aspect-square w-full max-w-[350px] items-center justify-center rounded-full border border-[#DDD7CA]">
              <div className="absolute inset-5 rounded-full border border-[#E8E3D9]" />
              <div className="absolute inset-12 rounded-full border border-dashed border-[#D8CCB9]" />

              <div className="text-center">
                <p className="font-serif text-8xl tracking-tighter text-[#172B43]">
                  BHI
                </p>
                <div className="mx-auto my-5 h-px w-12 bg-[#B18A52]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8C795E]">
                  Independent initiative
                </p>
                <p className="mt-2 text-xs tracking-wide text-[#7A8490]">
                  Bangladesh · Public Health · Statistics
                </p>
              </div>

              <span className="absolute right-7 top-20 h-2 w-2 rounded-full bg-[#B18A52]" />
              <span className="absolute bottom-16 left-7 h-2 w-2 rounded-full bg-[#B18A52]" />
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5E3DC]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#E5E3DC] px-6 md:grid-cols-4">
            {[
              ["IDENTITY", "Independent"],
              ["FOCUS", "Public health"],
              ["FOUNDATION", "Statistical science"],
              ["SCOPE", "Bangladesh"],
            ].map(([label, value]) => (
              <div key={label} className="py-6 pr-4 md:px-7">
                <p className="text-[9px] font-semibold tracking-[0.22em] text-[#9B7A4C]">
                  {label}
                </p>
                <p className="mt-2 font-serif text-base text-[#263C53] md:text-lg">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section id="our-purpose" className="mx-auto max-w-7xl px-6 py-28 md:py-36">
        <div className="grid gap-14 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A17D4C]">
              01 / Our purpose
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
              Why we
              <br />
              <span className="italic">exist.</span>
            </h2>
          </div>

          <div className="max-w-3xl">
            <p className="font-serif text-2xl leading-relaxed text-[#263C53] md:text-3xl">
              Understanding health requires more than data. It requires the
              ability to ask the right questions, choose appropriate methods,
              and interpret evidence responsibly.
            </p>

            <div className="mt-9 grid gap-7 border-t border-[#E3DED4] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-serif text-xl">Our mission</h3>
                <p className="mt-3 text-sm leading-7 text-[#697483]">
                  To make statistical knowledge more accessible and encourage
                  the responsible application of statistical methods in
                  public-health research.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl">Our approach</h3>
                <p className="mt-3 text-sm leading-7 text-[#697483]">
                  To connect theory, practical learning, statistical
                  methodology, and real-world health questions through an open
                  and evolving platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AREAS OF WORK */}
      <section className="border-y border-[#E5E3DC] bg-[#F2F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-28 md:py-32">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A17D4C]">
                02 / Areas of work
              </p>
              <h2 className="mt-6 font-serif text-4xl md:text-5xl">
                Where knowledge
                <br />
                <span className="italic">meets application.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#6D7784]">
              Four connected areas define the direction of Bangladesh Health
              Intelligence.
            </p>
          </div>

          <div className="grid border-l border-t border-[#DCD8CE] sm:grid-cols-2">
            {workAreas.map((area) => (
              <article
                key={area.number}
                className="group border-b border-r border-[#DCD8CE] p-8 transition duration-300 hover:bg-[#FAFAF7] md:p-11"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#B18A52]">
                    {area.number}
                  </span>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-[#9A8A72]">
                    {area.tag}
                  </span>
                </div>

                <h3 className="mt-12 font-serif text-2xl transition group-hover:text-[#A17D4C] md:text-3xl">
                  {area.title}
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-[#6D7784]">
                  {area.description}
                </p>

                <div className="mt-9 h-px w-10 bg-[#B18A52] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BANGLADESH */}
      <section className="relative overflow-hidden bg-[#172B43] text-[#F8F7F2]">
        <div className="pointer-events-none absolute -right-32 -top-36 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-16 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-[1fr_0.8fr] md:py-36">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D1B17C]">
              03 / Our geographical focus
            </p>

            <h2 className="mt-7 font-serif text-5xl leading-tight md:text-6xl">
              Grounded in
              <br />
              <span className="italic text-[#D1B17C]">Bangladesh.</span>
            </h2>

            <p className="mt-8 max-w-xl text-sm leading-8 text-[#D5DCE3] md:text-base">
              Bangladesh faces complex and interconnected public-health
              challenges. Understanding them requires rigorous research,
              appropriate statistical methods, and careful interpretation of
              evidence.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#D5DCE3] md:text-base">
              From infectious diseases and maternal and child health to
              environmental exposures and healthcare inequalities, our
              geographical focus places Bangladesh at the centre of our
              educational and research ambitions.
            </p>
          </div>

          <div className="flex flex-col justify-center border-l border-white/15 pl-8 md:pl-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#D1B17C]">
              Areas of interest
            </p>

            {[
              "Population health",
              "Maternal and child health",
              "Infectious diseases",
              "Environmental health",
              "Healthcare access",
              "Health inequalities",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between border-b border-white/15 py-5"
              >
                <span className="font-serif text-lg text-[#F5F3ED]">
                  {item}
                </span>
                <span className="text-xs text-[#D1B17C]">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:py-36">
        <div className="grid gap-16 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A17D4C]">
              04 / Our research charter
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
              Principles
              <br />
              <span className="italic">that guide us.</span>
            </h2>
            <p className="mt-7 max-w-sm text-sm leading-7 text-[#697483]">
              The value of statistical evidence depends not only on how it is
              produced, but also on how honestly and carefully it is
              communicated.
            </p>
          </div>

          <div>
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="grid grid-cols-[48px_1fr] gap-5 border-t border-[#E3DED4] py-7"
              >
                <span className="font-serif text-lg text-[#B18A52]">
                  {principle.number}
                </span>

                <div>
                  <h3 className="font-serif text-xl">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-[#697483]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
{/* FOUNDER */}
<section className="border-y border-[#E5E3DC] bg-[#F2F1EB]">
  <div className="mx-auto max-w-7xl px-6 py-28 md:py-32">
    <div className="grid items-center gap-14 md:grid-cols-[0.8fr_1.2fr]">

      {/* Founder photograph */}
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -right-3 -top-3 h-full w-full border border-[#B18A52]" />

        <div className="relative aspect-[4/5] overflow-hidden border border-[#D9D2C5] bg-[#EAE8DF]">
          <img
            src="/images/founder.jpeg"
            alt="Mohammad Rakibul Haque, founder of Bangladesh Health Intelligence"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8B795E]">
            Founder
          </p>
          <p className="text-[9px] tracking-[0.18em] text-[#8B795E]">
            BANGLADESH HEALTH INTELLIGENCE
          </p>
        </div>
      </div>

      {/* Founder biography */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A17D4C]">
          05 / The founder
        </p>

        <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
          An initiative
          <br />
          <span className="italic">with a purpose.</span>
        </h2>

        <p className="mt-8 font-serif text-2xl leading-relaxed text-[#263C53]">
          “A stronger understanding of statistics can contribute to a
          stronger understanding of public health.”
        </p>

        <div className="mt-8 h-px w-16 bg-[#B18A52]" />

        <h3 className="mt-8 font-serif text-2xl">
          Mohammad Rakibul Haque
        </h3>

        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A17D4C]">
          Founder, Bangladesh Health Intelligence
        </p>

        <p className="mt-6 max-w-xl text-sm leading-8 text-[#697483]">
          Rakibul is a student of Applied Statistics and Data Science
          at the University of Dhaka. His academic interests include
          biostatistics, Bayesian statistics, causal inference, and the
          application of statistical methodology to epidemiological
          and public-health research.
        </p>

        <p className="mt-4 max-w-xl text-sm leading-8 text-[#697483]">
          He founded BHI with an interest in making statistical
          knowledge more accessible and strengthening the connection
          between statistical science and public-health research in
          Bangladesh.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* VISION */}
      <section className="mx-auto max-w-7xl px-6 py-28 text-center md:py-36">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A17D4C]">
          06 / Looking ahead
        </p>

        <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          Building a more informed understanding of
          <span className="italic text-[#A17D4C]"> population health.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#697483] md:text-base">
          Our long-term vision is to develop an independent platform
          connecting statistical education, methodological research, and
          population-health evidence. Future areas of development may include
          a Bangladesh Health Atlas, interactive health-data tools,
          statistical laboratories, and research publications.
        </p>

        <div className="mt-12">
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-4 border border-[#172B43] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition hover:bg-[#172B43] hover:text-white"
          >
            Begin exploring
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E5E3DC] bg-[#F2F1EB]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-xl font-bold">
              Bangladesh Health Intelligence
              <span className="text-[#B18A52]">.</span>
            </p>
            <p className="mt-2 text-xs text-[#7B8490]">
              Understanding health through statistical evidence.
            </p>
          </div>

          <div className="flex gap-6 text-xs text-[#697483]">
            <Link href="/" className="hover:text-[#A17D4C]">
              Home
            </Link>
            <Link href="/knowledge" className="hover:text-[#A17D4C]">
              Knowledge
            </Link>
            <Link href="/about" className="hover:text-[#A17D4C]">
              About
            </Link>
          </div>
        </div>

        <div className="border-t border-[#E5E3DC] py-5 text-center text-[10px] tracking-wide text-[#9299A0]">
          © {new Date().getFullYear()} Bangladesh Health Intelligence. An
          independent initiative.
        </div>
      </footer>
    </main>
  );
}
