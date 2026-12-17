
"use client";

import { useEffect, useMemo, useState } from "react";

type Distribution = "normal" | "uniform" | "exponential";

type SimulationResults = {
  population: number[];
  sampleMeans: number[];
  populationMean: number;
  simulatedMean: number;
  theoreticalSE: number;
  simulatedSE: number;
};

function randomNormal() {
  const u1 = Math.max(Math.random(), Number.EPSILON);
  const u2 = Math.random();

  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function generateValue(distribution: Distribution) {
  if (distribution === "normal") return randomNormal();

  if (distribution === "uniform") {
    return Math.random() * 2 - 1;
  }

  return -Math.log(1 - Math.random());
}

function mean(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function standardDeviation(values: number[]) {
  const average = mean(values);

  const variance =
    values.reduce((sum, value) => sum + (value - average) ** 2, 0) /
    (values.length - 1);

  return Math.sqrt(variance);
}

function createHistogram(values: number[], bins = 25) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const width = (max - min || 1) / bins;

  const counts = Array(bins).fill(0);

  values.forEach((value) => {
    const index = Math.min(
      bins - 1,
      Math.floor((value - min) / width)
    );

    counts[index]++;
  });

  const maximum = Math.max(...counts, 1);

  return counts.map((count, index) => ({
    x: min + (index + 0.5) * width,
    height: (count / maximum) * 100,
  }));
}

function Histogram({
  values,
  title,
  color,
}: {
  values: number[];
  title: string;
  color: string;
}) {
  const bars = useMemo(() => createHistogram(values), [values]);

  return (
    <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
      <h3 className="font-serif text-xl">{title}</h3>

      <div className="mt-6 flex h-48 items-end gap-[2px] border-b border-l border-[#DAD8CF] px-2">
        {bars.map((bar, index) => (
          <div
            key={index}
            title={`Bin center: ${bar.x.toFixed(2)}`}
            className="flex-1 transition-all duration-300"
            style={{
              height: `${bar.height}%`,
              backgroundColor: color,
              opacity: 0.8,
            }}
          />
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-[#586575]">
        Distribution of values
      </p>
    </div>
  );
}

export default function SamplingDistributionSimulator() {
  const [distribution, setDistribution] =
    useState<Distribution>("exponential");

  const [sampleSize, setSampleSize] = useState(30);
  const [repetitions, setRepetitions] = useState(1000);
  const [simulation, setSimulation] = useState(0);

  const [results, setResults] = useState<SimulationResults | null>(null);

  useEffect(() => {
    const population = Array.from(
      { length: 10000 },
      () => generateValue(distribution)
    );

    const sampleMeans = Array.from(
      { length: repetitions },
      () => {
        const sample = Array.from(
          { length: sampleSize },
          () => generateValue(distribution)
        );

        return mean(sample);
      }
    );

    const populationMean =
      distribution === "normal" ? 0 : distribution === "uniform" ? 0 : 1;

    const populationSD =
      distribution === "normal"
        ? 1
        : distribution === "uniform"
          ? 1 / Math.sqrt(3)
          : 1;

    const theoreticalSE = populationSD / Math.sqrt(sampleSize);

    setResults({
      population,
      sampleMeans,
      populationMean,
      simulatedMean: mean(sampleMeans),
      theoreticalSE,
      simulatedSE: standardDeviation(sampleMeans),
    });
  }, [distribution, sampleSize, repetitions, simulation]);

  const populationDescription = {
    normal:
      "The original population follows a normal distribution with mean 0 and standard deviation 1. Its sampling distribution of the mean is also normally distributed for every sample size.",
    uniform:
      "The original population is uniformly distributed between -1 and 1. It is symmetric but not normally distributed. As sample size increases, its sampling distribution approaches a normal distribution.",
    exponential:
      "The original population follows a right-skewed exponential distribution with mean 1 and standard deviation 1. This provides a useful demonstration of how the Central Limit Theorem works even when the original population is not normal.",
  }[distribution];

  const cltDescription =
    distribution === "normal"
      ? "Because the original population is normal, the sampling distribution of the sample mean is exactly normal for any sample size. The Central Limit Theorem is not needed to establish normality in this case."
      : distribution === "uniform"
        ? "As sample size increases, the sampling distribution becomes increasingly bell-shaped. This illustrates the Central Limit Theorem for a non-normal but bounded population."
        : "The exponential population is strongly right-skewed. With larger sample sizes, the distribution of sample means becomes more approximately normal. The convergence may be slower than for the uniform population.";

  const seDescription =
    `With a sample size of ${sampleSize}, the theoretical standard error is ${results?.theoreticalSE.toFixed(4)}. Increasing sample size reduces the standard error at the rate of 1 divided by the square root of the sample size.`;

  return (
    <section className="mt-12 border border-[#DAD8CF] bg-white p-6 md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B45]">
        Interactive Experiment 01
      </p>

      <h2 className="mt-3 font-serif text-3xl">
        Sampling Distribution Simulator
      </h2>

      <p className="mt-4 leading-7 text-[#586575]">
        Repeatedly draw random samples from a population and observe how
        the distribution of sample means behaves.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Population distribution
          </label>

          <select
            value={distribution}
            onChange={(event) =>
              setDistribution(event.target.value as Distribution)
            }
            className="w-full border border-[#DAD8CF] bg-[#FAFAF7] p-3"
          >
            <option value="normal">Normal</option>
            <option value="uniform">Uniform</option>
            <option value="exponential">Exponential</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Sample size: {sampleSize}
          </label>

          <input
            type="range"
            min="2"
            max="200"
            value={sampleSize}
            onChange={(event) => setSampleSize(Number(event.target.value))}
            className="w-full accent-[#9A7B45]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Repetitions: {repetitions}
          </label>

          <input
            type="range"
            min="100"
            max="5000"
            step="100"
            value={repetitions}
            onChange={(event) => setRepetitions(Number(event.target.value))}
            className="w-full accent-[#9A7B45]"
          />
        </div>
      </div>

      <button
        onClick={() => setSimulation((previous) => previous + 1)}
        className="mt-7 bg-[#172B43] px-6 py-3 text-sm text-white transition hover:bg-[#294766]"
      >
        Generate new simulation
      </button>

      {!results ? (
        <div className="mt-10 border border-[#DAD8CF] bg-[#F1F0EA] p-8 text-center text-[#586575]">
          Generating your first simulation...
        </div>
      ) : (
        <>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Histogram
              values={results.population}
              title="Original Population"
              color="#9A7B45"
            />

            <Histogram
              values={results.sampleMeans}
              title="Sampling Distribution of the Mean"
              color="#426B8A"
            />
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-2xl">
              Statistical Results
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  label: "Theoretical Population Mean",
                  value: results.populationMean,
                },
                {
                  label: "Simulated Mean of Sample Means",
                  value: results.simulatedMean,
                },
                {
                  label: "Theoretical Standard Error",
                  value: results.theoreticalSE,
                },
                {
                  label: "Simulated Standard Error",
                  value: results.simulatedSE,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border border-[#DAD8CF] bg-[#FAFAF7] p-5"
                >
                  <p className="text-sm text-[#586575]">{item.label}</p>
                  <p className="mt-3 font-serif text-2xl">
                    {item.value.toFixed(4)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Statistical Interpretation */}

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
                  01 · Population Distribution
                </p>

                <h4 className="mt-3 font-serif text-xl">
                  Where the observations come from
                </h4>

                <p className="mt-3 leading-7 text-[#586575]">
                  {populationDescription}
                </p>
              </div>

              <div className="border border-[#DAD8CF] p-6">
                <p className="text-sm font-semibold text-[#9A7B45]">
                  02 · Sampling Distribution
                </p>

                <h4 className="mt-3 font-serif text-xl">
                  Why the second histogram is different
                </h4>

                <p className="mt-3 leading-7 text-[#586575]">
                  Each value in the second histogram represents the mean
                  of one random sample. Repeating this process creates
                  a distribution of sample means rather than individual
                  observations.
                </p>

                <p className="mt-3 leading-7 text-[#586575]">
                  The sampling distribution is centred around the
                  population mean, although its simulated mean may
                  fluctuate slightly.
                </p>
              </div>

              <div className="border border-[#DAD8CF] p-6">
                <p className="text-sm font-semibold text-[#9A7B45]">
                  03 · Standard Error
                </p>

                <h4 className="mt-3 font-serif text-xl">
                  Understanding sampling variability
                </h4>

                <div className="my-5 bg-[#F1F0EA] p-4 text-center">
                  <p className="font-serif text-xl">
                    SE(X̄) = σ / √n
                  </p>
                </div>

                <p className="leading-7 text-[#586575]">
                  {seDescription}
                </p>

                <p className="mt-3 leading-7 text-[#586575]">
                  The simulated standard error estimates this variability
                  using the sample means generated in the experiment.
                  The two values will not necessarily be identical.
                </p>
              </div>

              <div className="border border-[#DAD8CF] p-6">
                <p className="text-sm font-semibold text-[#9A7B45]">
                  04 · Central Limit Theorem
                </p>

                <h4 className="mt-3 font-serif text-xl">
                  Why normality emerges
                </h4>

                <div className="my-5 bg-[#F1F0EA] p-4 text-center">
                  <p className="font-serif text-lg">
                    X̄ ≈ N(μ, σ²/n)
                  </p>
                </div>

                <p className="leading-7 text-[#586575]">
                  {cltDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Important distinction */}

          <div className="mt-8 border-l-2 border-[#9A7B45] bg-[#F1F0EA] p-6">
            <h3 className="font-serif text-xl">
              A useful distinction: LLN versus CLT
            </h3>

            <p className="mt-3 leading-7 text-[#586575]">
              The Law of Large Numbers explains why a sample mean
              approaches the population mean as the sample size
              increases. The Central Limit Theorem explains the
              approximate shape of the sampling distribution of
              the sample mean.
            </p>

            <p className="mt-3 leading-7 text-[#586575]">
              These theorems answer different questions: one concerns
              convergence towards a population value, while the other
              concerns the distributional behaviour of an estimator.
            </p>
          </div>

          {/* Repetitions explanation */}

          <div className="mt-6 border border-[#DAD8CF] p-6">
            <h3 className="font-serif text-xl">
              What does the number of repetitions do?
            </h3>

            <p className="mt-3 leading-7 text-[#586575]">
              Repetitions determine how many sample means are generated.
              Increasing repetitions makes the simulated sampling
              distribution and its estimated standard error more stable.
              It does not change the theoretical standard error, which
              depends on the population standard deviation and sample size.
            </p>
          </div>
        </>
      )}
    </section>
  );
}
