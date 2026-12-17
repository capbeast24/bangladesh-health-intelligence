
"use client";

import { useState } from "react";

type Operation = "union" | "intersection" | "complementA" | "complementB";

export default function VennDiagramExplorer() {
  const universe = [1, 2, 3, 4, 5, 6, 7, 8];

  const [setA, setSetA] = useState<number[]>([1, 2, 3, 4]);
  const [setB, setSetB] = useState<number[]>([3, 4, 5, 6]);
  const [operation, setOperation] = useState<Operation>("union");

  const toggleSet = (
    outcome: number,
    setName: "A" | "B"
  ) => {
    const currentSet = setName === "A" ? setA : setB;
    const updateSet = setName === "A" ? setSetA : setSetB;

    if (currentSet.includes(outcome)) {
      updateSet(currentSet.filter((value) => value !== outcome));
    } else {
      updateSet([...currentSet, outcome].sort((a, b) => a - b));
    }
  };

  const intersection = setA.filter((value) => setB.includes(value));

  const union = universe.filter(
    (value) => setA.includes(value) || setB.includes(value)
  );

  const complementA = universe.filter((value) => !setA.includes(value));

  const complementB = universe.filter((value) => !setB.includes(value));

  const results: Record<Operation, number[]> = {
    union,
    intersection,
    complementA,
    complementB,
  };

  const formulas: Record<Operation, string> = {
    union: "A ∪ B",
    intersection: "A ∩ B",
    complementA: "Aᶜ",
    complementB: "Bᶜ",
  };

  const descriptions: Record<Operation, string> = {
    union: "Outcomes belonging to A, B, or both sets.",
    intersection: "Outcomes belonging to both A and B.",
    complementA: "Outcomes in the universal set that do not belong to A.",
    complementB: "Outcomes in the universal set that do not belong to B.",
  };

  const selectedResults = results[operation];

  const probability = selectedResults.length / universe.length;

  const isInResult = (region: "A" | "intersection" | "B" | "outside") => {
    if (operation === "union") return region !== "outside";
    if (operation === "intersection") return region === "intersection";
    if (operation === "complementA") {
      return region === "B" || region === "outside";
    }
    return region === "A" || region === "outside";
  };

  const onlyA = setA.filter((value) => !setB.includes(value));
  const onlyB = setB.filter((value) => !setA.includes(value));
  const outside = universe.filter(
    (value) => !setA.includes(value) && !setB.includes(value)
  );

  return (
    <section className="my-16 border border-[#DAD8CF] bg-white p-6 md:p-10">

      {/* Introduction */}

      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive experiment
        </p>

        <h2 className="font-serif text-3xl text-[#172B43]">
          Venn Diagram and Set Operations
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657080]">
          Explore the relationships between two sets. Modify their
          membership, select a set operation, and observe the resulting
          outcomes and probability.
        </p>
      </div>

      {/* Universal set */}

      <div className="mb-8 border border-[#E5E3DC] bg-[#FAFAF7] p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Universal set
        </p>

        <p className="mt-2 font-serif text-2xl text-[#172B43]">
          U = {"{1, 2, 3, 4, 5, 6, 7, 8}"}
        </p>

        <p className="mt-2 text-sm text-[#657080]">
          All possible outcomes considered in this experiment.
        </p>
      </div>

      {/* Set membership controls */}

      <div className="mb-8">
        <h3 className="font-serif text-2xl text-[#172B43]">
          Define your sets
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#657080]">
          For each outcome, select whether it belongs to set A,
          set B, or both. You can also remove it from both sets.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DAD8CF] text-left">
                <th className="py-3 text-[#657080]">Outcome</th>
                <th className="py-3 text-center text-[#172B43]">Set A</th>
                <th className="py-3 text-center text-[#172B43]">Set B</th>
              </tr>
            </thead>

            <tbody>
              {universe.map((outcome) => (
                <tr key={outcome} className="border-b border-[#E5E3DC]">
                  <td className="py-3 font-medium text-[#172B43]">
                    {outcome}
                  </td>

                  <td className="py-3 text-center">
                    <button
                      onClick={() => toggleSet(outcome, "A")}
                      aria-pressed={setA.includes(outcome)}
                      className={`min-w-16 border px-3 py-2 text-xs transition ${
                        setA.includes(outcome)
                          ? "border-[#172B43] bg-[#172B43] text-white"
                          : "border-[#DAD8CF] text-[#657080] hover:bg-[#F1F0EA]"
                      }`}
                    >
                      {setA.includes(outcome) ? "In A" : "Add"}
                    </button>
                  </td>

                  <td className="py-3 text-center">
                    <button
                      onClick={() => toggleSet(outcome, "B")}
                      aria-pressed={setB.includes(outcome)}
                      className={`min-w-16 border px-3 py-2 text-xs transition ${
                        setB.includes(outcome)
                          ? "border-[#A17B45] bg-[#A17B45] text-white"
                          : "border-[#DAD8CF] text-[#657080] hover:bg-[#F1F0EA]"
                      }`}
                    >
                      {setB.includes(outcome) ? "In B" : "Add"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() => {
              setSetA([1, 2, 3, 4]);
              setSetB([3, 4, 5, 6]);
              setOperation("union");
            }}
            className="border border-[#DAD8CF] px-4 py-2 text-xs text-[#172B43] hover:bg-[#F1F0EA]"
          >
            Restore example
          </button>

          <button
            onClick={() => {
              setSetA([]);
              setSetB([]);
            }}
            className="border border-[#DAD8CF] px-4 py-2 text-xs text-[#172B43] hover:bg-[#F1F0EA]"
          >
            Clear both sets
          </button>
        </div>
      </div>

      {/* Set definitions */}

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        <div className="border border-[#172B43] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#172B43]">
            Set A
          </p>

          <p className="mt-3 font-serif text-xl text-[#172B43]">
            A = {"{"}{setA.join(", ")}{"}"}
          </p>
        </div>

        <div className="border border-[#A17B45] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
            Set B
          </p>

          <p className="mt-3 font-serif text-xl text-[#172B43]">
            B = {"{"}{setB.join(", ")}{"}"}
          </p>
        </div>
      </div>

      {/* Venn diagram */}

      <div className="mb-10 border border-[#E5E3DC] bg-[#FAFAF7] p-5 md:p-8">
        <h3 className="font-serif text-2xl text-[#172B43]">
          Visual representation
        </h3>

        <p className="mt-2 text-sm text-[#657080]">
          The four regions represent outcomes exclusive to A,
          shared by A and B, exclusive to B, and outside both sets.
          Highlighting indicates membership in the selected operation.
        </p>

        <div className="relative mx-auto mt-8 aspect-[4/3] w-full max-w-[520px]">
          <div className="absolute inset-0 border border-[#DAD8CF] bg-white">
            <span className="absolute left-3 top-3 text-xs font-semibold text-[#657080]">
              U
            </span>
          </div>

          <div
            className="absolute left-[8%] top-[15%] flex h-[65%] w-[48%] flex-col items-center justify-center rounded-full border-2 border-[#172B43] transition-colors"
            style={{
              backgroundColor: isInResult("A")
                ? "rgba(41, 69, 99, 0.20)"
                : "rgba(41, 69, 99, 0.04)",
            }}
          >
            <span className="text-sm font-semibold text-[#172B43]">A only</span>
            <span className="mt-2 text-center text-xs text-[#172B43]">
              {onlyA.length ? onlyA.join(", ") : "∅"}
            </span>
          </div>

          <div
            className="absolute right-[8%] top-[15%] flex h-[65%] w-[48%] flex-col items-center justify-center rounded-full border-2 border-[#A17B45] transition-colors"
            style={{
              backgroundColor: isInResult("B")
                ? "rgba(161, 123, 69, 0.20)"
                : "rgba(161, 123, 69, 0.04)",
            }}
          >
            <span className="text-sm font-semibold text-[#A17B45]">B only</span>
            <span className="mt-2 text-center text-xs text-[#172B43]">
              {onlyB.length ? onlyB.join(", ") : "∅"}
            </span>
          </div>

          <div
            className="absolute left-1/2 top-[47%] z-10 flex h-[30%] w-[24%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full transition-colors"
            style={{
              backgroundColor: isInResult("intersection")
                ? "rgba(161, 123, 69, 0.65)"
                : "rgba(229, 227, 220, 0.75)",
            }}
          >
            <span className="text-center text-xs font-semibold text-[#172B43]">
              A ∩ B
            </span>
            <span className="mt-1 text-center text-xs text-[#172B43]">
              {intersection.length ? intersection.join(", ") : "∅"}
            </span>
          </div>

          <div
            className="absolute bottom-[4%] left-1/2 -translate-x-1/2 text-center text-xs transition-colors"
            style={{
              color: isInResult("outside") ? "#A17B45" : "#657080",
            }}
          >
            Outside: {outside.length ? outside.join(", ") : "∅"}
          </div>
        </div>
      </div>

      {/* Operations */}

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Set operations
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
          Choose an operation
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {(
            [
              ["union", "Union", "A ∪ B"],
              ["intersection", "Intersection", "A ∩ B"],
              ["complementA", "Complement of A", "Aᶜ"],
              ["complementB", "Complement of B", "Bᶜ"],
            ] as const
          ).map(([value, label, formula]) => (
            <button
              key={value}
              onClick={() => setOperation(value)}
              aria-pressed={operation === value}
              className={`border p-4 text-left transition ${
                operation === value
                  ? "border-[#172B43] bg-[#172B43] text-white"
                  : "border-[#DAD8CF] bg-white text-[#172B43] hover:bg-[#F1F0EA]"
              }`}
            >
              <span className="block text-sm font-medium">{label}</span>
              <span className="mt-2 block font-serif text-xl">{formula}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}

      <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Operation result
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
          {formulas[operation]}
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#657080]">
          {descriptions[operation]}
        </p>

        <div className="mt-5 border border-[#E5E3DC] bg-white p-5">
          <p className="text-xs text-[#657080]">Resulting set</p>

          <p className="mt-2 font-serif text-2xl text-[#172B43]">
            {"{"}{selectedResults.join(", ")}{"}"}
          </p>

          <p className="mt-2 text-xs text-[#657080]">
            {selectedResults.length} outcomes
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-[#657080]">Probability</p>
            <p className="mt-2 font-serif text-3xl text-[#A17B45]">
              {probability.toFixed(3)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#657080]">Percentage</p>
            <p className="mt-2 font-serif text-3xl text-[#172B43]">
              {(probability * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-[#DAD8CF] pt-5">
          <p className="text-sm leading-7 text-[#657080]">
            Probability is calculated as the number of outcomes
            in the resulting set divided by the number of outcomes
            in the universal set. This assumes all eight outcomes
            are equally likely.
          </p>
        </div>
      </div>

    </section>
  );
}
