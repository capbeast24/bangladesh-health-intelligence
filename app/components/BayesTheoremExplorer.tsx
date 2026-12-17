
"use client";

import { useState } from "react";

export default function BayesTheoremExplorer() {
  const [prevalence, setPrevalence] = useState(0.05);
  const [sensitivity, setSensitivity] = useState(0.90);
  const [specificity, setSpecificity] = useState(0.95);

  // Probability of a positive test
  const truePositive = sensitivity * prevalence;
  const falsePositive = (1 - specificity) * (1 - prevalence);

  const probabilityPositive = truePositive + falsePositive;

  // Bayes' theorem
  const posterior =
    probabilityPositive > 0
      ? truePositive / probabilityPositive
      : 0;

  const format = (value: number) =>
    `${(value * 100).toFixed(2)}%`;

  const population = 10000;

  const diseased = population * prevalence;
  const healthy = population - diseased;

  const positiveDiseased = diseased * sensitivity;
  const positiveHealthy = healthy * (1 - specificity);

  const negativeDiseased = diseased * (1 - sensitivity);
  const negativeHealthy = healthy * specificity;

  const reset = () => {
    setPrevalence(0.05);
    setSensitivity(0.90);
    setSpecificity(0.95);
  };

  return (
    <section className="my-12 border border-[#DAD8CF] bg-[#FAFAF7] p-6 md:p-8">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive Probability Laboratory
        </p>

        <h3 className="font-serif text-2xl text-[#172B43]">
          Bayes' Theorem: Medical Diagnostic Testing
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#626B73]">
          Imagine a population undergoing a medical screening test.
          Adjust the disease prevalence, sensitivity, and specificity
          to discover how these characteristics affect the probability
          that someone actually has the disease after receiving a
          positive test result.
        </p>
      </div>

      {/* INPUT CONTROLS */}

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <div className="mb-2 flex justify-between">
            <label className="text-sm font-medium text-[#172B43]">
              Disease prevalence
            </label>
            <span className="font-mono text-sm text-[#A17B45]">
              {format(prevalence)}
            </span>
          </div>

          <input
            type="range"
            min="0.001"
            max="0.50"
            step="0.001"
            value={prevalence}
            onChange={(e) => setPrevalence(Number(e.target.value))}
            className="w-full accent-[#A17B45]"
          />

          <p className="mt-2 text-xs leading-5 text-[#7A8288]">
            Proportion of the population that actually has the disease.
          </p>
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <label className="text-sm font-medium text-[#172B43]">
              Sensitivity
            </label>
            <span className="font-mono text-sm text-[#A17B45]">
              {format(sensitivity)}
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="w-full accent-[#A17B45]"
          />

          <p className="mt-2 text-xs leading-5 text-[#7A8288]">
            Probability of a positive result among people who have the disease.
          </p>
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <label className="text-sm font-medium text-[#172B43]">
              Specificity
            </label>
            <span className="font-mono text-sm text-[#A17B45]">
              {format(specificity)}
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={specificity}
            onChange={(e) => setSpecificity(Number(e.target.value))}
            className="w-full accent-[#A17B45]"
          />

          <p className="mt-2 text-xs leading-5 text-[#7A8288]">
            Probability of a negative result among people who do not have the disease.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={reset}
          className="border border-[#172B43] px-4 py-2 text-sm text-[#172B43] transition hover:bg-[#172B43] hover:text-white"
        >
          Restore example
        </button>
      </div>

      {/* BAYES RESULT */}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="border border-[#DAD8CF] bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
            Posterior probability
          </p>

          <p className="mt-4 font-serif text-5xl text-[#172B43]">
            {format(posterior)}
          </p>

          <p className="mt-3 text-sm leading-6 text-[#626B73]">
            Probability that a person actually has the disease,
            given that their test result is positive.
          </p>

          <div className="mt-6 h-3 overflow-hidden bg-[#E8E6DF]">
            <div
              className="h-full bg-[#A17B45] transition-all duration-300"
              style={{ width: `${posterior * 100}%` }}
            />
          </div>
        </div>

        <div className="border border-[#DAD8CF] bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
            Probability of a positive test
          </p>

          <p className="mt-4 font-serif text-5xl text-[#172B43]">
            {format(probabilityPositive)}
          </p>

          <p className="mt-3 text-sm leading-6 text-[#626B73]">
            Probability that a randomly selected person receives
            a positive test result, whether they have the disease or not.
          </p>
        </div>
      </div>

      {/* BAYES FORMULA */}

      <div className="mt-8 border-t border-[#DAD8CF] pt-6">
        <h4 className="mb-4 font-serif text-xl text-[#172B43]">
          Bayes' theorem calculation
        </h4>

        <div className="overflow-x-auto bg-[#F1F0EA] p-5">
          <p className="whitespace-nowrap text-center font-serif text-lg text-[#172B43]">
            P(D | +) = [P(+ | D) × P(D)] / P(+)
          </p>

          <p className="mt-4 text-center font-mono text-sm text-[#626B73]">
            = ({format(sensitivity)} × {format(prevalence)}) /{" "}
            {format(probabilityPositive)}
          </p>

          <p className="mt-3 text-center font-mono text-lg font-semibold text-[#A17B45]">
            = {format(posterior)}
          </p>
        </div>
      </div>

      {/* POPULATION SIMULATION */}

      <div className="mt-8 border-t border-[#DAD8CF] pt-6">
        <h4 className="mb-3 font-serif text-xl text-[#172B43]">
          What happens in a population of 10,000?
        </h4>

        <p className="mb-5 text-sm leading-7 text-[#626B73]">
          Let's translate the probabilities into people. Imagine
          that 10,000 individuals undergo this screening test.
        </p>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">Have disease</p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {Math.round(diseased).toLocaleString()}
            </p>
          </div>

          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">Do not have disease</p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {Math.round(healthy).toLocaleString()}
            </p>
          </div>

          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">True positives</p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {Math.round(positiveDiseased).toLocaleString()}
            </p>
          </div>

          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">False positives</p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {Math.round(positiveHealthy).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DAD8CF] text-left text-[#626B73]">
                <th className="p-3">Disease status</th>
                <th className="p-3">Positive test</th>
                <th className="p-3">Negative test</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-[#DAD8CF]">
                <td className="p-3 font-medium text-[#172B43]">
                  Disease present
                </td>
                <td className="p-3 font-mono">
                  {Math.round(positiveDiseased).toLocaleString()}
                </td>
                <td className="p-3 font-mono">
                  {Math.round(negativeDiseased).toLocaleString()}
                </td>
              </tr>

              <tr className="border-b border-[#DAD8CF]">
                <td className="p-3 font-medium text-[#172B43]">
                  Disease absent
                </td>
                <td className="p-3 font-mono">
                  {Math.round(positiveHealthy).toLocaleString()}
                </td>
                <td className="p-3 font-mono">
                  {Math.round(negativeHealthy).toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-6 text-[#7A8288]">
          Population counts are rounded to the nearest whole person.
          All calculations use the underlying unrounded probabilities.
        </p>
      </div>

      {/* KEY INSIGHT */}

      <div className="mt-8 border-l-2 border-[#A17B45] pl-4">
        <p className="text-sm font-semibold text-[#172B43]">
          The prevalence paradox
        </p>

        <p className="mt-2 text-sm leading-7 text-[#626B73]">
          Even a highly accurate test can produce many false positives
          when the disease is rare. This is why prevalence matters when
          interpreting a positive screening result.
        </p>
      </div>
    </section>
  );
}
