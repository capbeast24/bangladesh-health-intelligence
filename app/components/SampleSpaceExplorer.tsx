
"use client";

import { useState } from "react";

export default function SampleSpaceExplorer() {
  const sampleSpace = [1, 2, 3, 4, 5, 6];

  const [selectedOutcomes, setSelectedOutcomes] = useState<number[]>([
    2, 4, 6,
  ]);

  const toggleOutcome = (outcome: number) => {
    setSelectedOutcomes((current) =>
      current.includes(outcome)
        ? current.filter((value) => value !== outcome)
        : [...current, outcome].sort((a, b) => a - b)
    );
  };

  const selectAll = () => {
    setSelectedOutcomes([...sampleSpace]);
  };

  const clearSelection = () => {
    setSelectedOutcomes([]);
  };

  const eventProbability =
    selectedOutcomes.length / sampleSpace.length;

  return (
    <section className="my-16 border border-[#DAD8CF] bg-white p-6 md:p-10">

      {/* Introduction */}

      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive experiment
        </p>

        <h2 className="font-serif text-3xl text-[#172B43]">
          Sample Space and Events
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657080]">
          Explore the possible outcomes of rolling a fair six-sided
          die. Select outcomes to construct an event and observe
          how its probability changes.
        </p>
      </div>

      {/* Sample space */}

      <div className="mb-8 border border-[#E5E3DC] bg-[#FAFAF7] p-5">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
              Sample space
            </p>

            <p className="mt-2 font-serif text-2xl text-[#172B43]">
              S = {"{1, 2, 3, 4, 5, 6}"}
            </p>
          </div>

          <span className="text-sm text-[#657080]">
            6 possible outcomes
          </span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-6">

          {sampleSpace.map((outcome) => (
            <div
              key={outcome}
              className="flex aspect-square items-center justify-center border border-[#DAD8CF] bg-white font-serif text-3xl text-[#172B43]"
            >
              {outcome}
            </div>
          ))}

        </div>

      </div>

      {/* Event selection */}

      <div className="mb-8">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
              Define an event
            </p>

            <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
              Select your outcomes
            </h3>
          </div>

          <div className="flex gap-2">
            <button
              onClick={selectAll}
              className="border border-[#DAD8CF] px-3 py-2 text-xs text-[#172B43] transition hover:bg-[#F1F0EA]"
            >
              Select all
            </button>

            <button
              onClick={clearSelection}
              className="border border-[#DAD8CF] px-3 py-2 text-xs text-[#172B43] transition hover:bg-[#F1F0EA]"
            >
              Clear
            </button>
          </div>
        </div>

        <p className="mt-3 text-sm leading-7 text-[#657080]">
          Select one or more numbers. The selected outcomes
          together represent your event A.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-6">

          {sampleSpace.map((outcome) => {
            const isSelected = selectedOutcomes.includes(outcome);

            return (
              <button
                key={outcome}
                onClick={() => toggleOutcome(outcome)}
                aria-pressed={isSelected}
                className={`flex aspect-square flex-col items-center justify-center border transition ${
                  isSelected
                    ? "border-[#172B43] bg-[#172B43] text-white"
                    : "border-[#DAD8CF] bg-white text-[#172B43] hover:bg-[#F1F0EA]"
                }`}
              >
                <span className="font-serif text-3xl">
                  {outcome}
                </span>

                <span className="mt-1 text-xs">
                  {isSelected ? "Selected" : "Select"}
                </span>
              </button>
            );
          })}

        </div>

      </div>

      {/* Event definition */}

      <div className="mb-8 border border-[#E5E3DC] p-5">

        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Your event
        </p>

        <p className="mt-3 font-serif text-2xl text-[#172B43]">
          A = {"{"}
          {selectedOutcomes.length > 0
            ? selectedOutcomes.join(", ")
            : " "}
          {"}"}
        </p>

        <p className="mt-2 text-sm text-[#657080]">
          {selectedOutcomes.length} outcome(s) selected
          out of {sampleSpace.length} possible outcomes.
        </p>

      </div>

      {/* Probability calculation */}

      <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-6">

        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Probability calculation
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
          Probability of event A
        </h3>

        <div className="my-6 overflow-x-auto text-center">

          <p className="font-serif text-xl text-[#172B43]">
            P(A) = Number of favourable outcomes / Total possible outcomes
          </p>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div className="border border-[#E5E3DC] bg-white p-4">
            <p className="text-xs text-[#657080]">
              Favourable outcomes
            </p>

            <p className="mt-2 font-serif text-3xl text-[#172B43]">
              {selectedOutcomes.length}
            </p>
          </div>

          <div className="border border-[#E5E3DC] bg-white p-4">
            <p className="text-xs text-[#657080]">
              Total outcomes
            </p>

            <p className="mt-2 font-serif text-3xl text-[#172B43]">
              {sampleSpace.length}
            </p>
          </div>

        </div>

        <div className="mt-6 border-t border-[#DAD8CF] pt-5">

          <p className="text-sm text-[#657080]">
            Calculated probability
          </p>

          <p className="mt-2 font-serif text-4xl text-[#A17B45]">
            {eventProbability.toFixed(3)}
          </p>

          <p className="mt-2 text-sm text-[#657080]">
            {selectedOutcomes.length} / 6 = {eventProbability.toFixed(3)}
            {" "}({(eventProbability * 100).toFixed(1)}%)
          </p>

        </div>

        {/* Probability bar */}

        <div className="mt-6">
          <div className="mb-2 flex justify-between text-xs text-[#657080]">
            <span>Probability scale</span>
            <span>0 to 1</span>
          </div>

          <div className="h-3 w-full overflow-hidden bg-[#E5E3DC]">
            <div
              className="h-full bg-[#A17B45] transition-all duration-300"
              style={{
                width: `${eventProbability * 100}%`,
              }}
            />
          </div>
        </div>

        {selectedOutcomes.length === 0 && (
          <p className="mt-5 text-sm text-[#657080]">
            The empty event has probability zero because no
            outcomes have been selected.
          </p>
        )}

      </div>

      {/* Important assumption */}

      <div className="mt-8 border-l-2 border-[#A17B45] pl-5">

        <p className="font-serif text-lg italic leading-8 text-[#172B43]">
          This calculation assumes that all six outcomes are
          equally likely, as they are for a fair six-sided die.
        </p>

      </div>

    </section>
  );
}
