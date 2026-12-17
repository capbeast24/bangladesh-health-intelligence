
"use client";

import { useState } from "react";

export default function ConditionalProbabilityExplorer() {
  const [probB, setProbB] = useState(0.5);
  const [conditionalA, setConditionalA] = useState(0.6);

  const jointProbability = probB * conditionalA;

  const probabilityA = jointProbability;

  const format = (value: number) => `${(value * 100).toFixed(1)}%`;

  const reset = () => {
    setProbB(0.5);
    setConditionalA(0.6);
  };

  return (
    <section className="my-12 border border-[#DAD8CF] bg-[#FAFAF7] p-6 md:p-8">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive Probability Laboratory
        </p>

        <h3 className="font-serif text-2xl text-[#172B43]">
          Conditional Probability and the Multiplication Rule
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#626B73]">
          Conditional probability describes the probability of an event
          occurring when we already know that another event has occurred.
          Experiment with the probabilities below.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-7">
          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-medium text-[#172B43]">
                Probability of event B
              </label>
              <span className="font-mono text-sm text-[#A17B45]">
                {format(probB)}
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={probB}
              onChange={(e) => setProbB(Number(e.target.value))}
              className="w-full accent-[#A17B45]"
            />

            <p className="mt-2 text-xs text-[#7A8288]">
              How likely is event B to occur?
            </p>
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-medium text-[#172B43]">
                P(A | B)
              </label>
              <span className="font-mono text-sm text-[#A17B45]">
                {format(conditionalA)}
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={conditionalA}
              onChange={(e) => setConditionalA(Number(e.target.value))}
              className="w-full accent-[#A17B45]"
            />

            <p className="mt-2 text-xs text-[#7A8288]">
              Given that B has occurred, how likely is A?
            </p>
          </div>

          <button
            onClick={reset}
            className="border border-[#172B43] px-4 py-2 text-sm text-[#172B43] transition hover:bg-[#172B43] hover:text-white"
          >
            Restore example
          </button>
        </div>

        <div className="border border-[#DAD8CF] bg-white p-5">
          <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
            Probability calculation
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-[#626B73]">P(B)</span>
              <span>{format(probB)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#626B73]">P(A | B)</span>
              <span>{format(conditionalA)}</span>
            </div>

            <div className="border-t border-[#DAD8CF] pt-5">
              <p className="mb-2 text-xs text-[#7A8288]">
                Joint probability P(A ∩ B)
              </p>

              <p className="font-serif text-4xl text-[#172B43]">
                {format(jointProbability)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs text-[#626B73]">
              <span>Probability of both events</span>
              <span>{format(jointProbability)}</span>
            </div>

            <div className="h-3 overflow-hidden bg-[#E8E6DF]">
              <div
                className="h-full bg-[#A17B45] transition-all duration-300"
                style={{ width: `${jointProbability * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-[#DAD8CF] pt-6">
        <h4 className="mb-3 font-serif text-lg text-[#172B43]">
          Understanding the multiplication rule
        </h4>

        <div className="bg-[#F1F0EA] p-5 text-center">
          <p className="font-serif text-xl text-[#172B43]">
            P(A ∩ B) = P(A | B) × P(B)
          </p>

          <p className="mt-3 font-mono text-sm text-[#626B73]">
            {format(jointProbability)} = {format(conditionalA)} × {format(probB)}
          </p>
        </div>

        <p className="mt-5 text-sm leading-7 text-[#626B73]">
          Notice that the probability of both events occurring depends on
          two things: the probability that B occurs and the probability
          that A occurs among cases where B has already occurred.
        </p>
      </div>

      <div className="mt-6 border-l-2 border-[#A17B45] pl-4">
        <p className="text-sm font-semibold text-[#172B43]">
          Important statistical insight
        </p>

        <p className="mt-2 text-sm leading-7 text-[#626B73]">
          If A and B are independent, knowing that B occurred does not
          change the probability of A. In that case, P(A | B) = P(A),
          provided P(B) is greater than zero.
        </p>
      </div>
    </section>
  );
}
