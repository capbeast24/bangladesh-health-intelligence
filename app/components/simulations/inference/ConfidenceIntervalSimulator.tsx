
"use client";

import { useEffect, useState } from "react";

type ConfidenceLevel = 90 | 95 | 99;

type Interval = {
  lower: number;
  upper: number;
  captures: boolean;
};

function randomNormal() {
  const u1 = Math.max(Math.random(), Number.EPSILON);
  const u2 = Math.random();

  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

// Approximate standard normal critical values
const criticalValues: Record<ConfidenceLevel, number> = {
  90: 1.645,
  95: 1.96,
  99: 2.576,
};

function generateIntervals(
  sampleSize: number,
  confidenceLevel: ConfidenceLevel,
  repetitions: number
): Interval[] {
  const populationMean = 100;
  const populationSD = 15;

  const z = criticalValues[confidenceLevel];
  const standardError = populationSD / Math.sqrt(sampleSize);

  return Array.from({ length: repetitions }, () => {
    const sample = Array.from(
      { length: sampleSize },
      () => populationMean + populationSD * randomNormal()
    );

    const sampleMean =
      sample.reduce((sum, value) => sum + value, 0) / sampleSize;

    const lower = sampleMean - z * standardError;
    const upper = sampleMean + z * standardError;

    return {
      lower,
      upper,
      captures: lower <= populationMean && upper >= populationMean,
    };
  });
}

export default function ConfidenceIntervalSimulator() {
  const [sampleSize, setSampleSize] = useState(30);
  const [confidenceLevel, setConfidenceLevel] =
    useState<ConfidenceLevel>(95);
  const [repetitions, setRepetitions] = useState(100);
  const [simulation, setSimulation] = useState(0);

  const [intervals, setIntervals] = useState<Interval[]>([]);

useEffect(() => {
  const newIntervals = generateIntervals(
    sampleSize,
    confidenceLevel,
    repetitions
  );

  setIntervals(newIntervals);
}, [sampleSize, confidenceLevel, repetitions, simulation]);


  const populationMean = 100;

  const capturedCount = intervals.filter(
    (interval) => interval.captures
  ).length;

  const missedCount = intervals.length - capturedCount;

 const coverage =
  intervals.length > 0
    ? (capturedCount / intervals.length) * 100
    : 0;

  return (
    <section className="mt-12 border border-[#DAD8CF] bg-white p-6 md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B45]">
        Interactive Experiment 02
      </p>

      <h2 className="mt-3 font-serif text-3xl">
        Confidence Interval Coverage Simulator
      </h2>

      <p className="mt-4 leading-7 text-[#586575]">
        Generate repeated samples from a population and construct
        confidence intervals. Observe how frequently those intervals
        capture the true population mean.
      </p>

      {/* Controls */}

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Sample size: {sampleSize}
          </label>

          <input
            type="range"
            min="5"
            max="200"
            value={sampleSize}
            onChange={(event) =>
              setSampleSize(Number(event.target.value))
            }
            className="w-full accent-[#9A7B45]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Confidence level
          </label>

          <select
            value={confidenceLevel}
            onChange={(event) =>
              setConfidenceLevel(
                Number(event.target.value) as ConfidenceLevel
              )
            }
            className="w-full border border-[#DAD8CF] bg-[#FAFAF7] p-3"
          >
            <option value={90}>90%</option>
            <option value={95}>95%</option>
            <option value={99}>99%</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Number of intervals: {repetitions}
          </label>

          <input
            type="range"
            min="50"
            max="500"
            step="50"
            value={repetitions}
            onChange={(event) =>
              setRepetitions(Number(event.target.value))
            }
            className="w-full accent-[#9A7B45]"
          />
        </div>
      </div>

      <button
        onClick={() => setSimulation((previous) => previous + 1)}
        className="mt-7 bg-[#172B43] px-6 py-3 text-sm text-white transition hover:bg-[#294766]"
      >
        Generate new intervals
      </button>

      {/* Results */}

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
          <p className="text-sm text-[#586575]">
            Theoretical Confidence Level
          </p>
          <p className="mt-3 font-serif text-3xl">
            {confidenceLevel}%
          </p>
        </div>

        <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
          <p className="text-sm text-[#586575]">
            Empirical Coverage
          </p>
          <p className="mt-3 font-serif text-3xl">
            {coverage.toFixed(1)}%
          </p>
        </div>

        <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
          <p className="text-sm text-[#586575]">
            Intervals Capturing the Mean
          </p>
          <p className="mt-3 font-serif text-3xl">
            {capturedCount} / {repetitions}
          </p>
        </div>
      </div>

      {/* Interval visualization */}

      <div className="mt-10">
        <h3 className="font-serif text-2xl">
          Visualizing Confidence Intervals
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#586575]">
          Each horizontal line represents one confidence interval.
          The vertical reference line marks the true population mean.
          Intervals that capture the mean are shown in blue; intervals
          that miss it are shown in muted red.
        </p>

        <div className="mt-6 overflow-x-auto border border-[#DAD8CF] bg-[#FAFAF7] p-4">
          <div className="min-w-[600px]">
            <div className="relative mb-3 h-8 border-b border-[#DAD8CF]">
              <div
                className="absolute bottom-0 top-0 border-l-2 border-dashed border-[#9A7B45]"
                style={{
                  left: "50%",
                }}
              />
              <span className="absolute left-1/2 top-0 -translate-x-1/2 bg-[#FAFAF7] px-2 text-xs text-[#9A7B45]">
                True mean = 100
              </span>
            </div>

            {intervals.map((interval, index) => {
              const min = 85;
              const max = 115;
              const range = max - min;

              const left = ((interval.lower - min) / range) * 100;
              const width =
                ((interval.upper - interval.lower) / range) * 100;

              return (
                <div
                  key={index}
                  className="relative h-5 border-b border-[#ECEAE3]"
                >
                  <div
                    className="absolute top-2 h-[3px] rounded"
                    style={{
                      left: `${Math.max(0, left)}%`,
                      width: `${Math.min(width, 100 - Math.max(0, left))}%`,
                      backgroundColor: interval.captures
                        ? "#426B8A"
                        : "#B66C65",
                    }}
                    title={`Interval ${index + 1}: ${interval.lower.toFixed(2)} to ${interval.upper.toFixed(2)}`}
                  />
                </div>
              );
            })}

            <div className="relative mt-3 flex justify-between text-xs text-[#586575]">
              <span>85</span>
              <span>90</span>
              <span>95</span>
              <span>100</span>
              <span>105</span>
              <span>110</span>
              <span>115</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-6 text-sm text-[#586575]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-6 bg-[#426B8A]" />
            Captured mean ({capturedCount})
          </span>

          <span className="flex items-center gap-2">
            <span className="h-2 w-6 bg-[#B66C65]" />
            Missed mean ({missedCount})
          </span>
        </div>
      </div>

      {/* Interpretation */}

      <div className="mt-12 border-t border-[#DAD8CF] pt-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B45]">
          Understanding the experiment
        </p>

        <h3 className="mt-3 font-serif text-2xl">
          Statistical Interpretation
        </h3>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              01 · Confidence Level
            </p>

            <h4 className="mt-3 font-serif text-xl">
              What does 95% confidence mean?
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              A 95% confidence procedure captures the fixed population
              mean in approximately 95% of repeated samples, assuming
              the statistical model and sampling assumptions hold.
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              02 · Empirical Coverage
            </p>

            <h4 className="mt-3 font-serif text-xl">
              Why might coverage differ from 95%?
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              The observed coverage is based on a finite number of
              simulated samples. Random variation means it will not
              necessarily equal the theoretical confidence level.
              Increasing repetitions generally makes the observed
              coverage more stable.
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              03 · Sample Size
            </p>

            <h4 className="mt-3 font-serif text-xl">
              How does sample size affect interval width?
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              Larger samples produce smaller standard errors and
              narrower confidence intervals. The theoretical coverage
              remains unchanged when the confidence level is held fixed
              and the model assumptions are satisfied.
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              04 · Confidence Interpretation
            </p>

            <h4 className="mt-3 font-serif text-xl">
              What does a confidence interval not mean?
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              In the frequentist framework, the population mean is
              treated as fixed. After an interval is calculated, it
              either contains that mean or it does not. The confidence
              level describes the long-run performance of the
              interval-generating procedure.
            </p>
          </div>
        </div>
      </div>

      {/* Important note */}

      <div className="mt-8 border-l-2 border-[#9A7B45] bg-[#F1F0EA] p-6">
        <h3 className="font-serif text-xl">
          Important statistical note
        </h3>

        <p className="mt-3 leading-7 text-[#586575]">
          This experiment uses a normally distributed population with
          known standard deviation and the standard normal critical
          value. Therefore, the displayed intervals are exact
          under the simulation model. In practical applications,
          population parameters are usually unknown and other
          procedures, such as t-based confidence intervals, may be
          appropriate.
        </p>
      </div>
    </section>
  );
}
