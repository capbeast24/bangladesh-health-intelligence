
import Link from "next/link";
import Navbar from "../components/Navbar";

const topics = [
  {
    number: "01",
    title: "Probability Theory",
    description:
      "The mathematical language of uncertainty, random variables, and probability distributions.",
    subjects: ["Probability", "Random variables", "Distributions"],
  },
  {
    number: "02",
    title: "Statistical Inference",
    description:
      "Learn how we use sample data to understand populations and quantify uncertainty.",
    subjects: ["Estimation", "Hypothesis testing", "Confidence intervals"],
  },
  {
    number: "03",
    title: "Regression Analysis",
    description:
      "Understand relationships between variables through statistical models.",
    subjects: ["Linear regression", "Logistic regression", "Poisson regression"],
  },
  {
    number: "04",
    title: "Bayesian Statistics",
    description:
      "Combine prior knowledge and observed data to construct posterior distributions.",
    subjects: ["Bayes' theorem", "Prior distributions", "MCMC"],
  },
  {
    number: "05",
    title: "Spatial Statistics",
    description:
      "Study geographical patterns, spatial dependence, and regional variation.",
    subjects: ["Spatial autocorrelation", "CAR models", "Kriging"],
  },
  {
    number: "06",
    title: "Causal Inference",
    description:
      "Investigate causal relationships and understand the role of confounding.",
    subjects: ["DAGs", "Potential outcomes", "IPTW"],
  },
  {
    number: "07",
    title: "Longitudinal Statistics",
    description:
      "Analyse repeated observations and understand how outcomes change over time.",
    subjects: ["Mixed models", "Repeated measures", "Survival analysis"],
  },
  {
    number: "08",
    title: "Statistical Learning",
    description:
      "Explore predictive modelling and computational approaches to statistical analysis.",
    subjects: ["Model selection", "Prediction", "Machine learning"],
  },
];

export default function KnowledgePage() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#172B43]">
      <Navbar className="border-b border-[#E5E3DC]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
          <Link href="/" className="font-serif text-2xl font-bold">
            BHI
          </Link>
          <Link href="/" className="text-sm text-[#687586] hover:text-[#172B43]">
            ← Back to home
          </Link>
        </nav>
      </Navbar>

      <section className="mx-auto max-w-7xl px-8 py-24">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#9A7545]">
          THE KNOWLEDGE COLLECTION
        </p>

        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
          Foundations of statistical thinking.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#687586]">
          Explore the mathematical foundations, theoretical principles,
          and practical methods that shape modern statistical science.
        </p>

        <div className="mt-16 border-t border-[#DAD8CF]">
          {topics.map((topic) => (
            <article
              key={topic.number}
              className="grid gap-6 border-b border-[#DAD8CF] py-10 md:grid-cols-[80px_1fr_1fr]"
            >
              <span className="font-serif text-xl text-[#9A7545]">
                {topic.number}
              </span>

              <div>
                
<h2 className="font-serif text-2xl md:text-3xl">
  {topic.title === "Probability Theory" ? (
    <Link
      href="/knowledge/probability"
      className="transition hover:text-[#9A7545]"
    >
      {topic.title} →
    </Link>
  ) : topic.title === "Statistical Inference" ? (
    <Link
      href="/knowledge/inference"
      className="transition hover:text-[#9A7545]"
    >
      {topic.title} →
    </Link>
  ) : (
    topic.title
  )}
</h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#687586]">
                  {topic.description}
                </p>
              </div>

              <div className="flex flex-wrap content-start gap-2 md:justify-end">
                {topic.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="h-fit border border-[#DAD8CF] px-3 py-2 text-xs text-[#687586]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>




      <footer className="border-t border-[#E5E3DC] px-8 py-8 text-center text-xs text-[#687586]">
        Bangladesh Health Intelligence · Statistical Knowledge
      </footer>
    </main>
  );
}
