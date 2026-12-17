
"use client";

import { useEffect, useMemo, useState } from "react";

type SignificanceLevel = 0.01 | 0.05 | 0.1;

type SimulationResults = {
  typeI: number;
  typeII: number;
  power: number;
  theoreticalTypeI: number;
  theoreticalPower: number;
  nullRejections: number;
  alternativeRejections: number;
};

function randomNormal() {
  const u1 = Math.max(Math.random(), Number.EPSILON);
  const u2 = Math.random();

  return Math.sqrt(-2 * Math.log(u1)) *
    Math.cos(2 * Math.PI * u2);
}

// Approximation of the standard normal cumulative distribution function.
function normalCDF(x: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));

  const d =
    0.3989422804 * Math.exp((-x * x) / 2);

  const probability =
    d *
    t *
    (0.319381530 +
      t *
        (-0.356563782 +
          t * (1.781477937 +
            t * (-1.821255978 + t * 1.330274429))));

  return x >= 0 ? 1 - probability : probability;
}

// Approximate two-sided standard normal critical values.
const criticalValues: Record<SignificanceLevel, number> = {
  0.01: 2.576,
  0.05: 1.96,
  0.1: 1.645,
};

function runSimulation(
  sampleSize: number,
  significanceLevel: SignificanceLevel,
  effectSize: number,
  repetitions: number
): SimulationResults {
  const populationMean = 100;
  const populationSD = 15;

  const standardError = populationSD / Math.sqrt(sampleSize);
  const criticalValue = criticalValues[significanceLevel];

  let nullRejections = 0;
  let alternativeRejections = 0;

  // Simulations when the null hypothesis is true.
  for (let i = 0; i < repetitions; i++) {
    const sampleMean =
      populationMean +
      standardError * randomNormal();

    const zStatistic =
      (sampleMean - populationMean) / standardError;

    if (Math.abs(zStatistic) > criticalValue) {
      nullRejections++;
    }
  }

  // Simulations when the alternative hypothesis is true.
  for (let i = 0; i < repetitions; i++) {
    const sampleMean =
      populationMean +
      effectSize +
      standardError * randomNormal();

    const zStatistic =
      (sampleMean - populationMean) / standardError;

    if (Math.abs(zStatistic) > criticalValue) {
      alternativeRejections++;
    }
  }

  const typeI = nullRejections / repetitions;
  const power = alternativeRejections / repetitions;
  const typeII = 1 - power;

  const standardizedEffect = effectSize / standardError;

  const theoreticalPower =
    1 -
    (
      normalCDF(criticalValue - standardizedEffect) -
      normalCDF(-criticalValue - standardizedEffect)
    );

  return {
    typeI,
    typeII,
    power,
    theoreticalTypeI: significanceLevel,
    theoreticalPower,
    nullRejections,
    alternativeRejections,
  };
}


function DistributionPlot({
  criticalValue,
  standardizedEffect,
}: {
  criticalValue: number;
  standardizedEffect: number;
}) {
  const plot = useMemo(() => {
    const width = 600;
    const height = 220;
    const baseline = 190;

    const xPosition = (x: number) =>
      ((x + 5) / 10) * width;

    const yPosition = (density: number) =>
      baseline - density * 400;

    function density(x: number, location: number) {
      return (
        (1 / Math.sqrt(2 * Math.PI)) *
        Math.exp(-((x - location) ** 2) / 2)
      );
    }

    function makePath(location: number) {
      const points: string[] = [];

      for (let i = 0; i <= 200; i++) {
        const x = -5 + (i / 200) * 10;
        const y = density(x, location);

        points.push(
          `${i === 0 ? "M" : "L"} ${xPosition(x).toFixed(3)} ${yPosition(y).toFixed(3)}`
        );
      }

      return points.join(" ");
    }

    return {
      nullPath: makePath(0),
      alternativePath: makePath(standardizedEffect),
      width,
      height,
      baseline,
      leftCritical: xPosition(-criticalValue),
      rightCritical: xPosition(criticalValue),
    };
  }, [criticalValue, standardizedEffect]);

  return (
    <div className="mt-6 overflow-x-auto border border-[#DAD8CF] bg-[#FAFAF7] p-4">
      <div className="min-w-[520px]">
        <svg
          viewBox={`0 0 ${plot.width} ${plot.height}`}
          className="w-full"
          role="img"
          aria-label="Null and alternative standard normal sampling distributions with critical values"
        >
          <rect
            x="0"
            y="0"
            width={plot.leftCritical}
            height={plot.baseline}
            fill="#B66C65"
            opacity="0.10"
          />

          <rect
            x={plot.rightCritical}
            y="0"
            width={plot.width - plot.rightCritical}
            height={plot.baseline}
            fill="#B66C65"
            opacity="0.10"
          />

          <line
            x1="0"
            y1={plot.baseline}
            x2={plot.width}
            y2={plot.baseline}
            stroke="#A9A69C"
          />

          <line
            x1={plot.leftCritical}
            y1="10"
            x2={plot.leftCritical}
            y2={plot.baseline}
            stroke="#B66C65"
            strokeDasharray="5 4"
          />

          <line
            x1={plot.rightCritical}
            y1="10"
            x2={plot.rightCritical}
            y2={plot.baseline}
            stroke="#B66C65"
            strokeDasharray="5 4"
          />

          <path
            d={plot.nullPath}
            fill="none"
            stroke="#426B8A"
            strokeWidth="3"
          />

          <path
            d={plot.alternativePath}
            fill="none"
            stroke="#9A7B45"
            strokeWidth="3"
          />

          {[-5, -3, -1, 0, 1, 3, 5].map((value) => (
            <text
              key={value}
              x={((value + 5) / 10) * plot.width}
              y="210"
              textAnchor="middle"
              fontSize="11"
              fill="#586575"
            >
              {value}
            </text>
          ))}
        </svg>

        <div className="mt-3 flex flex-wrap gap-5 text-xs text-[#586575]">
          <span className="flex items-center gap-2">
            <span className="h-[3px] w-6 bg-[#426B8A]" />
            Null distribution
          </span>

          <span className="flex items-center gap-2">
            <span className="h-[3px] w-6 bg-[#9A7B45]" />
            Alternative distribution
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 bg-[#B66C65] opacity-50" />
            Rejection regions
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HypothesisTestingSimulator() {
  const [sampleSize, setSampleSize] = useState(30);

  const [significanceLevel, setSignificanceLevel] =
    useState<SignificanceLevel>(0.05);

  const [effectSize, setEffectSize] = useState(5);

  const [repetitions, setRepetitions] = useState(1000);

  const [simulation, setSimulation] = useState(0);

  const [results, setResults] = useState<SimulationResults>({
  typeI: 0,
  typeII: 0,
  power: 0,
  theoreticalTypeI: 0.05,
  theoreticalPower: 0,
  nullRejections: 0,
  alternativeRejections: 0,
});

useEffect(() => {
  const newResults = runSimulation(
    sampleSize,
    significanceLevel,
    effectSize,
    repetitions
  );

  setResults(newResults);
}, [
  sampleSize,
  significanceLevel,
  effectSize,
  repetitions,
  simulation,
]);

  const standardError = 15 / Math.sqrt(sampleSize);

  const standardizedEffect = effectSize / standardError;

  const criticalValue = criticalValues[significanceLevel];

  return (
    <section className="mt-12 border border-[#DAD8CF] bg-white p-6 md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B45]">
        Interactive Experiment 03
      </p>

      <h2 className="mt-3 font-serif text-3xl">
        Hypothesis Testing and Statistical Power
      </h2>

      <p className="mt-4 leading-7 text-[#586575]">
        Investigate how significance levels, sample sizes, and
        effect sizes influence hypothesis testing decisions.
        Repeatedly simulate tests under the null and alternative
        hypotheses to understand Type I error, Type II error,
        and statistical power.
      </p>

      {/* Hypotheses */}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
          <p className="text-sm text-[#9A7B45]">
            Null Hypothesis
          </p>

          <p className="mt-3 font-serif text-xl">
            H₀: μ = 100
          </p>

          <p className="mt-2 text-sm leading-6 text-[#586575]">
            The population mean equals the hypothesized value.
          </p>
        </div>

        <div className="border border-[#DAD8CF] bg-[#FAFAF7] p-5">
          <p className="text-sm text-[#9A7B45]">
            Alternative Hypothesis
          </p>

          <p className="mt-3 font-serif text-xl">
            H₁: μ ≠ 100
          </p>

          <p className="mt-2 text-sm leading-6 text-[#586575]">
            The population mean differs from the hypothesized value.
          </p>
        </div>
      </div>

      {/* Controls */}

      <div className="mt-10">
        <h3 className="font-serif text-2xl">
          Simulation Controls
        </h3>

        <div className="mt-6 grid gap-7 md:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium">
              Significance level: {significanceLevel}
            </label>

            <select
              value={significanceLevel}
              onChange={(event) =>
                setSignificanceLevel(
                  Number(event.target.value) as SignificanceLevel
                )
              }
              className="w-full border border-[#DAD8CF] bg-[#FAFAF7] p-3"
            >
              <option value={0.01}>0.01 (1%)</option>
              <option value={0.05}>0.05 (5%)</option>
              <option value={0.1}>0.10 (10%)</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium">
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
            <label className="mb-3 block text-sm font-medium">
              True effect size: {effectSize.toFixed(1)}
            </label>

            <input
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={effectSize}
              onChange={(event) =>
                setEffectSize(Number(event.target.value))
              }
              className="w-full accent-[#9A7B45]"
            />

            <p className="mt-2 text-xs text-[#586575]">
              True alternative mean: {(100 + effectSize).toFixed(1)}
            </p>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium">
              Number of repeated tests: {repetitions}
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
          </div>
        </div>

        <button
          onClick={() => setSimulation((previous) => previous + 1)}
          className="mt-7 bg-[#172B43] px-6 py-3 text-sm text-white transition hover:bg-[#294766]"
        >
          Run new simulation
        </button>
      </div>

      {/* Results */}

      <div className="mt-12 border-t border-[#DAD8CF] pt-8">
        <h3 className="font-serif text-2xl">
          Simulation Results
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#586575]">
          The simulator performs two separate sets of repeated tests:
          one when the null hypothesis is true and another when the
          alternative hypothesis is true.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Empirical Type I Error",
              value: results.typeI,
              color: "#B66C65",
            },
            {
              label: "Empirical Type II Error",
              value: results.typeII,
              color: "#9A7B45",
            },
            {
              label: "Empirical Statistical Power",
              value: results.power,
              color: "#426B8A",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-[#DAD8CF] bg-[#FAFAF7] p-5"
            >
              <p className="text-sm text-[#586575]">
                {item.label}
              </p>

              <p
                className="mt-3 font-serif text-3xl"
                style={{ color: item.color }}
              >
                {(item.value * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="border border-[#DAD8CF] p-5">
            <p className="text-sm text-[#586575]">
              Theoretical Type I Error
            </p>
            <p className="mt-2 font-serif text-2xl">
              {(results.theoreticalTypeI * 100).toFixed(1)}%
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-5">
            <p className="text-sm text-[#586575]">
              Theoretical Statistical Power
            </p>
            <p className="mt-2 font-serif text-2xl">
              {(results.theoreticalPower * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="mt-6 border border-[#DAD8CF] p-5">
          <h4 className="font-serif text-xl">
            Repeated test decisions
          </h4>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-sm text-[#586575]">
                Under H₀: rejected {results.nullRejections} of {repetitions} tests
              </p>

              <div className="mt-2 h-3 overflow-hidden bg-[#ECEAE3]">
                <div
                  className="h-full bg-[#B66C65]"
                  style={{
                    width: `${results.typeI * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <p className="text-sm text-[#586575]">
                Under H₁: rejected {results.alternativeRejections} of {repetitions} tests
              </p>

              <div className="mt-2 h-3 overflow-hidden bg-[#ECEAE3]">
                <div
                  className="h-full bg-[#426B8A]"
                  style={{
                    width: `${results.power * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution visualization */}

      <div className="mt-12 border-t border-[#DAD8CF] pt-8">
        <h3 className="font-serif text-2xl">
          Null and Alternative Distributions
        </h3>

        <p className="mt-3 leading-7 text-[#586575]">
          The horizontal axis represents the z-statistic. Under the
          null hypothesis, its distribution is standard normal.
          Under the alternative hypothesis, its distribution is
          shifted according to the true effect size and standard error.
          The dashed lines mark the two-sided critical values.
        </p>

        <DistributionPlot
          criticalValue={criticalValue}
          standardizedEffect={standardizedEffect}
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="bg-[#F1F0EA] p-4">
            <p className="text-sm text-[#586575]">
              Negative critical value
            </p>
            <p className="mt-2 font-serif text-xl">
              {-criticalValue.toFixed(3)}
            </p>
          </div>

          <div className="bg-[#F1F0EA] p-4">
            <p className="text-sm text-[#586575]">
              Positive critical value
            </p>
            <p className="mt-2 font-serif text-xl">
              {criticalValue.toFixed(3)}
            </p>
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
              01 · Type I Error
            </p>

            <h4 className="mt-3 font-serif text-xl">
              False positive
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              A Type I error occurs when the null hypothesis is
              rejected even though it is true. Its long-run probability
              is controlled by the significance level, assuming the
              test assumptions hold.
            </p>

            <p className="mt-3 font-serif text-lg">
              α = P(Reject H₀ | H₀ true)
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              02 · Type II Error
            </p>

            <h4 className="mt-3 font-serif text-xl">
              False negative
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              A Type II error occurs when the null hypothesis is
              not rejected even though the specified alternative
              is true. Its probability depends on the true effect,
              sample size, variability, and significance level.
            </p>

            <p className="mt-3 font-serif text-lg">
              β = P(Fail to reject H₀ | H₁ true)
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              03 · Statistical Power
            </p>

            <h4 className="mt-3 font-serif text-xl">
              Detecting a real effect
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              Power is the probability of rejecting the null
              hypothesis when the specified alternative is true.
              Higher power means a greater probability of detecting
              the effect under the assumed model.
            </p>

            <p className="mt-3 font-serif text-lg">
              Power = 1 − β
            </p>
          </div>

          <div className="border border-[#DAD8CF] p-6">
            <p className="text-sm font-semibold text-[#9A7B45]">
              04 · Sample Size and Effect Size
            </p>

            <h4 className="mt-3 font-serif text-xl">
              What increases power?
            </h4>

            <p className="mt-3 leading-7 text-[#586575]">
              Larger samples reduce the standard error. Larger true
              effects are easier to detect. Both generally increase
              statistical power when other conditions remain fixed.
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
          The simulator uses a two-sided, one-sample z-test with
          known population standard deviation σ = 15. It generates
          sample means directly from their exact normal sampling
          distribution rather than generating every individual
          observation. This is mathematically equivalent for this
          test and makes repeated simulation faster.
        </p>

        <p className="mt-3 leading-7 text-[#586575]">
          The alternative hypothesis is two-sided, but the simulated
          alternative mean is set above the null mean. The theoretical
          power calculation accounts for both tails of the rejection
          region.
        </p>

        <p className="mt-3 leading-7 text-[#586575]">
          If the effect size is zero, the null and alternative
          distributions coincide. In that case, the rejection
          probability is approximately α, and power is not meaningfully
          distinguishable from the Type I error rate.
        </p>
      </div>
    </section>
  );
}
