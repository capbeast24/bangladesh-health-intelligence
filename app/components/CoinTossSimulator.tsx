
"use client";

import { useMemo, useState } from "react";
import MathEquation from "./MathEquation";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export default function CoinTossSimulator() {
  const [numberOfTosses, setNumberOfTosses] = useState(100);
  const [results, setResults] = useState<string[]>([]);

  const tossCoin = () => {
    const newResults = Array.from(
      { length: numberOfTosses },
      () => (Math.random() < 0.5 ? "Heads" : "Tails")
    );

    setResults(newResults);
  };

  const resetExperiment = () => {
  setResults([]);
};

  const heads = results.filter((result) => result === "Heads").length;
  const tails = results.length - heads;

  const observedProbability =
    results.length > 0 ? heads / results.length : 0;

  const theoreticalProbability = 0.5;

  const difference = Math.abs(
    observedProbability - theoreticalProbability
  );

  const percentageDifference = difference * 100;

  const chartData = useMemo(() => {
    let cumulativeHeads = 0;

    return results.map((result, index) => {
      if (result === "Heads") {
        cumulativeHeads++;
      }

      return {
        toss: index + 1,
        probability: cumulativeHeads / (index + 1),
      };
    });
  }, [results]);

  return (
    <section className="my-16 border border-[#DAD8CF] bg-white p-6 md:p-10">

      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B45]">
          Interactive experiment
        </p>

        <h2 className="font-serif text-3xl text-[#172B43]">
          The Law of Large Numbers
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657080]">
          Toss a virtual coin and observe how the experimental
          probability of heads changes as the number of tosses increases.
        </p>
      </div>

      {/* Experiment controls */}

      <div className="mb-8 border border-[#E5E3DC] bg-[#FAFAF7] p-5">

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <label className="text-sm font-medium text-[#172B43]">
            Number of tosses
          </label>

          <span className="font-serif text-2xl text-[#A17B45]">
            {numberOfTosses}
          </span>
        </div>

        <input
          type="range"
          min="1"
          max="1000"
          step="1"
          value={numberOfTosses}
          onChange={(event) =>
            setNumberOfTosses(Number(event.target.value))
          }
          className="w-full accent-[#A17B45]"
        />

        <div className="mt-2 flex justify-between text-xs text-[#657080]">
          <span>1 toss</span>
          <span>1,000 tosses</span>
        </div>

<div className="mt-6 flex flex-wrap gap-3">
  <button
    onClick={tossCoin}
    className="bg-[#172B43] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#294563]"
  >
    Run experiment
  </button>

  <button
    onClick={resetExperiment}
    disabled={results.length === 0}
    className="border border-[#DAD8CF] px-6 py-3 text-sm font-medium text-[#172B43] transition hover:bg-[#F1F0EA] disabled:cursor-not-allowed disabled:opacity-40"
  >
    Reset experiment
  </button>
</div>

      </div>

      {/* Results */}

      {results.length > 0 && (
        <>

          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#657080]">Total tosses</p>
              <p className="mt-2 font-serif text-2xl text-[#172B43]">
                {results.length}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#657080]">Heads</p>
              <p className="mt-2 font-serif text-2xl text-[#172B43]">
                {heads}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#657080]">Tails</p>
              <p className="mt-2 font-serif text-2xl text-[#172B43]">
                {tails}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#657080]">
                Observed probability
              </p>
              <p className="mt-2 font-serif text-2xl text-[#172B43]">
                {observedProbability.toFixed(3)}
              </p>
            </div>

          </div>

          {/* Graph */}

          <div className="mb-10 border border-[#E5E3DC] p-4 md:p-6">

            <h3 className="mb-2 font-serif text-xl text-[#172B43]">
              Convergence of relative frequency
            </h3>

            <p className="mb-6 text-sm text-[#657080]">
              The cumulative proportion of heads after each toss.
            </p>

            <div className="h-72 w-full">

              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="toss"
                    label={{
                      value: "Number of tosses",
                      position: "insideBottom",
                      offset: -5,
                    }}
                  />

                  <YAxis
                    domain={[0, 1]}
                    tickFormatter={(value) =>
                      Number(value).toFixed(1)
                    }
                  />

                  <Tooltip
                    formatter={(value) =>
                      Number(value).toFixed(3)
                    }
                    labelFormatter={(label) =>
                      `Toss ${label}`
                    }
                  />

                  <ReferenceLine
                    y={0.5}
                    stroke="#A17B45"
                    strokeDasharray="5 5"
                    label="Theoretical probability = 0.5"
                  />

                  <Line
                    type="monotone"
                    dataKey="probability"
                    stroke="#294563"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />

                </LineChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Difference */}

          <div className="mb-10 border border-[#DAD8CF] bg-[#FAFAF7] p-6">

            <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
              Experimental accuracy
            </p>

            <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
              Difference from theoretical probability
            </h3>

            <div className="mt-5 grid gap-5 md:grid-cols-2">

              <div>
                <p className="text-sm text-[#657080]">
                  Theoretical probability
                </p>

                <p className="mt-1 font-serif text-3xl text-[#172B43]">
                  0.500
                </p>
              </div>

              <div>
                <p className="text-sm text-[#657080]">
                  Absolute difference
                </p>

                <p className="mt-1 font-serif text-3xl text-[#172B43]">
                  {difference.toFixed(3)}
                </p>

                <p className="mt-1 text-xs text-[#657080]">
                  {percentageDifference.toFixed(2)} percentage points
                </p>
              </div>

            </div>

            <p className="mt-5 text-sm leading-7 text-[#657080]">
              {difference < 0.05
                ? "The observed probability is relatively close to the theoretical probability in this experiment."
                : "The observed probability is still different from the theoretical probability. More tosses may produce a closer estimate, although convergence is not guaranteed to be monotonic."}
            </p>

          </div>

        </>
      )}

      {/* Statistical explanation */}

      <div className="border-t border-[#E5E3DC] pt-8">

        <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B45]">
          Statistical foundation
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
          What is the Law of Large Numbers?
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#657080]">
          The Law of Large Numbers states that as the number of
          independent and identically distributed observations
          increases, their sample average converges to the
          population expectation, under the usual assumptions
          of the law.
        </p>

        <div className="my-6 overflow-x-auto bg-[#F1F0EA] p-6 text-center">

<MathEquation equation="\bar{X}_n \xrightarrow{a.s.} E[X]" />

        </div>

        <p className="text-sm leading-7 text-[#657080]">
          For a coin toss, define a random variable:
        </p>

        <div className="my-4 overflow-x-auto bg-[#F1F0EA] p-6 text-center">

<MathEquation
  equation="X_i = \begin{cases} 1 & \text{if Heads} \\ 0 & \text{if Tails} \end{cases}"
/>

        </div>

        <p className="text-sm leading-7 text-[#657080]">
          For a fair coin, the expected value of each toss is:
        </p>

        <div className="my-4 overflow-x-auto bg-[#F1F0EA] p-6 text-center">

<MathEquation equation="E[X_i] = 1(0.5) + 0(0.5) = 0.5" />

        </div>

        <p className="text-sm leading-7 text-[#657080]">
          Therefore, the sample mean, which represents the
          proportion of heads, approaches 0.5 as the number
          of tosses increases.
        </p>

        <div className="my-6 border-l-2 border-[#A17B45] pl-5">

          <p className="font-serif text-lg italic leading-8 text-[#172B43]">
            More observations generally provide a more stable
            estimate of the underlying probability.
          </p>

        </div>

      </div>

    </section>
  );
}
