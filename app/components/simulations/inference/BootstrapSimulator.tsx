
"use client";

import { useEffect, useMemo, useState } from "react";

type Statistic = "mean" | "median";

type BootstrapResults = {
  estimates: number[];
  originalEstimate: number;
  standardError: number;
  lowerLimit: number;
  upperLimit: number;
};

const sampleData = [
  112, 118, 121, 125, 116,
  130, 128, 119, 123, 135,
  127, 114, 122, 132, 126,
  120, 117, 129, 124, 138,
  115, 131, 121, 126, 134,
  119, 128, 123, 137, 125,
];

function calculateMean(data: number[]) {
  return data.reduce((sum, value) => sum + value, 0) / data.length;
}

function calculateMedian(data: number[]) {
  const sorted = [...data].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }

  return sorted[middle];
}

function calculateStatistic(data: number[], statistic: Statistic) {
  return statistic === "mean"
    ? calculateMean(data)
    : calculateMedian(data);
}

function quantile(data: number[], probability: number) {
  const sorted = [...data].sort((a, b) => a - b);

  const position = (sorted.length - 1) * probability;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);

  if (lower === upper) {
    return sorted[lower];
  }

  const weight = position - lower;

  return (
    sorted[lower] * (1 - weight) +
    sorted[upper] * weight
  );
}

function runBootstrap(
  data: number[],
  repetitions: number,
  statistic: Statistic
): BootstrapResults {
  const originalEstimate = calculateStatistic(data, statistic);

  const estimates: number[] = [];

  for (let i = 0; i < repetitions; i++) {
    const bootstrapSample: number[] = [];

    for (let j = 0; j < data.length; j++) {
      const randomIndex = Math.floor(Math.random() * data.length);

      bootstrapSample.push(data[randomIndex]);
    }

    estimates.push(
      calculateStatistic(bootstrapSample, statistic)
    );
  }

  const bootstrapMean = calculateMean(estimates);

  const variance =
    estimates.reduce(
      (sum, value) => sum + (value - bootstrapMean) ** 2,
      0
    ) / (estimates.length - 1);

  const standardError = Math.sqrt(variance);

  return {
    estimates,
    originalEstimate,
    standardError,
    lowerLimit: quantile(estimates, 0.025),
    upperLimit: quantile(estimates, 0.975),
  };
}

export default function BootstrapSimulator() {
  const [repetitions, setRepetitions] = useState(1000);

  const [statistic, setStatistic] =
    useState<Statistic>("mean");

  const [simulation, setSimulation] = useState(0);

  const [results, setResults] =
    useState<BootstrapResults | null>(null);

  useEffect(() => {
    const newResults = runBootstrap(
      sampleData,
      repetitions,
      statistic
    );

    setResults(newResults);
  }, [repetitions, statistic, simulation]);

  const histogram = useMemo(() => {
    if (!results) return [];

    const values = results.estimates;

    const minimum = Math.min(...values);
    const maximum = Math.max(...values);

    const binCount = 14;

    const range = maximum - minimum || 1;

    const binWidth = range / binCount;

    const bins = Array.from(
      { length: binCount },
      (_, index) => ({
        start: minimum + index * binWidth,
        end: minimum + (index + 1) * binWidth,
        count: 0,
      })
    );

    values.forEach((value) => {
      const index = Math.min(
        Math.floor((value - minimum) / binWidth),
        binCount - 1
      );

      bins[index].count++;
    });

    return bins;
  }, [results]);

  const maximumFrequency =
    histogram.length > 0
      ? Math.max(...histogram.map((bin) => bin.count))
      : 1;

  const statisticLabel =
    statistic === "mean" ? "Mean" : "Median";

  return (
    <section className="mt-12 border border-[#DAD8CF] bg-white p-6 md:p-8">

      {/* Introduction */}

      <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B45]">
        Interactive Experiment 04
      </p>

      <h2 className="mt-3 font-serif text-3xl">
        Bootstrap and Resampling
      </h2>

      <p className="mt-4 leading-7 text-[#586575]">
        Explore how repeated sampling with replacement can
        approximate the sampling distribution of a statistic.
        Investigate bootstrap standard errors and confidence
        intervals without requiring a complicated analytical
        formula.
      </p>

      {/* Dataset */}

      <div className="mt-8 border border-[#DAD8CF] bg-[#FAFAF7] p-5">

        <p className="text-xs uppercase tracking-widest text-[#9A7B45]">
          Original sample dataset
        </p>

        <h3 className="mt-3 font-serif text-xl">
          Systolic blood pressure observations
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#586575]">
          The following 30 observations represent a hypothetical
          sample of systolic blood pressure measurements in mmHg.
          This dataset is illustrative, not real patient data.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {sampleData.map((value, index) => (
            <span
              key={index}
              className="border border-[#DAD8CF] bg-white px-3 py-2 text-sm tabular-nums"
            >
              {value}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-6 text-sm text-[#586575]">
          <span>
            Sample size: <strong>{sampleData.length}</strong>
          </span>

          <span>
            Minimum: <strong>{Math.min(...sampleData)}</strong>
          </span>

          <span>
            Maximum: <strong>{Math.max(...sampleData)}</strong>
          </span>
        </div>
      </div>

      {/* Bootstrap explanation */}

      <div className="mt-8 border-l-2 border-[#9A7B45] bg-[#F1F0EA] p-5">

        <h3 className="font-serif text-xl">
          What happens during bootstrap resampling?
        </h3>

        <ol className="mt-4 space-y-3 text-sm leading-6 text-[#586575]">
          <li>
            <strong>01.</strong> Begin with the original sample of
            30 observations.
          </li>

          <li>
            <strong>02.</strong> Randomly select 30 observations
            from that sample, with replacement.
          </li>

          <li>
            <strong>03.</strong> Calculate the selected statistic
            from this bootstrap sample.
          </li>

          <li>
            <strong>04.</strong> Repeat the process many times to
            construct a bootstrap distribution.
          </li>

          <li>
            <strong>05.</strong> Use the resulting distribution
            to estimate standard error and confidence intervals.
          </li>
        </ol>
      </div>

      {/* Controls */}

      <div className="mt-10">

        <h3 className="font-serif text-2xl">
          Simulation Controls
        </h3>

        <div className="mt-6 grid gap-7 md:grid-cols-2">

          <div>
            <label className="mb-3 block text-sm font-medium">
              Number of bootstrap repetitions: {repetitions.toLocaleString()}
            </label>

            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={repetitions}
              onChange={(event) =>
                setRepetitions(Number(event.target.value))
              }
              className="w-full accent-[#9A7B45]"
            />

            <div className="mt-2 flex justify-between text-xs text-[#687586]">
              <span>100</span>
              <span>5,000</span>
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium">
              Statistic to estimate
            </label>

            <select
              value={statistic}
              onChange={(event) =>
                setStatistic(event.target.value as Statistic)
              }
              className="w-full border border-[#DAD8CF] bg-[#FAFAF7] p-3"
            >
              <option value="mean">Sample Mean</option>
              <option value="median">Sample Median</option>
            </select>
          </div>

        </div>

        <button
          onClick={() => setSimulation((previous) => previous + 1)}
          className="mt-7 bg-[#172B43] px-6 py-3 text-sm text-white transition hover:bg-[#294766]"
        >
          Run new bootstrap simulation
        </button>

      </div>

      {/* Results */}

      <div className="mt-12 border-t border-[#DAD8CF] pt-8">

        <h3 className="font-serif text-2xl">
          Bootstrap Results
        </h3>

        {!results ? (
          <p className="mt-5 text-sm text-[#687586]">
            Generating bootstrap samples...
          </p>
        ) : (
          <>
            <p className="mt-3 text-sm leading-6 text-[#586575]">
              The simulator has generated {repetitions.toLocaleString()}
              {" "}bootstrap samples. Each bootstrap sample contains
              {` ${sampleData.length} `}observations drawn with
              replacement from the original dataset.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
                <p className="text-sm text-[#586575]">
                  Original sample {statisticLabel.toLowerCase()}
                </p>

                <p className="mt-3 font-serif text-3xl text-[#426B8A]">
                  {results.originalEstimate.toFixed(2)}
                </p>
              </div>

              <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
                <p className="text-sm text-[#586575]">
                  Bootstrap standard error
                </p>

                <p className="mt-3 font-serif text-3xl text-[#9A7B45]">
                  {results.standardError.toFixed(3)}
                </p>
              </div>

              <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
                <p className="text-sm text-[#586575]">
                  Bootstrap repetitions
                </p>

                <p className="mt-3 font-serif text-3xl">
                  {repetitions.toLocaleString()}
                </p>
              </div>

            </div>

            {/* Confidence interval */}

            <div className="mt-6 border border-[#DAD8CF] p-6">

              <p className="text-xs uppercase tracking-widest text-[#9A7B45]">
                Percentile bootstrap interval
              </p>

              <h4 className="mt-3 font-serif text-2xl">
                95% Confidence Interval
              </h4>

              <div className="mt-5 grid grid-cols-2 gap-4">

                <div className="bg-[#F1F0EA] p-4">
                  <p className="text-sm text-[#586575]">
                    Lower limit (2.5%)
                  </p>

                  <p className="mt-2 font-serif text-2xl">
                    {results.lowerLimit.toFixed(2)}
                  </p>
                </div>

                <div className="bg-[#F1F0EA] p-4">
                  <p className="text-sm text-[#586575]">
                    Upper limit (97.5%)
                  </p>

                  <p className="mt-2 font-serif text-2xl">
                    {results.upperLimit.toFixed(2)}
                  </p>
                </div>

              </div>

              <div className="mt-6">
                <div className="relative h-3 bg-[#ECEAE3]">
                  <div
                    className="absolute h-full bg-[#9A7B45]"
                    style={{
                      left: "0%",
                      width: "100%",
                    }}
                  />

                  <div
                    className="absolute top-[-4px] h-5 w-1 bg-[#172B43]"
                    style={{
                      left: `${
                        ((results.originalEstimate -
                          results.lowerLimit) /
                          (results.upperLimit -
                            results.lowerLimit || 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex justify-between text-xs text-[#687586]">
                  <span>{results.lowerLimit.toFixed(2)}</span>

                  <span>
                    Original estimate: {results.originalEstimate.toFixed(2)}
                  </span>

                  <span>{results.upperLimit.toFixed(2)}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-[#586575]">
                This interval uses the 2.5th and 97.5th percentiles
                of the bootstrap distribution. It is a percentile
                bootstrap confidence interval.
              </p>

            </div>

            {/* Histogram */}

            <div className="mt-10">

              <h3 className="font-serif text-2xl">
                Bootstrap Sampling Distribution
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#586575]">
                Each bar represents the frequency of a range of
                bootstrap estimates. The distribution illustrates
                how the selected statistic varies across repeated
                resampling.
              </p>

              <div className="mt-6 border border-[#DAD8CF] bg-[#FAFAF7] p-4 md:p-6">

                <div className="flex h-56 items-end gap-1 border-b border-l border-[#C9C7BE] px-2">

                  {histogram.map((bin, index) => (
                    <div
                      key={index}
                      className="group relative flex h-full flex-1 items-end justify-center"
                    >
                      <div
                        className="w-full bg-[#426B8A] transition-all duration-300 hover:bg-[#9A7B45]"
                        style={{
                          height: `${
                            (bin.count / maximumFrequency) * 100
                          }%`,
                          minHeight: bin.count > 0 ? "2px" : "0px",
                        }}
                      />

                      <div className="pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap border border-[#DAD8CF] bg-white px-3 py-2 text-xs shadow-sm group-hover:block">
                        {bin.start.toFixed(2)} – {bin.end.toFixed(2)}
                        <br />
                        Frequency: {bin.count}
                      </div>
                    </div>
                  ))}

                </div>

                <div className="mt-3 flex justify-between text-xs text-[#687586]">
                  <span>
                    {histogram[0]?.start.toFixed(2) ?? "—"}
                  </span>

                  <span>
                    Bootstrap estimates →
                  </span>

                  <span>
                    {histogram[histogram.length - 1]?.end.toFixed(2) ?? "—"}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#586575]">
                  <span className="h-3 w-3 bg-[#426B8A]" />
                  Frequency of bootstrap estimates
                </div>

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
                    01 · Bootstrap Distribution
                  </p>

                  <h4 className="mt-3 font-serif text-xl">
                    Sampling variability
                  </h4>

                  <p className="mt-3 leading-7 text-sm text-[#586575]">
                    The bootstrap distribution is formed by
                    calculating a statistic from many resampled
                    datasets. It approximates the sampling
                    distribution of that statistic under the
                    empirical distribution of the observed data.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-sm font-semibold text-[#9A7B45]">
                    02 · Standard Error
                  </p>

                  <h4 className="mt-3 font-serif text-xl">
                    Measuring uncertainty
                  </h4>

                  <p className="mt-3 leading-7 text-sm text-[#586575]">
                    The standard deviation of the bootstrap
                    estimates provides an estimate of the
                    standard error of the original statistic.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-sm font-semibold text-[#9A7B45]">
                    03 · Confidence Interval
                  </p>

                  <h4 className="mt-3 font-serif text-xl">
                    Quantifying uncertainty
                  </h4>

                  <p className="mt-3 leading-7 text-sm text-[#586575]">
                    The percentile interval uses the central
                    95% of the bootstrap estimates. It provides
                    an interval estimate based on the observed
                    sample.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-sm font-semibold text-[#9A7B45]">
                    04 · Number of Repetitions
                  </p>

                  <h4 className="mt-3 font-serif text-xl">
                    Monte Carlo stability
                  </h4>

                  <p className="mt-3 leading-7 text-sm text-[#586575]">
                    Increasing the number of bootstrap repetitions
                    generally makes the estimated bootstrap
                    distribution, standard error, and interval
                    more stable. It does not increase the
                    information contained in the original sample.
                  </p>
                </div>

              </div>
            </div>

          </>
        )}
      </div>

      {/* Important note */}

      <div className="mt-10 border-l-2 border-[#9A7B45] bg-[#F1F0EA] p-6">

        <h3 className="font-serif text-xl">
          Important statistical note
        </h3>

        <p className="mt-3 leading-7 text-sm text-[#586575]">
          This experiment uses the ordinary nonparametric
          individual-level bootstrap. Observations are sampled
          independently with replacement from the original
          empirical sample.
        </p>

        <p className="mt-3 leading-7 text-sm text-[#586575]">
          This approach assumes that the observations can
          reasonably be treated as independent and identically
          distributed. It may not be appropriate for clustered,
          stratified, or multistage survey data without adapting
          the resampling procedure to the sampling design.
        </p>

        <p className="mt-3 leading-7 text-sm text-[#586575]">
          For example, Bangladesh health surveys often use
          cluster-based sampling. In such settings, a
          cluster bootstrap or another design-aware resampling
          method may be necessary to preserve the dependence
          structure of the observations.
        </p>

      </div>

    </section>
  );
}
