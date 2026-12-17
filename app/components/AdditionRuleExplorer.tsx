
"use client";

import { useState } from "react";

type EventType = "A" | "B";

export default function AdditionRuleExplorer() {
  const [probA, setProbA] = useState(0.5);
  const [probB, setProbB] = useState(0.4);
  const [intersection, setIntersection] = useState(0.2);

  const maxIntersection = Math.min(probA, probB);
  const minIntersection = Math.max(0, probA + probB - 1);

  const validIntersection = Math.min(
    maxIntersection,
    Math.max(minIntersection, intersection)
  );

  const union = probA + probB - validIntersection;
  const independenceIntersection = probA * probB;

  const updateA = (value: number) => {
    setProbA(value);
    setIntersection(
      Math.min(Math.min(value, probB), Math.max(0, value + probB - 1))
    );
  };

  const updateB = (value: number) => {
    setProbB(value);
    setIntersection(
      Math.min(Math.min(probA, value), Math.max(0, probA + value - 1))
    );
  };

  const updateIntersection = (value: number) => {
    setIntersection(
      Math.min(maxIntersection, Math.max(minIntersection, value))
    );
  };

  const format = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <section className="my-12 border border-[#DAD8CF] bg-[#FAFAF7] p-6 md:p-8">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive Probability Laboratory
        </p>

        <h3 className="font-serif text-2xl text-[#172B43]">
          The Addition Rule of Probability
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#626B73]">
          Change the probabilities of events A and B. Observe how their
          intersection affects the probability that at least one event occurs.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-medium text-[#172B43]">
                Probability of A
              </label>
              <span className="font-mono text-sm text-[#A17B45]">
                {format(probA)}
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={probA}
              onChange={(e) => updateA(Number(e.target.value))}
              className="w-full accent-[#A17B45]"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-medium text-[#172B43]">
                Probability of B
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
              onChange={(e) => updateB(Number(e.target.value))}
              className="w-full accent-[#A17B45]"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-medium text-[#172B43]">
                Intersection P(A ∩ B)
              </label>
              <span className="font-mono text-sm text-[#A17B45]">
                {format(validIntersection)}
              </span>
            </div>

            <input
              type="range"
              min={minIntersection}
              max={maxIntersection}
              step="0.01"
              value={validIntersection}
              onChange={(e) =>
                updateIntersection(Number(e.target.value))
              }
              className="w-full accent-[#A17B45]"
            />

            <p className="mt-2 text-xs text-[#7A8288]">
              The intersection must be between {format(minIntersection)} and{" "}
              {format(maxIntersection)}.
            </p>
          </div>

          <button
            onClick={() => {
              setProbA(0.5);
              setProbB(0.4);
              setIntersection(0.2);
            }}
            className="border border-[#172B43] px-4 py-2 text-sm text-[#172B43] transition hover:bg-[#172B43] hover:text-white"
          >
            Restore example
          </button>
        </div>

        <div className="border border-[#DAD8CF] bg-white p-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
            Probability calculation
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-[#626B73]">P(A)</span>
              <span>{format(probA)}</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-[#626B73]">P(B)</span>
              <span>{format(probB)}</span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-[#626B73]">P(A ∩ B)</span>
              <span className="text-red-700">
                − {format(validIntersection)}
              </span>
            </div>

            <div className="border-t border-[#DAD8CF] pt-4">
              <p className="mb-2 text-xs text-[#7A8288]">
                P(A ∪ B)
              </p>

              <p className="font-serif text-4xl text-[#172B43]">
                {format(union)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs text-[#626B73]">
              <span>Probability of A or B</span>
              <span>{format(union)}</span>
            </div>

            <div className="h-3 overflow-hidden bg-[#E8E6DF]">
              <div
                className="h-full bg-[#A17B45] transition-all duration-300"
                style={{ width: `${union * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-[#DAD8CF] pt-6">
        <h4 className="mb-3 font-serif text-lg text-[#172B43]">
          What happens if A and B are independent?
        </h4>

        <p className="text-sm leading-7 text-[#626B73]">
          For independent events, the probability of both events occurring
          equals the product of their individual probabilities.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">
              Expected intersection under independence
            </p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {format(independenceIntersection)}
            </p>
          </div>

          <div className="bg-[#F1F0EA] p-4">
            <p className="text-xs text-[#626B73]">
              Current intersection
            </p>
            <p className="mt-2 font-mono text-xl text-[#172B43]">
              {format(validIntersection)}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-[#626B73]">
          {Math.abs(validIntersection - independenceIntersection) < 0.005
            ? "These events satisfy the independence condition (up to rounding)."
            : "These events are not independent because their intersection differs from the product of their individual probabilities."}
        </p>
      </div>
    </section>
  );
}
