
import Link from "next/link";
import Navbar from "../../../components/Navbar";

import SamplingDistributionSimulator from "../../../components/simulations/inference/SamplingDistributionSimulator";
import ConfidenceIntervalSimulator from "../../../components/simulations/inference/ConfidenceIntervalSimulator";
import HypothesisTestingSimulator from "../../../components/simulations/inference/HypothesisTestingSimulator";
import BootstrapSimulator from "../../../components/simulations/inference/BootstrapSimulator";

export default function InferenceLaboratoryPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#172B43]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/knowledge/inference"
          className="text-sm text-[#9A7B45] hover:underline"
        >
          ← Back to Statistical Inference
        </Link>

        <p className="mt-12 text-sm uppercase tracking-[0.25em] text-[#9A7B45]">
          Bangladesh Health Intelligence · Interactive Laboratory
        </p>

        <h1 className="mt-4 font-serif text-4xl md:text-5xl">
          Statistical Inference Laboratory
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#586575]">
          Explore statistical concepts through interactive experiments,
          simulations, and visual demonstrations. This laboratory connects
          mathematical theory with computational practice.
        </p>

        {/* EXPERIMENT 01 */}
        <section className="mt-14 border-t border-[#DAD8CF] pt-8">
          <p className="text-sm text-[#9A7B45]">EXPERIMENT 01</p>

          <h2 className="mt-3 font-serif text-3xl">
            Sampling Distributions and the Central Limit Theorem
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#586575]">
            Investigate how sample means behave when we repeatedly draw
            samples from a population. Explore the effects of sample size,
            population shape, and repeated sampling.
          </p>

          <SamplingDistributionSimulator />
        </section>

        {/* EXPERIMENT 02 */}
        <section className="mt-16 border-t border-[#DAD8CF] pt-8">
          <p className="text-sm text-[#9A7B45]">EXPERIMENT 02</p>

          <h2 className="mt-3 font-serif text-3xl">
            Confidence Interval Coverage
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#586575]">
            Examine how confidence intervals behave across repeated samples.
            Investigate the relationship between confidence level, sample
            size, and empirical coverage.
          </p>

          <ConfidenceIntervalSimulator />
        </section>

        {/* EXPERIMENT 03 */}
        <section className="mt-16 border-t border-[#DAD8CF] pt-8">
          <p className="text-sm text-[#9A7B45]">EXPERIMENT 03</p>

          <h2 className="mt-3 font-serif text-3xl">
            Hypothesis Testing and Statistical Power
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#586575]">
            Simulate repeated hypothesis tests and observe how significance
            level, sample size, and effect size influence Type I error,
            Type II error, and statistical power.
          </p>

          <HypothesisTestingSimulator />
        </section>

        {/* EXPERIMENT 04 */}
        <section className="mt-16 border-t border-[#DAD8CF] pt-8">
          <p className="text-sm text-[#9A7B45]">EXPERIMENT 04</p>

          <h2 className="mt-3 font-serif text-3xl">
            Bootstrap and Resampling
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#586575]">
            Explore how repeated resampling from an observed dataset can
            approximate the sampling distribution of a statistic. Examine
            bootstrap standard errors and percentile confidence intervals.
          </p>

          <BootstrapSimulator />
        </section>
      </div>
    </main>
  );
}
