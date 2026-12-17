
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import SamplingDistributionSimulator from
  "../../../components/simulations/inference/SamplingDistributionSimulator";
import ConfidenceIntervalSimulator from "../../../components/simulations/inference/ConfidenceIntervalSimulator";
import HypothesisTestingSimulator from "../../../components/simulations/inference/HypothesisTestingSimulator";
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
          

        <div className="mt-14 border-t border-[#DAD8CF] pt-8">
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
          <ConfidenceIntervalSimulator />
          <HypothesisTestingSimulator />

          <div className="mt-8 rounded-sm border border-[#DAD8CF] bg-[#F1F0EA] p-8">
            <p className="text-sm uppercase tracking-widest text-[#9A7B45]">
            </p>
            <h3 className="mt-3 font-serif text-2xl">
              Interactive Sampling Distribution Simulator
            </h3>
            <p className="mt-3 leading-7 text-[#586575]">
              Generate repeated samples, visualize their means, and observe
              the Central Limit Theorem in action.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
