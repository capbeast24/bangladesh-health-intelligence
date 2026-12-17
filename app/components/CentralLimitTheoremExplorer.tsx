
"use client";

import { useState } from "react";

import {
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  ComposedChart,
} from "recharts";

type PopulationShape =
  | "right-skewed"
  | "uniform"
  | "bimodal"
  | "normal";

type SimulationResult = {
  data: {
    center: number;
    frequency: number;
    normal: number;
  }[];
  populationMean: number;
  populationSD: number;
  standardError: number;
  sampleMeans: number[];
};

const REPLICATIONS = 2000;
const BIN_COUNT = 32;

// Generate a standard normal random variable.
function randomNormal(): number {
  const u1 = Math.max(Math.random(), 0.000001);
  const u2 = Math.random();

  return (
    Math.sqrt(-2 * Math.log(u1)) *
    Math.cos(2 * Math.PI * u2)
  );
}

// Generate one observation from the selected population.
function generateObservation(shape: PopulationShape): number {
  switch (shape) {
    case "right-skewed":
      return -Math.log(Math.max(Math.random(), 0.000001));

    case "uniform":
      return Math.random();

    case "bimodal":
      return (Math.random() < 0.5 ? -2 : 2) +
        0.7 * randomNormal();

    case "normal":
      return randomNormal();
  }
}

// Theoretical population parameters.
function getPopulationParameters(shape: PopulationShape) {
  switch (shape) {
    case "right-skewed":
      return { mean: 1, sd: 1 };

    case "uniform":
      return { mean: 0.5, sd: Math.sqrt(1 / 12) };

    case "bimodal":
      return { mean: 0, sd: Math.sqrt(4.49) };

    case "normal":
      return { mean: 0, sd: 1 };
  }
}

// Run the complete simulation.
function runSimulation(
  shape: PopulationShape,
  sampleSize: number
): SimulationResult {
  const parameters = getPopulationParameters(shape);

  const populationMean = parameters.mean;
  const populationSD = parameters.sd;

  const standardError =
    populationSD / Math.sqrt(sampleSize);

  const sampleMeans: number[] = [];

  // Generate 2,000 independent samples.
  for (let i = 0; i < REPLICATIONS; i++) {
    let sum = 0;

    for (let j = 0; j < sampleSize; j++) {
      sum += generateObservation(shape);
    }

    sampleMeans.push(sum / sampleSize);
  }

  // Find the histogram boundaries.
  const minValue = Math.min(...sampleMeans);
  const maxValue = Math.max(...sampleMeans);

  const padding = (maxValue - minValue) * 0.05 || 0.1;

  const lower = minValue - padding;
  const upper = maxValue + padding;

  const binWidth = (upper - lower) / BIN_COUNT;

  const frequencies = new Array(BIN_COUNT).fill(0);

  // Count the sample means in each histogram bin.
  sampleMeans.forEach((value) => {
    let index = Math.floor((value - lower) / binWidth);

    index = Math.max(0, Math.min(BIN_COUNT - 1, index));

    frequencies[index]++;
  });

  // Calculate the theoretical normal approximation.
  const data = frequencies.map((frequency, index) => {
    const center = lower + (index + 0.5) * binWidth;

    const z = (center - populationMean) / standardError;

    const density =
      (1 / (standardError * Math.sqrt(2 * Math.PI))) *
      Math.exp(-0.5 * z * z);

    const normal =
      density * binWidth * REPLICATIONS;

    return {
      center: Number(center.toFixed(4)),
      frequency,
      normal: Number(normal.toFixed(2)),
    };
  });

  return {
    data,
    populationMean,
    populationSD,
    standardError,
    sampleMeans,
  };
}

export default function CentralLimitTheoremExplorer() {
  const [shape, setShape] =
    useState<PopulationShape>("right-skewed");

  const [sampleSize, setSampleSize] = useState(5);

  // No random simulation during the initial render.
  const [simulation, setSimulation] =
    useState<SimulationResult | null>(null);

  const [runCount, setRunCount] = useState(0);

  // Generate samples only after a button click.
  function generateNewSamples() {
    const result = runSimulation(shape, sampleSize);

    setSimulation(result);
    setRunCount((previous) => previous + 1);
  }

  // Reset controls without generating random numbers.
  function resetSimulation() {
    setShape("right-skewed");
    setSampleSize(5);
    setSimulation(null);
    setRunCount(0);
  }

  // Calculate empirical statistics only when results exist.
  const empiricalMean = simulation
    ? simulation.sampleMeans.reduce((a, b) => a + b, 0) /
      simulation.sampleMeans.length
    : 0;

  const empiricalSD = simulation
    ? Math.sqrt(
        simulation.sampleMeans.reduce(
          (sum, value) =>
            sum + Math.pow(value - empiricalMean, 2),
          0
        ) / simulation.sampleMeans.length
      )
    : 0;

  return (
    <div className="my-10 border border-[#DAD8CF] bg-white p-6 md:p-8">

      {/* Introduction */}

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
          Interactive experiment
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#172B43]">
          Central Limit Theorem Simulator
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#626B73]">
          Explore how the distribution of sample means changes
          when we repeatedly draw random samples from different
          population distributions.
        </p>
      </div>

      {/* Controls */}

      <div className="grid gap-6 border-y border-[#E5E3DC] py-6 md:grid-cols-2">

        <div>
          <label className="mb-3 block text-sm font-semibold text-[#172B43]">
            Population distribution
          </label>

          <select
            value={shape}
            onChange={(e) => {
              setShape(e.target.value as PopulationShape);
              setSimulation(null);
            }}
            className="w-full border border-[#DAD8CF] bg-[#FAFAF7] p-3 text-sm text-[#172B43] outline-none"
          >
            <option value="right-skewed">
              Right-skewed (Exponential)
            </option>

            <option value="uniform">
              Uniform
            </option>

            <option value="bimodal">
              Bimodal
            </option>

            <option value="normal">
              Normal
            </option>
          </select>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-semibold text-[#172B43]">
              Sample size (n)
            </label>

            <span className="font-semibold text-[#A17B45]">
              {sampleSize}
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="100"
            step="1"
            value={sampleSize}
            onChange={(e) => {
              setSampleSize(Number(e.target.value));
              setSimulation(null);
            }}
            className="w-full accent-[#A17B45]"
          />

          <div className="mt-2 flex justify-between text-xs text-[#858B91]">
            <span>1</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
        </div>

      </div>

      {/* Buttons */}

      <div className="my-6 flex flex-wrap gap-3">

        <button
          onClick={generateNewSamples}
          className="bg-[#172B43] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#294663]"
        >
          {simulation ? "Generate new samples" : "Run simulation"}
        </button>

        <button
          onClick={resetSimulation}
          className="border border-[#DAD8CF] px-6 py-3 text-sm font-semibold text-[#172B43] transition hover:bg-[#F1F0EA]"
        >
          Reset
        </button>

      </div>

      {/* Simulation information */}

      <div className="mb-5 flex flex-wrap justify-between gap-2 text-xs text-[#858B91]">
        <span>Simulation run: {runCount}</span>

        <span>
          {REPLICATIONS.toLocaleString()} independent samples
        </span>
      </div>

      {/* Histogram */}

      <div className="border border-[#E5E3DC] bg-[#FAFAF7] p-4 md:p-6">

        <h4 className="font-serif text-lg text-[#172B43]">
          Sampling distribution of the sample mean
        </h4>

        <p className="mb-5 mt-2 text-xs leading-6 text-[#858B91]">
          Each observation in this histogram represents the
          mean of one independently generated sample.
        </p>

        {!simulation ? (

          <div className="flex min-h-[320px] items-center justify-center p-6 text-center">

            <div>
              <p className="font-serif text-xl text-[#172B43]">
                Your experiment is ready.
              </p>

              <p className="mt-3 text-sm leading-7 text-[#626B73]">
                Select a population distribution and sample size,
                then click Run simulation to generate your
                sampling distribution.
              </p>
            </div>

          </div>

        ) : (

          <div className="h-[320px] w-full">

            <ResponsiveContainer width="100%" height="100%">

              <ComposedChart
                data={simulation.data}
                margin={{
                  top: 10,
                  right: 15,
                  left: 0,
                  bottom: 25,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E3DC"
                />

                <XAxis
                  dataKey="center"
                  type="number"
                  domain={["dataMin", "dataMax"]}
                  tick={{
                    fontSize: 11,
                    fill: "#626B73",
                  }}
                  label={{
                    value: "Sample mean",
                    position: "insideBottom",
                    offset: -15,
                    fill: "#626B73",
                    fontSize: 12,
                  }}
                />

                <YAxis
                  tick={{
                    fontSize: 11,
                    fill: "#626B73",
                  }}
                  allowDecimals={false}
                  label={{
                    value: "Frequency",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#626B73",
                    fontSize: 12,
                  }}
                />

                <Tooltip
                  formatter={(value, name) => [
                    Number(value).toFixed(2),
                    name === "frequency"
                      ? "Observed frequency"
                      : "Normal approximation",
                  ]}
                  labelFormatter={(value) =>
                    `Sample mean: ${Number(value).toFixed(3)}`
                  }
                />

                <ReferenceLine
                  x={simulation.populationMean}
                  stroke="#172B43"
                  strokeDasharray="5 5"
                  label={{
                    value: "Population mean",
                    position: "insideTopRight",
                    fontSize: 10,
                    fill: "#172B43",
                  }}
                />

                <Bar
                  dataKey="frequency"
                  name="Observed frequency"
                  fill="#9BAFC0"
                  barSize={13}
                />

                <Line
                  type="monotone"
                  dataKey="normal"
                  name="Theoretical normal curve"
                  stroke="#A17B45"
                  strokeWidth={3}
                  dot={false}
                  connectNulls
                />

              </ComposedChart>

            </ResponsiveContainer>

          </div>

        )}

        {/* Legend */}

        <div className="mt-4 flex flex-wrap gap-5 text-xs text-[#626B73]">

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 bg-[#9BAFC0]" />
            Observed sample means
          </span>

          <span className="flex items-center gap-2">
            <span className="h-[3px] w-5 bg-[#A17B45]" />
            Theoretical normal curve
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 border-l-2 border-dashed border-[#172B43]" />
            Population mean
          </span>

        </div>

      </div>

      {/* Simulation results */}

      {simulation && (

        <div className="mt-8">

          <h4 className="mb-4 font-serif text-lg text-[#172B43]">
            Simulation results
          </h4>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#858B91]">
                Population mean
              </p>

              <p className="mt-2 text-xl font-semibold text-[#172B43]">
                {simulation.populationMean.toFixed(4)}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#858B91]">
                Sample size
              </p>

              <p className="mt-2 text-xl font-semibold text-[#172B43]">
                {sampleSize}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#858B91]">
                Theoretical SE
              </p>

              <p className="mt-2 text-xl font-semibold text-[#172B43]">
                {simulation.standardError.toFixed(4)}
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-4">
              <p className="text-xs text-[#858B91]">
                Empirical SE
              </p>

              <p className="mt-2 text-xl font-semibold text-[#172B43]">
                {empiricalSD.toFixed(4)}
              </p>
            </div>

          </div>

          <p className="mt-4 text-sm leading-7 text-[#626B73]">
            Empirical mean of sample means:{" "}
            <strong className="text-[#172B43]">
              {empiricalMean.toFixed(4)}
            </strong>
          </p>

        </div>

      )}

      {/* Explanation */}

      <div className="mt-8 border-t border-[#E5E3DC] pt-6">

        <h4 className="font-serif text-lg text-[#172B43]">
          What should you observe?
        </h4>

        <div className="mt-4 space-y-3 text-sm leading-7 text-[#626B73]">

          <p>
            <strong className="text-[#172B43]">
              1. Shape:
            </strong>{" "}
            As sample size increases, the distribution of
            sample means generally becomes approximately normal,
            even when the original population is not normal.
          </p>

          <p>
            <strong className="text-[#172B43]">
              2. Centre:
            </strong>{" "}
            The sampling distribution remains centred around
            the population mean.
          </p>

          <p>
            <strong className="text-[#172B43]">
              3. Spread:
            </strong>{" "}
            The standard error decreases as sample size increases.
          </p>

        </div>

        <div className="mt-5 bg-[#F1F0EA] p-5">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
            Standard error of the sample mean
          </p>

          <p className="text-center font-serif text-xl text-[#172B43]">
            SE(X̄) = σ / √n
          </p>

          <p className="mt-3 text-xs leading-6 text-[#626B73]">
            Here, σ is the population standard deviation and
            n is the sample size.
          </p>

        </div>

        <p className="mt-5 text-sm leading-7 text-[#626B73]">
          Remember: the Central Limit Theorem concerns the
          distribution of sample means, not the distribution
          of individual observations. The approximation improves
          with larger samples, although the required sample size
          depends on the population distribution.
        </p>

      </div>

    </div>
  );
}
