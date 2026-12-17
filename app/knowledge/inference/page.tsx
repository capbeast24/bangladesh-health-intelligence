import Link from "next/link";
import Navbar from "../../components/Navbar";
import MathEquation from "../../components/MathEquation";

const chapters = [
  { id: "introduction", number: "01", title: "Introduction to Statistical Inference" },
  { id: "sampling-distributions", number: "02", title: "Sampling and Sampling Distributions" },
  { id: "point-estimation", number: "03", title: "Point Estimation" },
  { id: "estimator-properties", number: "04", title: "Properties of Estimators" },
  { id: "estimation-methods", number: "05", title: "Methods of Estimation" },
  { id: "confidence-intervals", number: "06", title: "Confidence Intervals" },
  { id: "hypothesis-testing", number: "07", title: "Fundamentals of Hypothesis Testing" },
  { id: "p-values", number: "08", title: "Significance Tests and p-values" },
  { id: "errors-power", number: "09", title: "Type I and Type II Errors" },
  { id: "statistical-tests", number: "10", title: "Common Statistical Tests" },
  { id: "bootstrap", number: "11", title: "Bootstrap and Resampling" },
];

export default function InferencePage() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#172B43]">
      <Navbar className="border-b border-[#E5E3DC]" />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <Link href="/knowledge" className="text-sm text-[#8A806D] hover:text-[#172B43]">
          ← Knowledge Library
        </Link>

        <div className="mt-12 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58B56]">
            Statistical Foundations · Chapter 02
          </p>

          <h1 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
            Statistical Inference
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#647184]">
            Statistical inference provides the principles and methods
            through which we use sample data to draw conclusions about
            populations. It allows us to estimate unknown quantities,
            quantify uncertainty, and evaluate scientific hypotheses.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-wider text-[#8A806D]">
            <span className="border border-[#DEDCD3] px-4 py-2">11 Topics</span>
            <span className="border border-[#DEDCD3] px-4 py-2">Theory & Mathematics</span>
            <span className="border border-[#DEDCD3] px-4 py-2">Interactive Learning</span>
          </div>

<div className="mt-10 border border-[#DAD8CF] bg-[#F1F0EA] p-7">
  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
        Practical Learning
      </p>
      <h2 className="mt-3 font-serif text-2xl">
        Statistical Inference Laboratory
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-7 text-[#647184]">
        Explore sampling distributions, confidence intervals, hypothesis
        testing, and statistical power through interactive simulations.
      </p>
    </div>

    <Link
      href="/knowledge/inference/laboratory"
      className="shrink-0 bg-[#172B43] px-6 py-4 text-center text-sm text-white transition hover:bg-[#294766]"
    >
      Enter Laboratory →
    </Link>
  </div>
</div>

        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="border-t border-[#DAD8CF] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Chapter Overview
              </p>

              <h2 className="mt-4 font-serif text-3xl">
                From samples to conclusions
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-[#647184]">
                In practice, researchers rarely have access to an entire
                population. Instead, they collect samples and use
                statistical methods to learn about the larger population.
                This chapter develops the mathematical foundations behind
                that process.
              </p>
            </div>

            <div className="mt-14 border-t border-[#DAD8CF]">
              {chapters.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className="group flex items-center justify-between border-b border-[#E5E3DC] py-6 transition-colors hover:bg-[#F1F0EA]"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-serif text-sm text-[#A58B56]">
                      {chapter.number}
                    </span>
                    <span className="text-base text-[#263B52] transition-colors group-hover:text-[#A58B56]">
                      {chapter.title}
                    </span>
                  </div>
                  <span className="text-[#A58B56] transition-transform group-hover:translate-x-1">→</span>
                </a>
              ))}
            </div>
          </div>

          <aside>
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Learning Objectives
              </p>
              <ul className="mt-6 space-y-5 text-sm leading-6 text-[#526176]">
                <li>Understand the relationship between populations and samples.</li>
                <li>Learn how estimators are constructed and evaluated.</li>
                <li>Quantify uncertainty through confidence intervals.</li>
                <li>Understand the logic of statistical hypothesis testing.</li>
                <li>Apply statistical tests to scientific questions.</li>
                <li>Explore resampling methods such as the bootstrap.</li>
              </ul>
            </div>

            <div className="mt-6 border border-[#DAD8CF] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Prerequisite
              </p>
              <h3 className="mt-4 font-serif text-2xl">Probability Theory</h3>
              <p className="mt-3 text-sm leading-6 text-[#647184]">
                A foundation in random variables, probability distributions,
                expectation, variance and the central limit theorem is recommended.
              </p>
              <Link href="/knowledge/probability" className="mt-5 inline-block text-sm text-[#A58B56] hover:underline">
                Review Probability Theory →
              </Link>
            </div>
          </aside>
        </div>

        {/* SECTION 01: INTRODUCTION */}

        <section id="introduction" className="mt-28 scroll-mt-10 border-t border-[#DAD8CF] pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
            Section 01 · Foundations
          </p>

          <h2 className="mt-4 font-serif text-4xl">
            Introduction to Statistical Inference
          </h2>

          <div className="mt-10 max-w-4xl space-y-12 text-[#526176]">

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.1 What is Statistical Inference?
              </h3>
              <p className="mt-4 leading-8">
                Statistical inference is the process of using information
                obtained from a sample to make conclusions about an
                underlying population. In most scientific investigations,
                studying every individual in a population is impractical.
                Researchers therefore collect a subset of observations
                and use probability-based methods to learn about the
                population from which those observations were drawn.
              </p>
              <p className="mt-4 leading-8">
                The key challenge is uncertainty. Different samples drawn
                from the same population will generally produce different
                results. Statistical inference provides methods for
                quantifying and managing this uncertainty.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.2 Population and Sample
              </h3>
              <p className="mt-4 leading-8">
                A <strong>population</strong> is the complete collection
                of individuals, objects or observations that a researcher
                wants to study. A <strong>sample</strong> is a subset of
                that population selected for actual observation.
              </p>

              <div className="my-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">Population</p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">Entire group</h4>
                  <p className="mt-3 text-sm leading-7">
                    All children under five years of age in Bangladesh
                    who fall within the researcher's target population.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">Sample</p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">Observed subset</h4>
                  <p className="mt-3 text-sm leading-7">
                    A selected group of children examined in a
                    nationally representative health survey.
                  </p>
                </div>
              </div>

              <p className="leading-8">
                The purpose of sampling is to obtain useful information
                about the population without observing every member.
                The quality of the resulting inference depends on the
                sampling design, data quality and statistical assumptions.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.3 Parameter and Statistic
              </h3>
              <p className="mt-4 leading-8">
                A <strong>parameter</strong> is a numerical characteristic
                of a population. It is usually fixed but unknown.
                A <strong>statistic</strong> is a numerical quantity
                calculated from sample observations. Statistics are
                commonly used to estimate population parameters.
              </p>

              <p className="mt-6 font-medium text-[#172B43]">
                Population mean:
              </p>
              <MathEquation
                equation={String.raw`\mu = \frac{1}{N}\sum_{i=1}^{N}X_i`}
                />



              <p className="mt-6 font-medium text-[#172B43]">
                Sample mean:
              </p>
              <MathEquation
  equation={String.raw`\bar{X} = \frac{1}{n}\sum_{i=1}^{n}X_i`}
/>


              <p className="leading-8">
                Here, \(N\) represents the population size, while \(n\)
                represents the sample size. The population mean \(\mu\)
                is a parameter, whereas the sample mean \(\bar X\) is
                a statistic.
              </p>

              <div className="mt-6 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
                <p className="font-semibold text-[#172B43]">Important distinction</p>
                <p className="mt-2 text-sm leading-7">
                  A parameter describes a population. A statistic
                  describes a sample. A statistic may change from
                  sample to sample, even when the population remains
                  unchanged.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.4 Descriptive and Inferential Statistics
              </h3>
              <p className="mt-4 leading-8">
                Descriptive statistics summarize the information
                contained in observed data. Inferential statistics
                go further by using sample information to draw
                conclusions about a broader population.
              </p>

              <div className="mt-7 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DAD8CF] text-[#172B43]">
                      <th className="py-4 pr-4">Descriptive statistics</th>
                      <th className="py-4">Inferential statistics</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#E5E3DC]">
                      <td className="py-4 pr-4">Summarizes observed data.</td>
                      <td className="py-4">Draws conclusions about a population.</td>
                    </tr>
                    <tr className="border-b border-[#E5E3DC]">
                      <td className="py-4 pr-4">Uses means, medians and proportions.</td>
                      <td className="py-4">Uses estimation and hypothesis testing.</td>
                    </tr>
                    <tr className="border-b border-[#E5E3DC]">
                      <td className="py-4 pr-4">Describes the collected sample.</td>
                      <td className="py-4">Accounts for sampling uncertainty.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-6 leading-8">
                For example, calculating the percentage of anaemic
                children in a survey sample is descriptive. Using
                that percentage to estimate anaemia prevalence among
                all children in the target population is inferential.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.5 Sampling Variability
              </h3>
              <p className="mt-4 leading-8">
                Sampling variability refers to the natural variation
                in a statistic across different samples drawn from
                the same population using the same sampling procedure.
                Even if the population is unchanged, two samples
                will rarely produce exactly the same sample mean
                or sample proportion.
              </p>

              <p className="mt-4 leading-8">
                This variation is not necessarily a mistake. It is
                an inherent consequence of sampling and is one of
                the main reasons statistical inference is needed.
              </p>

              <MathEquation
  equation={String.raw`\bar{X}_1 \neq \bar{X}_2 \quad \text{in general}`}
/>

              <p className="leading-8">
                Understanding sampling variability leads naturally
                to the concept of a sampling distribution, which
                we will study in Section 02.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                1.6 Two Main Objectives of Statistical Inference
              </h3>

              <p className="mt-4 leading-8">
                Statistical inference has two fundamental objectives:
                estimating unknown population parameters and testing
                scientific hypotheses about those parameters.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">Objective 01</p>
                  <h4 className="mt-3 font-serif text-2xl text-[#172B43]">Estimation</h4>
                  <p className="mt-3 text-sm leading-7">
                    Using sample data to estimate unknown quantities,
                    such as a population mean, variance or prevalence.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">Objective 02</p>
                  <h4 className="mt-3 font-serif text-2xl text-[#172B43]">Hypothesis testing</h4>
                  <p className="mt-3 text-sm leading-7">
                    Evaluating whether sample evidence is consistent
                    with a specified claim about a population.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DAD8CF] pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Section Summary
              </p>
              <ul className="mt-5 list-disc space-y-3 pl-6 leading-7">
                <li>Statistical inference uses sample data to learn about populations.</li>
                <li>A parameter describes a population; a statistic describes a sample.</li>
                <li>Descriptive statistics summarize observed data, while inferential statistics generalize beyond it.</li>
                <li>Sampling variability explains why statistics differ across samples.</li>
                <li>Estimation and hypothesis testing are the two central objectives of classical statistical inference.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 02: SAMPLING AND SAMPLING DISTRIBUTIONS */}

        <section
          id="sampling-distributions"
          className="mt-28 scroll-mt-10 border-t border-[#DAD8CF] pt-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
            Section 02 · Sampling Theory
          </p>

          <h2 className="mt-4 font-serif text-4xl">
            Sampling and Sampling Distributions
          </h2>

          <div className="mt-10 max-w-4xl space-y-12 text-[#526176]">

            {/* 2.1 Sampling */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.1 Sampling and Sampling Methods
              </h3>

              <p className="mt-4 leading-8">
                Sampling is the process of selecting a subset of
                individuals or observations from a population for
                statistical investigation. Since studying an entire
                population is often expensive, time-consuming or
                impractical, researchers use samples to obtain
                information about the population.
              </p>

              <p className="mt-4 leading-8">
                Sampling methods are broadly classified into two
                categories: probability sampling and non-probability
                sampling.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                    Probability Sampling
                  </p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">
                    Known selection probabilities
                  </h4>
                  <p className="mt-3 text-sm leading-7">
                    Every population unit has a known, non-zero
                    probability of selection under the sampling design.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
                    <li>Simple random sampling</li>
                    <li>Systematic sampling</li>
                    <li>Stratified sampling</li>
                    <li>Cluster sampling</li>
                    <li>Multistage sampling</li>
                  </ul>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                    Non-probability Sampling
                  </p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">
                    Unknown selection probabilities
                  </h4>
                  <p className="mt-3 text-sm leading-7">
                    Participants are selected without a probability-based
                    sampling mechanism that gives each unit a known
                    selection probability.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
                    <li>Convenience sampling</li>
                    <li>Purposive sampling</li>
                    <li>Quota sampling</li>
                    <li>Snowball sampling</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-8">
                Probability sampling provides a formal basis for
                design-based inference about a population. However,
                probability sampling alone does not guarantee
                representativeness: nonresponse, coverage problems
                and measurement errors can still introduce bias.
              </p>
            </div>

            {/* 2.2 Random Sampling */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.2 Random Sampling
              </h3>

              <p className="mt-4 leading-8">
                In simple random sampling, each possible sample of
                a specified size has an equal probability of being
                selected from the population.
              </p>

              <p className="mt-4 leading-8">
                Consider a population containing N individuals.
                A simple random sample of size n is selected
                without replacement. The total number of possible
                samples is:
              </p>

              <MathEquation
                equation={String.raw`\binom{N}{n} = \frac{N!}{n!(N-n)!}`}
              />

              <p className="leading-8">
                Each possible sample has the same selection
                probability under simple random sampling without
                replacement.
              </p>

              <MathEquation
                equation={String.raw`P(\text{selecting a particular sample}) = \frac{1}{\binom{N}{n}}`}
              />

              <p className="leading-8">
                Random sampling is important because it provides
                a probability-based mechanism for selecting
                observations and studying sampling uncertainty.
              </p>
            </div>

            {/* 2.3 Sampling Distribution */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.3 Sampling Distribution
              </h3>

              <p className="mt-4 leading-8">
                A sampling distribution is the probability
                distribution of a statistic obtained from all
                possible samples of a fixed size drawn from
                a population using a specified sampling procedure.
              </p>

              <p className="mt-4 leading-8">
                For example, imagine repeatedly selecting samples
                of 100 children from the same population and
                calculating the mean haemoglobin level in each
                sample. Every sample may produce a different
                mean. The distribution of all these sample means
                is called the sampling distribution of the sample mean.
              </p>

              <div className="my-7 border border-[#DAD8CF] bg-[#F1F0EA] p-6">
                <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                  Key distinction
                </p>
                <p className="mt-4 leading-7">
                  A population distribution describes individual
                  observations. A sampling distribution describes
                  the values of a statistic across repeated samples.
                </p>
              </div>

              <p className="leading-8">
                Sampling distributions are fundamental to statistical
                inference because they allow us to understand the
                variability of estimators and construct confidence
                intervals and hypothesis tests.
              </p>
            </div>

            {/* 2.4 Sampling Distribution of Mean */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.4 Sampling Distribution of the Sample Mean
              </h3>

              <p className="mt-4 leading-8">
                Suppose X₁, X₂, ..., Xₙ are independent and identically
                distributed random variables with population mean μ
                and population variance σ². The sample mean is:
              </p>

              <MathEquation
                equation={String.raw`\bar{X} = \frac{1}{n}\sum_{i=1}^{n}X_i`}
              />

              <p className="mt-5 leading-8">
                The expected value of the sample mean is equal
                to the population mean:
              </p>

              <MathEquation
                equation={String.raw`E(\bar{X}) = \mu`}
              />

              <p className="mt-5 leading-8">
                Its variance is:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\bar{X}) = \frac{\sigma^2}{n}`}
              />

              <p className="mt-5 leading-8">
                Therefore, the standard deviation of the sampling
                distribution of the sample mean is:
              </p>

              <MathEquation
                equation={String.raw`\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}}`}
              />

              <p className="leading-8">
                This quantity is known as the standard error
                of the sample mean. Notice that increasing the
                sample size reduces the variability of the
                sample mean.
              </p>

              <p className="mt-5 leading-8">
                If the population itself follows a normal
                distribution, then the sample mean has an exact
                normal distribution for any positive sample size:
              </p>

              <MathEquation
                equation={String.raw`\bar{X} \sim N\left(\mu,\frac{\sigma^2}{n}\right)`}
              />
            </div>

            {/* 2.5 Standard Error */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.5 Standard Error
              </h3>

              <p className="mt-4 leading-8">
                Standard error (SE) measures the standard deviation
                of the sampling distribution of a statistic. It
                quantifies how much the statistic is expected to
                vary across repeated samples under the assumed
                sampling procedure and model.
              </p>

              <p className="mt-5 leading-8">
                For the sample mean, when the population standard
                deviation is known:
              </p>

              <MathEquation
                equation={String.raw`SE(\bar{X}) = \frac{\sigma}{\sqrt{n}}`}
              />

              <p className="mt-5 leading-8">
                When the population standard deviation is unknown,
                it is commonly estimated using the sample standard
                deviation s:
              </p>

              <MathEquation
                equation={String.raw`\widehat{SE}(\bar{X}) = \frac{s}{\sqrt{n}}`}
              />

              <div className="mt-6 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
                <p className="font-semibold text-[#172B43]">
                  Standard deviation vs. standard error
                </p>
                <p className="mt-3 text-sm leading-7">
                  Standard deviation describes variability among
                  individual observations. Standard error describes
                  variability in a statistic across repeated samples.
                  They measure different sources of variation.
                </p>
              </div>
            </div>

            {/* 2.6 Sampling Distribution of Proportion */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                2.6 Sampling Distribution of the Sample Proportion
              </h3>

              <p className="mt-4 leading-8">
                A sample proportion is used when the outcome
                of interest is binary, such as whether a child
                is anaemic or not. Let Xᵢ equal 1 if an individual
                has the characteristic and 0 otherwise.
              </p>

              <p className="mt-5 leading-8">
                The sample proportion is defined as:
              </p>

              <MathEquation
                equation={String.raw`\hat{p} = \frac{X}{n}`}
              />

              <p className="mt-5 leading-8">
                Under independent Bernoulli sampling with
                population proportion p, its expected value is:
              </p>

              <MathEquation
                equation={String.raw`E(\hat{p}) = p`}
              />

              <p className="mt-5 leading-8">
                Its variance and standard error are:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\hat{p}) = \frac{p(1-p)}{n}`}
              />

              <MathEquation
                equation={String.raw`SE(\hat{p}) = \sqrt{\frac{p(1-p)}{n}}`}
              />

              <p className="mt-5 leading-8">
                Since p is generally unknown, it is often
                estimated using the sample proportion:
              </p>

              <MathEquation
                equation={String.raw`\widehat{SE}(\hat{p}) = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}`}
              />

              <p className="leading-8">
                Under suitable conditions, the sampling
                distribution of the sample proportion can
                be approximated by a normal distribution.
                A common rule of thumb is that both np and
                n(1-p) should be sufficiently large.
              </p>
            </div>

            {/* Section Summary */}

            <div className="border-t border-[#DAD8CF] pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Section Summary
              </p>

              <ul className="mt-5 list-disc space-y-3 pl-6 leading-7">
                <li>Sampling selects a subset of observations from a population.</li>
                <li>Probability and non-probability sampling use different selection mechanisms.</li>
                <li>A sampling distribution describes the probability distribution of a statistic.</li>
                <li>The sample mean is an unbiased estimator of the population mean under the stated assumptions.</li>
                <li>The standard error measures the variability of a statistic across repeated samples.</li>
                <li>The sample proportion is particularly useful for binary health outcomes.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 03: POINT ESTIMATION */}

        <section
          id="point-estimation"
          className="mt-28 scroll-mt-10 border-t border-[#DAD8CF] pt-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
            Section 03 · Estimation Theory
          </p>

          <h2 className="mt-4 font-serif text-4xl">
            Point Estimation
          </h2>

          <div className="mt-10 max-w-4xl space-y-12 text-[#526176]">

            {/* 3.1 Introduction */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.1 What is Point Estimation?
              </h3>

              <p className="mt-4 leading-8">
                Point estimation is the process of using sample
                observations to calculate a single numerical value
                as an estimate of an unknown population parameter.
                The objective is to use available sample information
                to obtain a reasonable approximation of a population
                characteristic.
              </p>

              <p className="mt-4 leading-8">
                For example, suppose a researcher wants to estimate
                the average haemoglobin level among children in
                Bangladesh. Measuring every child may be impractical.
                Instead, the researcher collects a sample and
                calculates its mean haemoglobin level. This sample
                mean serves as a point estimate of the population mean.
              </p>

              <MathEquation
                equation={String.raw`\hat{\theta} = T(X_1,X_2,\ldots,X_n)`}
              />

              <p className="leading-8">
                Here, θ represents an unknown population parameter,
                while θ̂ represents its estimator, which is a
                function of the observed sample.
              </p>
            </div>

            {/* 3.2 Estimator vs Estimate */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.2 Estimator versus Estimate
              </h3>

              <p className="mt-4 leading-8">
                An estimator and an estimate are related but
                conceptually different. An estimator is a random
                variable because it depends on the random sample
                selected from the population. An estimate is the
                particular numerical value obtained after observing
                the sample.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                    Estimator
                  </p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">
                    A random quantity
                  </h4>
                  <MathEquation
                    equation={String.raw`\bar{X} = \frac{1}{n}\sum_{i=1}^{n}X_i`}
                  />
                  <p className="text-sm leading-7">
                    A mathematical rule that uses sample observations
                    to estimate the population mean.
                  </p>
                </div>

                <div className="border border-[#DAD8CF] p-6">
                  <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                    Estimate
                  </p>
                  <h4 className="mt-3 font-serif text-xl text-[#172B43]">
                    An observed value
                  </h4>
                  <MathEquation
                    equation={String.raw`\bar{x} = 12.5`}
                  />
                  <p className="text-sm leading-7">
                    A particular numerical result obtained from
                    an observed sample.
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-8">
                Before sampling, the estimator has a sampling
                distribution. After observing the sample, we
                obtain a specific estimate.
              </p>
            </div>

            {/* 3.3 Estimating the Mean */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.3 Point Estimation of the Population Mean
              </h3>

              <p className="mt-4 leading-8">
                The sample mean is commonly used to estimate
                the unknown population mean μ. Given a random
                sample of size n, the estimator is:
              </p>

              <MathEquation
                equation={String.raw`\hat{\mu} = \bar{X} = \frac{1}{n}\sum_{i=1}^{n}X_i`}
              />

              <p className="mt-5 leading-8">
                Suppose a sample of five children has the following
                haemoglobin measurements, expressed in an appropriate
                measurement unit:
              </p>

              <MathEquation
                equation={String.raw`10.2,\quad 11.0,\quad 10.5,\quad 12.1,\quad 11.2`}
              />

              <p className="mt-5 leading-8">
                The sample mean is:
              </p>

              <MathEquation
                equation={String.raw`\bar{x} = \frac{10.2+11.0+10.5+12.1+11.2}{5} = 11.0`}
              />

              <p className="leading-8">
                Thus, 11.0 is the point estimate of the population
                mean based on this sample. It is an estimate,
                not necessarily the exact population mean.
              </p>
            </div>

            {/* 3.4 Estimating Variance */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.4 Point Estimation of Population Variance
              </h3>

              <p className="mt-4 leading-8">
                Population variance measures the dispersion of
                observations around the population mean. When
                the population mean is unknown, the sample
                variance is commonly used to estimate it.
              </p>

              <MathEquation
                equation={String.raw`S^2 = \frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar{X})^2`}
              />

              <p className="mt-5 leading-8">
                The denominator n − 1, rather than n, is used
                in the conventional sample variance because
                it corrects for the loss of one degree of
                freedom after estimating the population mean.
                Under independent and identically distributed
                sampling with finite variance, this estimator
                is unbiased for the population variance.
              </p>

              <MathEquation
                equation={String.raw`E(S^2) = \sigma^2`}
              />

              <p className="leading-8">
                The sample standard deviation is the square
                root of the sample variance:
              </p>

              <MathEquation
                equation={String.raw`S = \sqrt{S^2}`}
              />
            </div>

            {/* 3.5 Estimating Proportion */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.5 Point Estimation of a Population Proportion
              </h3>

              <p className="mt-4 leading-8">
                When the characteristic of interest is binary,
                such as the presence or absence of anaemia,
                the population proportion can be estimated
                using the sample proportion.
              </p>

              <MathEquation
                equation={String.raw`\hat{p} = \frac{X}{n}`}
              />

              <p className="mt-5 leading-8">
                Here, X is the number of sampled individuals
                possessing the characteristic, and n is the
                total sample size.
              </p>

              <p className="mt-5 leading-8">
                Suppose 120 out of 300 sampled children are
                classified as having a particular health condition.
                The estimated sample proportion is:
              </p>

              <MathEquation
                equation={String.raw`\hat{p} = \frac{120}{300} = 0.40`}
              />

              <p className="leading-8">
                The estimated proportion is 0.40, or 40%.
                This is a point estimate of the corresponding
                population proportion under the sampling
                assumptions.
              </p>
            </div>

            {/* 3.6 Limitations */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                3.6 Limitations of Point Estimation
              </h3>

              <p className="mt-4 leading-8">
                A point estimate provides a single numerical
                summary, but it does not directly communicate
                how uncertain that estimate is. Two different
                samples may produce different estimates of the
                same population parameter.
              </p>

              <p className="mt-4 leading-8">
                For example, two surveys may estimate childhood
                anaemia prevalence as 38% and 41%. Without
                information about sample sizes, sampling designs
                and standard errors, it is difficult to evaluate
                how precise these estimates are.
              </p>

              <p className="mt-4 leading-8">
                This limitation motivates interval estimation,
                particularly confidence intervals, which provide
                a range of plausible parameter values together
                with a specified confidence level.
              </p>

              <div className="mt-6 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
                <p className="font-semibold text-[#172B43]">
                  Key idea
                </p>
                <p className="mt-3 text-sm leading-7">
                  Point estimation answers: What is our single
                  best estimate? Interval estimation asks:
                  How uncertain is that estimate?
                </p>
              </div>
            </div>

            {/* Section Summary */}

            <div className="border-t border-[#DAD8CF] pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Section Summary
              </p>

              <ul className="mt-5 list-disc space-y-3 pl-6 leading-7">
                <li>Point estimation uses sample information to estimate an unknown population parameter.</li>
                <li>An estimator is a random variable; an estimate is its observed numerical value.</li>
                <li>The sample mean estimates the population mean.</li>
                <li>The sample variance with denominator n − 1 is unbiased for the population variance under the stated assumptions.</li>
                <li>The sample proportion estimates a population proportion.</li>
                <li>A point estimate alone does not describe the uncertainty surrounding an estimate.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 04: PROPERTIES OF ESTIMATORS */}

        <section
          id="estimator-properties"
          className="mt-28 scroll-mt-10 border-t border-[#DAD8CF] pt-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
            Section 04 · Estimation Theory
          </p>

          <h2 className="mt-4 font-serif text-4xl">
            Properties of Estimators
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#647184]">
            Constructing an estimator is only the first step in
            statistical estimation. We must also understand how
            well that estimator performs across repeated samples.
            Several mathematical properties help us evaluate
            its accuracy, precision and reliability.
          </p>

          <div className="mt-10 max-w-4xl space-y-14 text-[#526176]">

            {/* 4.1 Unbiasedness */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.1 Unbiasedness
              </h3>

              <p className="mt-4 leading-8">
                An estimator is said to be unbiased if its
                expected value is equal to the true population
                parameter being estimated. In other words,
                across repeated samples, the estimator does
                not systematically overestimate or underestimate
                the parameter.
              </p>

              <MathEquation
                equation={String.raw`E(\hat{\theta}) = \theta`}
              />

              <p className="leading-8">
                Here, θ represents the unknown population
                parameter and θ̂ represents its estimator.
                The expectation is taken over the sampling
                distribution of the estimator.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Example: The sample mean
              </p>

              <p className="mt-3 leading-8">
                Under independent and identically distributed
                sampling with a finite population mean μ,
                the sample mean is an unbiased estimator of μ.
              </p>

              <MathEquation
                equation={String.raw`E(\bar{X}) = E\left(\frac{1}{n}\sum_{i=1}^{n}X_i\right)`}
              />

              <MathEquation
                equation={String.raw`= \frac{1}{n}\sum_{i=1}^{n}E(X_i) = \mu`}
              />

              <div className="mt-6 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
                <p className="font-semibold text-[#172B43]">
                  Interpretation
                </p>
                <p className="mt-3 text-sm leading-7">
                  If we repeatedly select samples and calculate
                  their means, the average of those sample means
                  will equal the population mean under these
                  assumptions.
                </p>
              </div>
            </div>

            {/* 4.2 Bias */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.2 Bias of an Estimator
              </h3>

              <p className="mt-4 leading-8">
                Bias measures the systematic difference between
                the expected value of an estimator and the true
                population parameter. An estimator with zero bias
                is unbiased, whereas an estimator with nonzero
                bias is biased.
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Bias}(\hat{\theta}) = E(\hat{\theta})-\theta`}
              />

              <p className="mt-5 leading-8">
                A positive bias indicates that the estimator
                tends to overestimate the parameter on average.
                A negative bias indicates systematic
                underestimation.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Example: Sample variance
              </p>

              <p className="mt-3 leading-8">
                Consider the estimator of population variance
                that uses n rather than n − 1 in its denominator:
              </p>

              <MathEquation
                equation={String.raw`\hat{\sigma}^{2}_{n} = \frac{1}{n}\sum_{i=1}^{n}(X_i-\bar{X})^2`}
              />

              <p className="mt-5 leading-8">
                Under independent and identically distributed
                sampling with finite variance, its expectation is:
              </p>

              <MathEquation
                equation={String.raw`E(\hat{\sigma}^{2}_{n}) = \frac{n-1}{n}\sigma^2`}
              />

              <p className="mt-5 leading-8">
                Therefore, its bias is:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Bias}(\hat{\sigma}^{2}_{n}) = -\frac{\sigma^2}{n}`}
              />

              <p className="leading-8">
                This estimator is negatively biased. The
                conventional sample variance, which uses
                n − 1 in the denominator, corrects this
                particular bias.
              </p>
            </div>

            {/* 4.3 Variance */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.3 Variance of an Estimator
              </h3>

              <p className="mt-4 leading-8">
                Variance measures the dispersion of an estimator
                around its own expected value across repeated
                samples. It describes the precision of an
                estimator: lower variance generally means
                less sampling variability.
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\hat{\theta}) = E\left[(\hat{\theta}-E(\hat{\theta}))^2\right]`}
              />

              <p className="mt-5 leading-8">
                Consider two estimators of the same population
                parameter. If both have the same expected value,
                the estimator with smaller variance produces
                more concentrated estimates across repeated samples.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Variance of the sample mean
              </p>

              <p className="mt-3 leading-8">
                If X₁, X₂, ..., Xₙ are independent and identically
                distributed with variance σ², then:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\bar{X}) = \frac{\sigma^2}{n}`}
              />

              <p className="mt-5 leading-8">
                Increasing the sample size reduces the variance
                of the sample mean. This explains why larger
                samples generally provide more precise estimates
                under the same sampling assumptions.
              </p>

              <div className="mt-6 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
                <p className="font-semibold text-[#172B43]">
                  Important distinction
                </p>
                <p className="mt-3 text-sm leading-7">
                  Bias concerns systematic error, whereas
                  variance concerns sampling variability.
                  An estimator can have low variance but still
                  be systematically biased.
                </p>
              </div>
            </div>

            {/* 4.4 MSE */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.4 Mean Squared Error (MSE)
              </h3>

              <p className="mt-4 leading-8">
                Mean Squared Error measures the expected squared
                difference between an estimator and the true
                population parameter. Unlike variance alone,
                MSE accounts for both systematic bias and
                sampling variability.
              </p>

              <MathEquation
                equation={String.raw`\operatorname{MSE}(\hat{\theta}) = E[(\hat{\theta}-\theta)^2]`}
              />

              <p className="mt-5 leading-8">
                An important result in estimation theory is
                the bias-variance decomposition:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{MSE}(\hat{\theta}) = \operatorname{Var}(\hat{\theta}) + \operatorname{Bias}(\hat{\theta})^2`}
              />

              <p className="mt-5 leading-8">
                This identity shows that an estimator can
                have a smaller MSE even when it is biased,
                provided that the reduction in variance
                is sufficiently large.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Understanding the bias-variance trade-off
              </p>

              <p className="mt-3 leading-8">
                Suppose two estimators are used to estimate
                the same population parameter. The first is
                unbiased but has high variance. The second
                has a small bias but substantially lower variance.
                The second estimator may have a smaller overall
                MSE.
              </p>

              <div className="my-7 border border-[#DAD8CF] bg-[#F1F0EA] p-6">
                <p className="text-xs uppercase tracking-widest text-[#A58B56]">
                  Numerical illustration
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <p className="font-medium text-[#172B43]">
                      Estimator A
                    </p>
                    <MathEquation
                      equation={String.raw`\operatorname{Var}(\hat{\theta}_A)=4,\quad \operatorname{Bias}(\hat{\theta}_A)=0`}
                    />
                    <MathEquation
                      equation={String.raw`\operatorname{MSE}(\hat{\theta}_A)=4`}
                    />
                  </div>

                  <div>
                    <p className="font-medium text-[#172B43]">
                      Estimator B
                    </p>
                    <MathEquation
                      equation={String.raw`\operatorname{Var}(\hat{\theta}_B)=2,\quad \operatorname{Bias}(\hat{\theta}_B)=1`}
                    />
                    <MathEquation
                      equation={String.raw`\operatorname{MSE}(\hat{\theta}_B)=2+1^2=3`}
                    />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7">
                  Estimator B is biased, but it has a smaller
                  MSE than estimator A. Thus, unbiasedness
                  alone does not determine which estimator
                  performs better.
                </p>
              </div>
            </div>

            {/* 4.5 Consistency */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.5 Consistency
              </h3>

              <p className="mt-4 leading-8">
                An estimator is consistent if it converges
                in probability to the true population parameter
                as the sample size increases. Informally,
                with increasingly large samples, the estimator
                becomes increasingly likely to be close
                to the true parameter.
              </p>

              <MathEquation
                equation={String.raw`\hat{\theta}_n \xrightarrow{P} \theta`}
              />

              <p className="mt-5 leading-8">
                More formally, consistency requires that,
                for every positive ε:
              </p>

              <MathEquation
                equation={String.raw`\lim_{n\to\infty}P(|\hat{\theta}_n-\theta|>\varepsilon)=0`}
              />

              <p className="mt-5 leading-8">
                This means that the probability of the estimator
                differing from the true parameter by more
                than any fixed positive amount approaches zero.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Example: Consistency of the sample mean
              </p>

              <p className="mt-3 leading-8">
                Under independent and identically distributed
                sampling with finite mean and variance,
                the sample mean converges in probability
                to the population mean by the law of large numbers.
              </p>

              <MathEquation
                equation={String.raw`\bar{X}_n \xrightarrow{P} \mu`}
              />

              <p className="mt-5 leading-8">
                A useful sufficient condition for consistency
                is that the bias approaches zero and the
                variance approaches zero as the sample size
                increases. This follows from the relationship
                between MSE and probability convergence
                under these conditions.
              </p>

              <MathEquation
                equation={String.raw`\lim_{n\to\infty}\operatorname{MSE}(\hat{\theta}_n)=0`}
              />
            </div>

            {/* 4.6 Efficiency */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.6 Efficiency
              </h3>

              <p className="mt-4 leading-8">
                Efficiency describes the relative precision
                of estimators. When comparing two unbiased
                estimators of the same parameter, the estimator
                with smaller variance is generally considered
                more efficient.
              </p>

              <p className="mt-5 leading-8">
                Suppose θ̂₁ and θ̂₂ are unbiased estimators
                of θ. If:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\hat{\theta}_1)<\operatorname{Var}(\hat{\theta}_2)`}
              />

              <p className="leading-8">
                then θ̂₁ is more efficient than θ̂₂
                under this variance comparison.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Relative efficiency
              </p>

              <p className="mt-3 leading-8">
                One common definition of the relative efficiency
                of two unbiased estimators is:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{RE}(\hat{\theta}_1,\hat{\theta}_2)=\frac{\operatorname{Var}(\hat{\theta}_2)}{\operatorname{Var}(\hat{\theta}_1)}`}
              />

              <p className="mt-5 leading-8">
                Under this convention, a relative efficiency
                greater than one indicates that the first
                estimator has lower variance than the second.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Cramér-Rao Lower Bound
              </p>

              <p className="mt-3 leading-8">
                Under suitable regularity conditions, the
                Cramér-Rao inequality provides a lower bound
                on the variance of an unbiased estimator.
                For a scalar parameter:
              </p>

              <MathEquation
                equation={String.raw`\operatorname{Var}(\hat{\theta})\geq \frac{1}{I(\theta)}`}
              />

              <p className="mt-5 leading-8">
                Here, I(θ) denotes the Fisher information
                in the sample. An unbiased estimator that
                achieves this lower bound is called efficient
                in the Cramér-Rao sense.
              </p>

              <p className="mt-5 leading-8">
                Efficiency is important because it helps
                determine whether an estimator uses the
                available sample information effectively.
              </p>
            </div>

            {/* 4.7 Sufficiency */}

            <div>
              <h3 className="font-serif text-2xl text-[#172B43]">
                4.7 Sufficiency
              </h3>

              <p className="mt-4 leading-8">
                A sufficient statistic is a statistic that
                contains all the information in the sample
                about an unknown parameter, within a specified
                statistical model.
              </p>

              <p className="mt-4 leading-8">
                Once a sufficient statistic has been observed,
                the remaining sample information provides
                no additional information about the parameter
                in the sense formalized by the statistical model.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Factorization theorem
              </p>

              <p className="mt-3 leading-8">
                For a sample with joint probability density
                or mass function f(x; θ), a statistic T(X)
                is sufficient for θ if the joint distribution
                can be factorized as:
              </p>

              <MathEquation
                equation={String.raw`f(\mathbf{x};\theta)=g(T(\mathbf{x}),\theta)h(\mathbf{x})`}
              />

              <p className="mt-5 leading-8">
                Here, g depends on the observations through
                the statistic T(X) and on the parameter θ.
                The function h depends on the observed data
                but does not depend on θ.
              </p>

              <p className="mt-5 font-medium text-[#172B43]">
                Example: Sufficient statistic for a Bernoulli parameter
              </p>

              <p className="mt-3 leading-8">
                Suppose X₁, X₂, ..., Xₙ are independent
                Bernoulli random variables with success
                probability p. Their joint probability mass
                function is:
              </p>

              <MathEquation
                equation={String.raw`f(\mathbf{x};p)=\prod_{i=1}^{n}p^{x_i}(1-p)^{1-x_i}`}
              />

              <p className="mt-5 leading-8">
                Rearranging gives:
              </p>

              <MathEquation
                equation={String.raw`f(\mathbf{x};p)=p^{\sum x_i}(1-p)^{n-\sum x_i}`}
              />

              <p className="mt-5 leading-8">
                The likelihood depends on the observations
                through their sum. Therefore, by the
                factorization theorem:
              </p>

              <MathEquation
                equation={String.raw`T(X)=\sum_{i=1}^{n}X_i`}
              />

              <p className="mt-5 leading-8">
                is sufficient for the Bernoulli success
                probability p. Equivalently, the number
                of observed successes contains all the
                sample information about p under this model.
              </p>
            </div>

            {/* Summary */}

            <div className="border-t border-[#DAD8CF] pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
                Section Summary
              </p>

              <ul className="mt-5 list-disc space-y-3 pl-6 leading-7">
                <li>Unbiasedness means an estimator has an expected value equal to the true parameter.</li>
                <li>Bias measures systematic overestimation or underestimation.</li>
                <li>Variance measures the sampling variability of an estimator.</li>
                <li>MSE combines variance and squared bias.</li>
                <li>Consistency means an estimator converges in probability to the true parameter as sample size increases.</li>
                <li>Efficiency compares the precision of estimators, particularly among unbiased estimators.</li>
                <li>Sufficiency describes whether a statistic retains all sample information about a parameter under a specified model.</li>
              </ul>
            </div>

          </div>
        </section>

      {/* SECTION 05: METHODS OF ESTIMATION */}
      <section id="estimation-methods" className="scroll-mt-24 mt-24">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A58B56]">
            Chapter 05
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#172B43]">
            Methods of Estimation
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#647184]">
            Statistical estimation provides several ways to infer unknown
            population parameters from observed data. This chapter introduces
            the Method of Moments, Maximum Likelihood Estimation, and Bayesian
            Estimation.
          </p>
        </div>

        {/* 5.1 Introduction */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.1 Introduction to Estimation Methods
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            An estimator is a rule or mathematical procedure used to estimate
            an unknown population parameter. Different estimation methods
            use different principles to construct these rules.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, suppose we observe a random sample from a population
            whose distribution depends on an unknown parameter θ. Our goal is
            to use the observed data to construct an estimate of θ.
          </p>
          <MathEquation equation={String.raw`X_1,X_2,\ldots,X_n \sim f(x;\theta)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Three important approaches are:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>Method of Moments (MoM)</li>
            <li>Maximum Likelihood Estimation (MLE)</li>
            <li>Bayesian Estimation</li>
          </ul>
        </div>

        {/* 5.2 Method of Moments */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.2 Method of Moments (MoM)
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The Method of Moments estimates unknown parameters by equating
            sample moments with their corresponding theoretical population
            moments.
          </p>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Population moments
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The r-th raw population moment is the expected value of the
            r-th power of a random variable:
          </p>
          <MathEquation equation={String.raw`\mu'_r=E(X^r)`} />

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Sample moments
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The corresponding r-th sample raw moment is calculated from
            the observed observations:
          </p>
          <MathEquation equation={String.raw`m'_r=\frac{1}{n}\sum_{i=1}^{n}X_i^r`} />

          <p className="mt-4 leading-8 text-[#46566A]">
            The Method of Moments equates these two quantities. For a
            distribution with one unknown parameter, we typically use
            the first moment. For distributions with multiple unknown
            parameters, we use as many moment equations as there are
            unknown parameters.
          </p>

          <MathEquation equation={String.raw`\mu'_r=m'_r`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Example: Estimating the parameter of a Poisson distribution
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose the observed data follow a Poisson distribution with
            an unknown parameter λ.
          </p>
          <MathEquation equation={String.raw`X_i\sim \operatorname{Poisson}(\lambda)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The theoretical first raw moment of a Poisson random variable
            is its expected value:
          </p>
          <MathEquation equation={String.raw`E(X)=\lambda`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The first sample moment is the sample mean:
          </p>
          <MathEquation equation={String.raw`m'_1=\bar X=\frac{1}{n}\sum_{i=1}^{n}X_i`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Equating the population and sample moments gives:
          </p>
          <MathEquation equation={String.raw`\lambda=\bar X`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Therefore, the Method of Moments estimator of λ is:
          </p>
          <MathEquation equation={String.raw`\hat{\lambda}_{MoM}=\bar X`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, if the observed sample mean is 4.2, the estimated
            Poisson parameter is 4.2.
          </p>
        </div>

        {/* 5.3 Maximum Likelihood Estimation */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.3 Maximum Likelihood Estimation (MLE)
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Maximum Likelihood Estimation is one of the most widely used
            methods in statistics. It estimates unknown parameters by
            selecting the parameter value that maximizes the likelihood
            of observing the collected data.
          </p>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            The likelihood function
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose we have an independent and identically distributed
            sample from a probability model with parameter θ. The joint
            probability density or mass function of the observed data
            is:
          </p>
          <MathEquation equation={String.raw`L(\theta;\mathbf{x})=\prod_{i=1}^{n}f(x_i;\theta)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            This expression is called the likelihood function. It treats
            the observed data as fixed and considers the likelihood as
            a function of the unknown parameter.
          </p>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            The maximum likelihood estimator
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The maximum likelihood estimator is the parameter value
            that maximizes the likelihood function:
          </p>
          <MathEquation equation={String.raw`\hat{\theta}_{MLE}=\underset{\theta}{\operatorname{arg\,max}}\ L(\theta;\mathbf{x})`} />

          <h4 className="mt-6 font-semibold text-[#172B43]">
            The log-likelihood function
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Because likelihood functions often involve products of many
            probabilities or densities, it is easier to maximize their
            logarithm. Since the logarithm is a strictly increasing
            function, maximizing the likelihood and maximizing the
            log-likelihood give the same estimator.
          </p>
          <MathEquation equation={String.raw`\ell(\theta)=\log L(\theta;\mathbf{x})`} />
          <MathEquation equation={String.raw`\ell(\theta)=\sum_{i=1}^{n}\log f(x_i;\theta)`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Finding the MLE using differentiation
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            For a single parameter, an interior maximum can often be
            found by differentiating the log-likelihood and setting
            the derivative equal to zero. The resulting equation is
            called the likelihood equation.
          </p>
          <MathEquation equation={String.raw`\frac{\partial \ell(\theta)}{\partial\theta}=0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            A candidate solution must still be checked to ensure that
            it corresponds to a maximum. Boundary values and cases
            without a closed-form solution may require other methods.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Example: MLE for a Poisson distribution
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose the observations are independently drawn from a
            Poisson distribution:
          </p>
          <MathEquation equation={String.raw`X_i\sim\operatorname{Poisson}(\lambda)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The probability mass function is:
          </p>
          <MathEquation equation={String.raw`f(x_i;\lambda)=\frac{e^{-\lambda}\lambda^{x_i}}{x_i!}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The likelihood function for the entire sample is:
          </p>
          <MathEquation equation={String.raw`L(\lambda)=\prod_{i=1}^{n}\frac{e^{-\lambda}\lambda^{x_i}}{x_i!}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Taking the logarithm:
          </p>
          <MathEquation equation={String.raw`\ell(\lambda)=-n\lambda+\left(\sum_{i=1}^{n}x_i\right)\log\lambda-\sum_{i=1}^{n}\log(x_i!)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Differentiating with respect to λ:
          </p>
          <MathEquation equation={String.raw`\frac{d\ell(\lambda)}{d\lambda}=-n+\frac{\sum_{i=1}^{n}x_i}{\lambda}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Setting the derivative equal to zero:
          </p>
          <MathEquation equation={String.raw`-n+\frac{\sum_{i=1}^{n}x_i}{\lambda}=0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Solving for λ gives:
          </p>
          <MathEquation equation={String.raw`\hat{\lambda}_{MLE}=\frac{1}{n}\sum_{i=1}^{n}X_i=\bar X`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Thus, the MLE and Method of Moments estimator are identical
            for the Poisson parameter.
          </p>
        </div>

        {/* 5.4 Bayesian Estimation */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.4 Bayesian Estimation
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Bayesian estimation approaches unknown parameters differently.
            Instead of treating a parameter as a fixed but unknown quantity
            only, Bayesian statistics represents uncertainty about the
            parameter using a probability distribution.
          </p>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Prior distribution
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Before observing the data, we specify a prior distribution
            representing our uncertainty or prior knowledge about the
            parameter.
          </p>
          <MathEquation equation={String.raw`\theta\sim\pi(\theta)`} />

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Likelihood
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The likelihood describes how probable the observed data are
            under different values of the unknown parameter.
          </p>
          <MathEquation equation={String.raw`L(\theta;\mathbf{x})=f(\mathbf{x}\mid\theta)`} />

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Posterior distribution
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Bayes' theorem combines the prior distribution and likelihood
            to produce the posterior distribution. The posterior represents
            updated uncertainty about the parameter after observing data.
          </p>
          <MathEquation equation={String.raw`\pi(\theta\mid\mathbf{x})=\frac{f(\mathbf{x}\mid\theta)\pi(\theta)}{f(\mathbf{x})}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The denominator is the marginal likelihood, which ensures
            that the posterior distribution integrates or sums to one.
          </p>
          <MathEquation equation={String.raw`f(\mathbf{x})=\int f(\mathbf{x}\mid\theta)\pi(\theta)\,d\theta`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Bayesian point estimates
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A posterior distribution can be summarized using different
            point estimates, depending on the chosen loss function.
          </p>

          <p className="mt-5 font-semibold text-[#172B43]">
            Posterior mean
          </p>
          <p className="mt-2 leading-8 text-[#46566A]">
            Under squared-error loss, the posterior mean minimizes the
            posterior expected loss.
          </p>
          <MathEquation equation={String.raw`\hat{\theta}_{Bayes}=E(\theta\mid\mathbf{x})`} />

          <p className="mt-5 font-semibold text-[#172B43]">
            Maximum A Posteriori (MAP) estimate
          </p>
          <p className="mt-2 leading-8 text-[#46566A]">
            The MAP estimate is the value of the parameter at which
            the posterior density is maximized.
          </p>
          <MathEquation equation={String.raw`\hat{\theta}_{MAP}=\underset{\theta}{\operatorname{arg\,max}}\ \pi(\theta\mid\mathbf{x})`} />

          <p className="mt-5 font-semibold text-[#172B43]">
            Posterior median
          </p>
          <p className="mt-2 leading-8 text-[#46566A]">
            The posterior median is the value that divides the posterior
            probability into two equal halves.
          </p>
          <MathEquation equation={String.raw`P(\theta\leq\hat{\theta}_{Med}\mid\mathbf{x})=0.5`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Example: Estimating a probability using a Beta prior
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose we observe binary outcomes, where each observation
            represents whether an event occurred. We model the observations
            using a Bernoulli distribution with unknown probability p.
          </p>
          <MathEquation equation={String.raw`X_i\sim\operatorname{Bernoulli}(p)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            We choose a Beta prior distribution:
          </p>
          <MathEquation equation={String.raw`p\sim\operatorname{Beta}(\alpha,\beta)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            If we observe s successes and n − s failures, the posterior
            distribution is also a Beta distribution:
          </p>
          <MathEquation equation={String.raw`p\mid\mathbf{x}\sim\operatorname{Beta}(\alpha+s,\beta+n-s)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The posterior mean is:
          </p>
          <MathEquation equation={String.raw`E(p\mid\mathbf{x})=\frac{\alpha+s}{\alpha+\beta+n}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, suppose the prior is Beta(2, 2), and we observe
            7 successes among 10 individuals. The posterior becomes
            Beta(9, 5), giving:
          </p>
          <MathEquation equation={String.raw`E(p\mid\mathbf{x})=\frac{9}{14}\approx0.643`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The observed sample proportion is 0.70, while the Bayesian
            posterior mean is approximately 0.643. The prior information
            pulls the estimate slightly toward 0.50.
          </p>
        </div>

        {/* 5.5 Comparing methods */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.5 Comparing Estimation Methods
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The three methods are based on different principles. They
            may produce identical estimates in some models, but can
            produce different results in other settings.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DAD8CF] text-[#172B43]">
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Main principle</th>
                  <th className="px-4 py-3">Key feature</th>
                </tr>
              </thead>
              <tbody className="text-[#46566A]">
                <tr className="border-b border-[#E5E3DC]">
                  <td className="px-4 py-4 font-semibold">MoM</td>
                  <td className="px-4 py-4">Matches sample and population moments</td>
                  <td className="px-4 py-4">Often straightforward to calculate</td>
                </tr>
                <tr className="border-b border-[#E5E3DC]">
                  <td className="px-4 py-4 font-semibold">MLE</td>
                  <td className="px-4 py-4">Maximizes the likelihood of observed data</td>
                  <td className="px-4 py-4">Has useful large-sample properties under suitable conditions</td>
                </tr>
                <tr className="border-b border-[#E5E3DC]">
                  <td className="px-4 py-4 font-semibold">Bayesian</td>
                  <td className="px-4 py-4">Combines prior and observed data</td>
                  <td className="px-4 py-4">Produces a posterior distribution</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Important considerations
          </h4>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>
              Method of Moments can be computationally simple, but its
              estimators are not necessarily efficient.
            </li>
            <li>
              Maximum Likelihood Estimation is widely applicable, although
              optimization can become difficult for complex models.
            </li>
            <li>
              Bayesian estimation allows prior information to be incorporated,
              but results can depend on the prior specification.
            </li>
            <li>
              No estimation method is automatically best in every situation.
              The model, data, assumptions, and research objective matter.
            </li>
          </ul>
        </div>

        {/* 5.6 Summary */}
        <div className="border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            5.6 Chapter Summary
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Estimation methods provide different mathematical frameworks
            for learning about unknown population parameters.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>Method of Moments equates sample moments with theoretical moments.</li>
            <li>Maximum Likelihood Estimation maximizes the likelihood function.</li>
            <li>The log-likelihood simplifies many optimization problems.</li>
            <li>Bayesian estimation combines prior information with observed data.</li>
            <li>The posterior mean, median, and MAP are different summaries of the posterior.</li>
            <li>The most appropriate method depends on the statistical problem and assumptions.</li>
          </ul>
        </div>
      </section>



      {/* SECTION 06: CONFIDENCE INTERVALS */}
      <section id="confidence-intervals" className="scroll-mt-24 mt-24">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A58B56]">
            Chapter 06
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#172B43]">
            Confidence Intervals
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#647184]">
            Point estimates provide a single estimate of an unknown population
            parameter. Confidence intervals extend this idea by providing a
            range of plausible values and quantifying the uncertainty
            associated with estimation.
          </p>
        </div>

        {/* 6.1 Point estimates and interval estimates */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.1 Point Estimates and Interval Estimates
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            A point estimate is a single value calculated from sample data
            to estimate an unknown population parameter. For example, the
            sample mean is commonly used to estimate the population mean.
          </p>
          <MathEquation equation={String.raw`\hat{\mu}=\bar X=\frac{1}{n}\sum_{i=1}^{n}X_i`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            However, a point estimate does not communicate how uncertain
            the estimate is. Two different samples may produce different
            estimates even when they are drawn from the same population.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            An interval estimate provides a range of values that is
            constructed using a statistical procedure designed to capture
            the unknown population parameter with a specified long-run
            frequency.
          </p>
          <MathEquation equation={String.raw`L\leq\theta\leq U`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Here, L and U represent the lower and upper confidence limits,
            respectively, and θ is the unknown population parameter.
          </p>
        </div>

        {/* 6.2 Confidence level */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.2 Confidence Level and Confidence Coefficient
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The confidence level describes the long-run proportion of
            confidence intervals that would contain the true population
            parameter if the same sampling procedure were repeated
            indefinitely under the assumed model.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            Common confidence levels include:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>90% confidence level</li>
            <li>95% confidence level</li>
            <li>99% confidence level</li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            The confidence coefficient is represented by 1 − α, where α
            is the probability of a confidence procedure failing to
            capture the true parameter in repeated sampling.
          </p>
          <MathEquation equation={String.raw`\text{Confidence level}=1-\alpha`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For a two-sided 95% confidence interval, α = 0.05, with
            0.025 probability allocated to each tail of the corresponding
            standard normal distribution.
          </p>
          <MathEquation equation={String.raw`P(-1.96\leq Z\leq 1.96)=0.95`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            A 95% confidence level does not mean that the probability
            of the fixed population parameter being inside one already
            calculated interval is 95%. In the frequentist framework,
            the parameter is fixed; the interval varies across samples.
          </p>
        </div>

        {/* 6.3 General form */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.3 General Form of a Confidence Interval
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Many confidence intervals can be expressed using a common
            structure: a point estimate plus or minus a margin of error.
          </p>
          <MathEquation equation={String.raw`\text{Confidence interval}=\text{Point estimate}\pm\text{Margin of error}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For estimators with an approximately normal sampling
            distribution, a common form is:
          </p>
          <MathEquation equation={String.raw`\hat{\theta}\pm z_{\alpha/2}\operatorname{SE}(\hat{\theta})`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Here, z is the appropriate standard normal critical value
            and SE is the standard error of the estimator. Other
            distributions, such as Student's t-distribution, may be
            needed depending on the problem.
          </p>
        </div>

        {/* 6.4 Mean, known variance */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.4 Confidence Interval for a Population Mean: Known Variance
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Suppose a random sample is drawn from a normally distributed
            population with unknown mean μ and known population variance
            σ². The sampling distribution of the sample mean is:
          </p>
          <MathEquation equation={String.raw`\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Standardizing the sample mean gives a standard normal
            random variable:
          </p>
          <MathEquation equation={String.raw`Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Rearranging the probability statement produces the
            two-sided confidence interval:
          </p>
          <MathEquation equation={String.raw`\bar X\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For a 95% confidence interval, the critical value is
            approximately 1.96.
          </p>
          <MathEquation equation={String.raw`\bar X\pm1.96\frac{\sigma}{\sqrt n}`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Worked example
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose a sample of 100 individuals has a mean systolic
            blood pressure of 120 mmHg. Assume the population standard
            deviation is known to be 15 mmHg.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>Sample mean = 120 mmHg</li>
            <li>Population standard deviation = 15 mmHg</li>
            <li>Sample size = 100</li>
            <li>95% critical value = 1.96</li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            First, calculate the standard error:
          </p>
          <MathEquation equation={String.raw`SE(\bar X)=\frac{15}{\sqrt{100}}=1.5`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Then calculate the margin of error:
          </p>
          <MathEquation equation={String.raw`ME=1.96\times1.5=2.94`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Therefore, the confidence interval is:
          </p>
          <MathEquation equation={String.raw`120\pm2.94`} />
          <MathEquation equation={String.raw`(117.06,\ 122.94)\text{ mmHg}`} />
        </div>

        {/* 6.5 Mean, unknown variance */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.5 Confidence Interval for a Population Mean: Unknown Variance
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            In practice, the population variance is usually unknown.
            We therefore estimate it using the sample variance and
            replace the standard normal distribution with Student's
            t-distribution.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            If the observations are independent and normally distributed,
            the standardized statistic follows a t-distribution with
            n − 1 degrees of freedom:
          </p>
          <MathEquation equation={String.raw`T=\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The corresponding confidence interval is:
          </p>
          <MathEquation equation={String.raw`\bar X\pm t_{\alpha/2,n-1}\frac{S}{\sqrt n}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Here, S is the sample standard deviation and
            t is the appropriate critical value from the
            Student's t-distribution.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Worked example
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose a sample of 16 patients has a mean recovery time
            of 12 days and a sample standard deviation of 4 days.
            Construct a 95% confidence interval for the population
            mean recovery time, assuming normally distributed data.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>Sample mean = 12 days</li>
            <li>Sample standard deviation = 4 days</li>
            <li>Sample size = 16</li>
            <li>Degrees of freedom = 15</li>
            <li>95% t critical value ≈ 2.131</li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            Calculate the standard error:
          </p>
          <MathEquation equation={String.raw`SE(\bar X)=\frac{4}{\sqrt{16}}=1`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Calculate the margin of error:
          </p>
          <MathEquation equation={String.raw`ME=2.131\times1=2.131`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The resulting confidence interval is:
          </p>
          <MathEquation equation={String.raw`12\pm2.131`} />
          <MathEquation equation={String.raw`(9.869,\ 14.131)\text{ days}`} />
        </div>

        {/* 6.6 Proportion */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.6 Confidence Interval for a Population Proportion
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            A population proportion represents the fraction of individuals
            in a population possessing a particular characteristic.
            It is commonly used in epidemiology to estimate disease
            prevalence, vaccination coverage, and other health indicators.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            The sample proportion is:
          </p>
          <MathEquation equation={String.raw`\hat p=\frac{x}{n}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For sufficiently large samples, a commonly used approximate
            confidence interval is the Wald interval:
          </p>
          <MathEquation equation={String.raw`\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            This approximation can perform poorly with small samples
            or proportions close to zero or one. The Wilson score
            interval or exact binomial interval may be preferable
            in those situations.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Worked example: Estimating vaccination coverage
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose 180 out of 200 children in a survey have received
            a particular vaccine. The estimated vaccination coverage is:
          </p>
          <MathEquation equation={String.raw`\hat p=\frac{180}{200}=0.90`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Calculate the standard error:
          </p>
          <MathEquation equation={String.raw`SE(\hat p)=\sqrt{\frac{0.90(0.10)}{200}}\approx0.0212`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The margin of error for a 95% confidence interval is:
          </p>
          <MathEquation equation={String.raw`ME=1.96\times0.0212\approx0.0416`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The approximate confidence interval is:
          </p>
          <MathEquation equation={String.raw`0.90\pm0.0416`} />
          <MathEquation equation={String.raw`(0.8584,\ 0.9416)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Expressed as percentages, the estimated coverage is 90%,
            with an approximate 95% confidence interval from 85.84%
            to 94.16%.
          </p>
        </div>

        {/* 6.7 Margin of error and width */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.7 Margin of Error and Confidence Interval Width
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The margin of error measures the distance between the
            point estimate and either confidence limit in a symmetric
            confidence interval.
          </p>
          <MathEquation equation={String.raw`ME=\text{Critical value}\times\text{Standard error}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The width of a confidence interval is the difference
            between its upper and lower limits.
          </p>
          <MathEquation equation={String.raw`W=U-L=2ME`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Three major factors affect the width of a confidence interval:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>
              <strong>Sample size:</strong> Increasing the sample size
              generally reduces the standard error and produces a narrower
              interval.
            </li>
            <li>
              <strong>Variability:</strong> Greater population or sample
              variability generally produces a wider interval.
            </li>
            <li>
              <strong>Confidence level:</strong> A higher confidence level
              requires a larger critical value and generally produces
              a wider interval.
            </li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, a 99% confidence interval is generally wider
            than a 95% confidence interval calculated from the same data.
            This reflects the trade-off between confidence level and
            precision.
          </p>
        </div>

        {/* 6.8 Interpretation */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.8 Interpretation and Limitations
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            A confidence interval should be interpreted in the context
            of the statistical procedure and its assumptions.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            A 95% confidence procedure means that, over repeated
            applications under the model assumptions, approximately
            95% of the constructed intervals would contain the true
            parameter.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            Confidence intervals do not automatically account for
            every source of uncertainty. Their validity depends on
            the sampling design, statistical model, and assumptions
            used to construct them.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            In complex health surveys, for example, observations may
            be clustered or selected using unequal sampling probabilities.
            A simple random-sample confidence interval may then be
            inappropriate. Survey weights, clustering, and stratification
            may need to be incorporated into the variance estimation.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            A narrow confidence interval does not guarantee freedom
            from bias, confounding, measurement error, or other
            systematic problems.
          </p>
        </div>

        {/* 6.9 Summary */}
        <div className="border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            6.9 Chapter Summary
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Confidence intervals provide a framework for quantifying
            sampling uncertainty around estimates of population parameters.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>Point estimates provide single values; interval estimates provide ranges.</li>
            <li>The confidence level describes long-run coverage of the procedure.</li>
            <li>Confidence intervals generally combine a point estimate and margin of error.</li>
            <li>The normal distribution is used for means when population variance is known under the stated model.</li>
            <li>The t-distribution is used for a mean when variance is estimated from a normally distributed sample.</li>
            <li>Proportion intervals often use a normal approximation, but alternative methods may be better for small samples.</li>
            <li>Sample size, variability, and confidence level influence interval width.</li>
            <li>Sampling design and model assumptions are essential for valid intervals.</li>
          </ul>
        </div>
      </section>


      {/* SECTION 07: FUNDAMENTALS OF HYPOTHESIS TESTING */}
      <section id="hypothesis-testing" className="scroll-mt-24 mt-24">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A58B56]">
            Chapter 07
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#172B43]">
            Fundamentals of Hypothesis Testing
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#647184]">
            Statistical hypothesis testing provides a formal framework
            for evaluating claims about population parameters using
            sample data. It helps researchers assess whether observed
            evidence is sufficiently inconsistent with a specified
            statistical hypothesis.
          </p>
        </div>

        {/* 7.1 Introduction */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.1 Introduction to Hypothesis Testing
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            In statistical inference, researchers often want to
            investigate claims about a population. For example,
            a public-health researcher may want to determine whether
            the average systolic blood pressure in a population
            differs from a known reference value.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            Since collecting information from every individual is
            often impractical, researchers use sample data to evaluate
            these claims.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            Hypothesis testing uses probability theory and sampling
            distributions to determine how compatible the observed
            data are with a specified null hypothesis.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            A statistical hypothesis is a statement about one or
            more population parameters or, more generally, about
            a probability model.
          </p>
        </div>

        {/* 7.2 Null and alternative */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.2 Null and Alternative Hypotheses
          </h3>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            The null hypothesis
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The null hypothesis, denoted by H₀, represents the
            reference claim being evaluated. It often specifies
            no difference, no association, or a particular value
            of a population parameter.
          </p>
          <MathEquation equation={String.raw`H_0:\mu=\mu_0`} />

          <h4 className="mt-6 font-semibold text-[#172B43]">
            The alternative hypothesis
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The alternative hypothesis, denoted by H₁ or Hₐ,
            represents the competing claim. It specifies the
            difference or relationship that the researcher
            seeks evidence for.
          </p>
          <MathEquation equation={String.raw`H_1:\mu\neq\mu_0`} />

          <p className="mt-4 leading-8 text-[#46566A]">
            The alternative hypothesis determines the direction
            of the statistical test. It may be two-sided or one-sided.
          </p>
        </div>

        {/* 7.3 Types of hypotheses */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.3 Types of Alternative Hypotheses
          </h3>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Two-sided alternative hypothesis
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A two-sided test investigates whether a population
            parameter differs from a specified value in either
            direction.
          </p>
          <MathEquation equation={String.raw`H_0:\mu=\mu_0`} />
          <MathEquation equation={String.raw`H_1:\mu\neq\mu_0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Evidence against the null hypothesis may arise from
            values substantially greater than or smaller than
            the hypothesized population mean.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Right-tailed alternative hypothesis
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A right-tailed test investigates whether the parameter
            is greater than the hypothesized value.
          </p>
          <MathEquation equation={String.raw`H_0:\mu=\mu_0`} />
          <MathEquation equation={String.raw`H_1:\mu>\mu_0`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Left-tailed alternative hypothesis
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A left-tailed test investigates whether the parameter
            is smaller than the hypothesized value.
          </p>
          <MathEquation equation={String.raw`H_0:\mu=\mu_0`} />
          <MathEquation equation={String.raw`H_1:\mu<\mu_0`} />

          <p className="mt-5 leading-8 text-[#46566A]">
            The direction of the alternative hypothesis should be
            determined by the research question before examining
            the results. Choosing a one-sided test after seeing
            the data can invalidate the intended error rate.
          </p>
        </div>

        {/* 7.4 Logic */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.4 The Logic of Hypothesis Testing
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Hypothesis testing begins by assuming that the null
            hypothesis is true. We then investigate whether the
            observed sample provides evidence that would be
            unusual under this assumption.
          </p>

          <div className="mt-6 space-y-4">
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-5">
              <p className="font-semibold text-[#172B43]">Step 1: Formulate hypotheses</p>
              <p className="mt-2 leading-7 text-[#46566A]">
                Define the null and alternative hypotheses based
                on the research question.
              </p>
            </div>
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-5">
              <p className="font-semibold text-[#172B43]">Step 2: Choose a significance level</p>
              <p className="mt-2 leading-7 text-[#46566A]">
                Specify the maximum acceptable probability of
                a Type I error, represented by α.
              </p>
            </div>
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-5">
              <p className="font-semibold text-[#172B43]">Step 3: Calculate a test statistic</p>
              <p className="mt-2 leading-7 text-[#46566A]">
                Use the sample data to calculate a statistic
                whose distribution is known or can be approximated
                under the null hypothesis.
              </p>
            </div>
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-5">
              <p className="font-semibold text-[#172B43]">Step 4: Evaluate the evidence</p>
              <p className="mt-2 leading-7 text-[#46566A]">
                Compare the test statistic with a critical value
                or calculate a p-value.
              </p>
            </div>
            <div className="border border-[#DAD8CF] bg-[#F1F0EA] p-5">
              <p className="font-semibold text-[#172B43]">Step 5: Draw a conclusion</p>
              <p className="mt-2 leading-7 text-[#46566A]">
                Reject or fail to reject the null hypothesis
                based on the prespecified decision rule.
              </p>
            </div>
          </div>

          <p className="mt-5 leading-8 text-[#46566A]">
            Importantly, failing to reject the null hypothesis
            does not establish that it is true. It means that
            the evidence was insufficient to reject it using
            the chosen procedure.
          </p>
        </div>

        {/* 7.5 Test statistic */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.5 Test Statistics and Sampling Distributions
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            A test statistic is a numerical quantity calculated
            from sample data. Its sampling distribution under
            the null hypothesis allows us to evaluate how
            unusual the observed result would be if H₀ were true.
          </p>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            One-sample z-test for a population mean
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            When the population standard deviation is known
            and the sampling distribution of the sample mean
            is normal, the z-test statistic is:
          </p>
          <MathEquation equation={String.raw`Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n}`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Under the null hypothesis, this statistic follows
            a standard normal distribution under the stated
            assumptions.
          </p>
          <MathEquation equation={String.raw`Z\sim N(0,1)\quad\text{under }H_0`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            One-sample t-test for a population mean
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            When the population standard deviation is unknown
            and the sample comes from a normal population,
            the test statistic follows a Student's t-distribution.
          </p>
          <MathEquation equation={String.raw`T=\frac{\bar X-\mu_0}{S/\sqrt n}`} />
          <MathEquation equation={String.raw`T\sim t_{n-1}\quad\text{under }H_0`} />
        </div>

        {/* 7.6 Critical values */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.6 Critical Values and Rejection Regions
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            A critical value separates the values of a test
            statistic that lead to rejection of the null
            hypothesis from those that do not.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            For a two-sided z-test with a significance level
            of 0.05, the critical values are approximately
            −1.96 and 1.96.
          </p>
          <MathEquation equation={String.raw`Z<-1.96\quad\text{or}\quad Z>1.96`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The rejection region contains the extreme values
            of the test statistic that are inconsistent with
            the null hypothesis at the selected significance
            level.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Two-sided test
          </h4>
          <MathEquation equation={String.raw`\text{Reject }H_0\text{ if }|Z|>z_{\alpha/2}`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Right-tailed test
          </h4>
          <MathEquation equation={String.raw`\text{Reject }H_0\text{ if }Z>z_{\alpha}`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Left-tailed test
          </h4>
          <MathEquation equation={String.raw`\text{Reject }H_0\text{ if }Z<-z_{\alpha}`} />
        </div>

        {/* 7.7 Significance level */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.7 Significance Level
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The significance level, α, is the probability of
            rejecting the null hypothesis when it is actually
            true, assuming the test procedure and its assumptions
            are valid.
          </p>
          <MathEquation equation={String.raw`\alpha=P(\text{Reject }H_0\mid H_0\text{ is true})`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Common significance levels include 0.10, 0.05,
            and 0.01. A smaller significance level makes the
            rejection criterion more stringent, generally
            reducing the probability of a Type I error while
            potentially increasing the probability of a
            Type II error.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            The significance level should be chosen before
            examining the test results. It is not the probability
            that the null hypothesis is true.
          </p>
        </div>

        {/* 7.8 Worked example */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.8 Complete Worked Example: One-Sample Z-Test
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Suppose a public-health researcher wants to investigate
            whether the average systolic blood pressure of a
            population differs from a reference value of 120 mmHg.
          </p>

          <p className="mt-5 font-semibold text-[#172B43]">
            Given information
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>Hypothesized population mean = 120 mmHg</li>
            <li>Sample mean = 124 mmHg</li>
            <li>Known population standard deviation = 12 mmHg</li>
            <li>Sample size = 36</li>
            <li>Significance level = 0.05</li>
          </ul>

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 1: State the hypotheses
          </p>
          <MathEquation equation={String.raw`H_0:\mu=120`} />
          <MathEquation equation={String.raw`H_1:\mu\neq120`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Since the researcher is investigating any difference,
            this is a two-sided test.
          </p>

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 2: Calculate the standard error
          </p>
          <MathEquation equation={String.raw`SE(\bar X)=\frac{12}{\sqrt{36}}=2`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 3: Calculate the test statistic
          </p>
          <MathEquation equation={String.raw`Z=\frac{124-120}{2}=2`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 4: Apply the critical-value rule
          </p>
          <p className="mt-3 leading-8 text-[#46566A]">
            At a 5% significance level, the two-sided critical
            values are approximately −1.96 and 1.96.
          </p>
          <MathEquation equation={String.raw`|Z|=2>1.96`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 5: Conclusion
          </p>
          <p className="mt-3 leading-8 text-[#46566A]">
            The observed test statistic falls within the rejection
            region. Therefore, we reject the null hypothesis at
            the 5% significance level. The sample provides
            statistically significant evidence that the population
            mean systolic blood pressure differs from 120 mmHg.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            This conclusion does not establish that the difference
            is clinically important. Statistical significance
            and practical or clinical importance are distinct
            considerations.
          </p>
        </div>

        {/* 7.9 Summary */}
        <div className="border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            7.9 Chapter Summary
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Hypothesis testing provides a formal procedure for
            evaluating population claims using sample evidence.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>The null hypothesis represents the reference claim.</li>
            <li>The alternative hypothesis specifies the competing claim.</li>
            <li>Tests may be two-sided, right-tailed, or left-tailed.</li>
            <li>A test statistic measures the discrepancy between observed data and the null hypothesis.</li>
            <li>Critical values define the rejection region.</li>
            <li>The significance level controls the Type I error probability under the test assumptions.</li>
            <li>Failing to reject the null hypothesis does not prove it is true.</li>
            <li>Statistical significance does not automatically imply practical or clinical importance.</li>
          </ul>
        </div>
      </section>

      
      {/* SECTION 08: SIGNIFICANCE TESTS AND P-VALUES */}
      <section id="p-values" className="scroll-mt-24 mt-24">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A58B56]">
            Chapter 08
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#172B43]">
            Significance Tests and p-values
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#647184]">
            Statistical significance is commonly assessed using p-values.
            A p-value quantifies how incompatible the observed data, or
            more extreme data, are with a specified null hypothesis under
            the assumptions of a statistical model.
          </p>
        </div>

        {/* 8.1 Introduction */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.1 Introduction to Statistical Significance
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            In hypothesis testing, researchers use sample data to
            evaluate a null hypothesis. After calculating a test
            statistic, they need a way to quantify how unusual the
            observed result would be if the null hypothesis were true.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            The p-value provides this measure. It is calculated using
            the sampling distribution of the test statistic under
            the null hypothesis.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            A small p-value indicates that the observed result, or
            a more extreme result, would be relatively unusual under
            the null hypothesis and the assumed model.
          </p>
        </div>

        {/* 8.2 Definition */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.2 Definition of a p-value
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The p-value is the probability, calculated under the
            null hypothesis, of obtaining a test statistic at least
            as extreme as the one observed, in the direction or
            directions specified by the alternative hypothesis.
          </p>
          <MathEquation equation={String.raw`p\text{-value}=P(\text{result at least as extreme as observed}\mid H_0)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The meaning of "at least as extreme" depends on the
            alternative hypothesis and the chosen test statistic.
            Consequently, the formula for a p-value differs between
            two-sided and one-sided tests.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Important distinction
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            The p-value is calculated assuming the null hypothesis
            is true. It is not the probability that the null
            hypothesis itself is true.
          </p>
        </div>

        {/* 8.3 Two-sided p-value */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.3 Calculating p-values for Two-Sided Tests
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            In a two-sided test, the alternative hypothesis investigates
            whether a population parameter differs from its hypothesized
            value in either direction.
          </p>
          <MathEquation equation={String.raw`H_0:\mu=\mu_0`} />
          <MathEquation equation={String.raw`H_1:\mu\neq\mu_0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For a symmetric standard normal test statistic, the
            two-sided p-value is calculated as:
          </p>
          <MathEquation equation={String.raw`p=2P(Z\geq |z_{\text{obs}}|)`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Here, z_obs is the observed value of the test statistic.
            The factor of two accounts for extreme values in both
            tails of the standard normal distribution.
          </p>

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Worked example
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose a two-sided z-test produces an observed test
            statistic of 2.00.
          </p>
          <MathEquation equation={String.raw`z_{\text{obs}}=2.00`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The upper-tail probability is approximately:
          </p>
          <MathEquation equation={String.raw`P(Z\geq2.00)=0.0228`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            Since the test is two-sided, we multiply this
            probability by two:
          </p>
          <MathEquation equation={String.raw`p=2(0.0228)=0.0456`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The p-value is approximately 0.0456. This indicates
            that, under the null hypothesis, the probability
            of obtaining a test statistic at least as extreme
            as 2.00 in either direction is approximately 4.56%.
          </p>
        </div>

        {/* 8.4 One-sided p-values */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.4 Calculating p-values for One-Sided Tests
          </h3>

          <h4 className="mt-6 font-semibold text-[#172B43]">
            Right-tailed test
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A right-tailed test investigates whether the population
            parameter is greater than the hypothesized value.
          </p>
          <MathEquation equation={String.raw`H_1:\mu>\mu_0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For a standard normal test statistic, the p-value is:
          </p>
          <MathEquation equation={String.raw`p=P(Z\geq z_{\text{obs}})`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Left-tailed test
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            A left-tailed test investigates whether the population
            parameter is smaller than the hypothesized value.
          </p>
          <MathEquation equation={String.raw`H_1:\mu<\mu_0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The p-value is:
          </p>
          <MathEquation equation={String.raw`p=P(Z\leq z_{\text{obs}})`} />

          <h4 className="mt-8 font-semibold text-[#172B43]">
            Example
          </h4>
          <p className="mt-3 leading-8 text-[#46566A]">
            Suppose a right-tailed z-test produces a test statistic
            of 1.75.
          </p>
          <MathEquation equation={String.raw`p=P(Z\geq1.75)\approx0.0401`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            The corresponding right-tail probability is approximately
            4.01%.
          </p>
        </div>

        {/* 8.5 p-value and alpha */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.5 Relationship Between p-values and Significance Levels
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            The p-value is compared with a prespecified significance
            level, α, to make a decision about the null hypothesis.
          </p>
          <MathEquation equation={String.raw`p\leq\alpha\quad\Longrightarrow\quad\text{Reject }H_0`} />
          <MathEquation equation={String.raw`p>\alpha\quad\Longrightarrow\quad\text{Fail to reject }H_0`} />
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, if the significance level is 0.05:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>A p-value of 0.01 leads to rejection of the null hypothesis.</li>
            <li>A p-value of 0.04 also leads to rejection of the null hypothesis.</li>
            <li>A p-value of 0.08 does not lead to rejection of the null hypothesis.</li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            The significance level is chosen before examining
            the results, while the p-value is calculated from
            the observed data.
          </p>
        </div>

        {/* 8.6 Complete example */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.6 Complete Worked Example: Blood Pressure Study
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Consider a study investigating whether the mean systolic
            blood pressure of a population differs from 120 mmHg.
          </p>

          <p className="mt-5 font-semibold text-[#172B43]">
            Given information
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-8 text-[#46566A]">
            <li>Hypothesized mean = 120 mmHg</li>
            <li>Observed sample mean = 124 mmHg</li>
            <li>Known population standard deviation = 12 mmHg</li>
            <li>Sample size = 36</li>
            <li>Significance level = 0.05</li>
          </ul>

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 1: Formulate hypotheses
          </p>
          <MathEquation equation={String.raw`H_0:\mu=120`} />
          <MathEquation equation={String.raw`H_1:\mu\neq120`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 2: Calculate the test statistic
          </p>
          <MathEquation equation={String.raw`SE=\frac{12}{\sqrt{36}}=2`} />
          <MathEquation equation={String.raw`Z=\frac{124-120}{2}=2.00`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 3: Calculate the p-value
          </p>
          <MathEquation equation={String.raw`p=2P(Z\geq2.00)`} />
          <MathEquation equation={String.raw`p\approx0.0456`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 4: Compare with the significance level
          </p>
          <MathEquation equation={String.raw`0.0456<0.05`} />

          <p className="mt-6 font-semibold text-[#172B43]">
            Step 5: Statistical conclusion
          </p>
          <p className="mt-3 leading-8 text-[#46566A]">
            Since the p-value is smaller than 0.05, we reject
            the null hypothesis at the 5% significance level.
            The data provide statistically significant evidence
            that the population mean systolic blood pressure
            differs from 120 mmHg.
          </p>
        </div>

        {/* 8.7 Misconceptions */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.7 Common Misinterpretations of p-values
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            P-values are frequently misunderstood, even in
            scientific publications. Correct interpretation
            is essential for responsible statistical reporting.
          </p>

          <div className="mt-6 space-y-6">
            <div>
              <p className="font-semibold text-[#172B43]">
                Misconception 1: A p-value is the probability that H₀ is true.
              </p>
              <p className="mt-2 leading-8 text-[#46566A]">
                Incorrect. The p-value is calculated conditional
                on the null hypothesis being true. It does not
                directly provide the probability that H₀ is true.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#172B43]">
                Misconception 2: A p-value of 0.03 means there is a 3% chance
                that the result occurred by chance.
              </p>
              <p className="mt-2 leading-8 text-[#46566A]">
                Incorrect. It means that, under H₀ and the model
                assumptions, the probability of obtaining a test
                statistic at least as extreme as the observed
                one is 3%.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#172B43]">
                Misconception 3: A statistically significant result is
                necessarily important.
              </p>
              <p className="mt-2 leading-8 text-[#46566A]">
                Incorrect. A small effect can be statistically
                significant in a very large sample. Practical
                and clinical importance require separate evaluation.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#172B43]">
                Misconception 4: A large p-value proves there is no effect.
              </p>
              <p className="mt-2 leading-8 text-[#46566A]">
                Incorrect. A large p-value may arise because
                the effect is small, the sample is imprecise,
                or the study has insufficient statistical power.
                It does not establish the absence of an effect.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#172B43]">
                Misconception 5: A p-value just above 0.05 is fundamentally
                different from one just below 0.05.
              </p>
              <p className="mt-2 leading-8 text-[#46566A]">
                Incorrect. Statistical evidence changes continuously.
                The 0.05 threshold is a conventional decision rule,
                not a natural boundary separating two fundamentally
                different kinds of evidence.
              </p>
            </div>
          </div>
        </div>

        {/* 8.8 Statistical versus practical significance */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.8 Statistical Significance versus Practical Significance
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            Statistical significance describes the compatibility
            of the observed data with a null hypothesis under
            a statistical model. Practical significance concerns
            whether the estimated effect is meaningful in a
            real-world context.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            For example, a large study may identify a statistically
            significant difference of only 0.5 mmHg in average
            blood pressure. Whether this difference matters
            clinically is a separate question.
          </p>
          <p className="mt-4 leading-8 text-[#46566A]">
            Researchers should therefore consider effect sizes,
            confidence intervals, clinical relevance, and
            the context of the research question rather than
            relying on p-values alone.
          </p>
        </div>

        {/* 8.9 Limitations */}
        <div className="mb-12 border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.9 Limitations of P-value-Based Inference
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            P-values are useful statistical tools, but they
            have important limitations.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>
              P-values depend on the statistical model and its
              assumptions.
            </li>
            <li>
              Large samples can produce small p-values even
              for effects that are practically unimportant.
            </li>
            <li>
              Small samples may fail to detect meaningful
              effects because of low statistical power.
            </li>
            <li>
              Conducting many statistical tests increases
              the opportunity for false-positive findings.
            </li>
            <li>
              Selective reporting and repeated analysis choices
              can distort the interpretation of statistical
              significance.
            </li>
            <li>
              A p-value does not measure the magnitude of
              an effect or the precision of its estimate.
            </li>
          </ul>
          <p className="mt-4 leading-8 text-[#46566A]">
            These limitations motivate the use of confidence
            intervals, effect-size measures, careful study
            design, and appropriate methods for multiple
            comparisons.
          </p>
        </div>

        {/* 8.10 Summary */}
        <div className="border-t border-[#DAD8CF] pt-10">
          <h3 className="font-serif text-2xl text-[#172B43]">
            8.10 Chapter Summary
          </h3>
          <p className="mt-4 leading-8 text-[#46566A]">
            P-values quantify how unusual observed data, or
            more extreme data, would be under the null
            hypothesis and the assumed statistical model.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#46566A]">
            <li>A p-value is calculated under the null hypothesis.</li>
            <li>The alternative hypothesis determines which results count as more extreme.</li>
            <li>Two-sided tests account for extreme results in both directions.</li>
            <li>One-sided tests evaluate evidence in a prespecified direction.</li>
            <li>The p-value is compared with the significance level to make a decision.</li>
            <li>A p-value is not the probability that the null hypothesis is true.</li>
            <li>Statistical significance does not automatically imply clinical or practical importance.</li>
            <li>P-values should be interpreted alongside effect sizes, confidence intervals, and study design.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 09: TYPE I AND TYPE II ERRORS */}

<section
  id="errors-power"
  className="mt-12 border-t border-[#DAD8CF] pt-12"
>
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
    09 — Statistical Inference
  </p>

  <h2 className="mt-4 font-serif text-3xl text-[#172B43]">
    Type I and Type II Errors
  </h2>

  <p className="mt-6 leading-8 text-[#526174]">
    Hypothesis testing involves making decisions using sample data.
    Because samples are subject to random variation, these decisions
    can sometimes be incorrect. Two important possibilities are
    Type I and Type II errors.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.1 Type I Error
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    A Type I error occurs when we reject a null hypothesis that is
    actually true. It is also called a false positive.
  </p>

  <MathEquation equation={String.raw`\alpha = P(\text{Reject } H_0 \mid H_0 \text{ is true})`} />

  <p className="mt-4 leading-8 text-[#526174]">
    The probability of making a Type I error is denoted by
    <MathEquation inline equation={String.raw`\alpha`} />.
    It is controlled by choosing the significance level before
    conducting the test.
  </p>

  <p className="mt-4 leading-8 text-[#526174]">
    For example, if a study uses a significance level of 0.05,
    it accepts a 5% probability of rejecting a true null hypothesis
    under the assumptions of the test.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.2 Type II Error
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    A Type II error occurs when we fail to reject a null hypothesis
    that is actually false. It is also called a false negative.
  </p>

  <MathEquation equation={String.raw`\beta = P(\text{Fail to reject } H_0 \mid H_0 \text{ is false})`} />

  <p className="mt-4 leading-8 text-[#526174]">
    The probability of making a Type II error is represented by
    <MathEquation inline equation={String.raw`\beta`} />.
    Unlike the significance level, it depends on factors such as
    sample size, variability, significance level, and the true
    effect size.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.3 Comparing the Two Errors
  </h3>

  <div className="mt-6 overflow-x-auto">
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-[#DAD8CF] text-[#172B43]">
          <th className="p-3">Actual situation</th>
          <th className="p-3">Reject H₀</th>
          <th className="p-3">Fail to reject H₀</th>
        </tr>
      </thead>
      <tbody className="text-[#526174]">
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">H₀ is true</td>
          <td className="p-3">Type I error</td>
          <td className="p-3">Correct decision</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">H₀ is false</td>
          <td className="p-3">Correct decision</td>
          <td className="p-3">Type II error</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.4 Statistical Power
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Statistical power is the probability of correctly rejecting
    a false null hypothesis. In other words, it is the probability
    that a test detects an effect when that effect truly exists.
  </p>

  <MathEquation equation={String.raw`\text{Power} = 1-\beta`} />

  <p className="mt-4 leading-8 text-[#526174]">
    A test with 80% power has a 20% probability of failing to detect
    a specified alternative effect, assuming the model and design
    conditions used in the power calculation are correct.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.5 Factors Affecting Statistical Power
  </h3>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Sample size:</strong> Larger samples generally increase
      power by reducing sampling variability.
    </li>
    <li>
      <strong>Effect size:</strong> Larger true effects are generally
      easier to detect.
    </li>
    <li>
      <strong>Variability:</strong> Lower variability generally
      improves the ability to detect an effect.
    </li>
    <li>
      <strong>Significance level:</strong> Increasing alpha generally
      increases power, but also increases the probability of a
      Type I error.
    </li>
    <li>
      <strong>Study design:</strong> Efficient designs and appropriate
      measurements can improve statistical power.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    9.6 Applications in Health Research
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Consider a clinical trial evaluating whether a new treatment
    reduces blood pressure.
  </p>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      A Type I error would mean concluding that the treatment
      has an effect when it actually has none.
    </li>
    <li>
      A Type II error would mean failing to detect a genuine
      treatment effect.
    </li>
  </ul>

  <p className="mt-6 leading-8 text-[#526174]">
    Both errors matter in medical research. A false positive may
    lead to adopting an ineffective intervention, while a false
    negative may prevent an effective treatment from receiving
    further attention.
  </p>

  <div className="mt-8 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
    <p className="font-semibold text-[#172B43]">
      Key distinction
    </p>
    <p className="mt-2 leading-7 text-[#526174]">
      Type I error concerns rejecting a true null hypothesis.
      Type II error concerns failing to reject a false null hypothesis.
      Statistical power measures the ability to avoid the latter.
    </p>
  </div>

  <div className="mt-12 border-t border-[#DAD8CF] pt-8">
    <h3 className="font-serif text-2xl text-[#172B43]">
      9.7 Chapter Summary
    </h3>

    <p className="mt-4 leading-8 text-[#526174]">
      Hypothesis testing involves uncertainty, and statistical
      decisions can lead to two types of errors. Understanding
      these errors is essential for designing and interpreting
      scientific studies.
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
      <li>Type I error is rejecting a true null hypothesis.</li>
      <li>Type II error is failing to reject a false null hypothesis.</li>
      <li>The significance level α controls the probability of Type I error.</li>
      <li>Statistical power is the probability of correctly rejecting a false null hypothesis.</li>
      <li>Power depends on sample size, effect size, variability, and significance level.</li>
    </ul>
  </div>

</section>

{/* SECTION 10: COMMON STATISTICAL TESTS */}

<section
  id="statistical-tests"
  className="mt-12 border-t border-[#DAD8CF] pt-12"
>
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
    10 — Statistical Inference
  </p>

  <h2 className="mt-4 font-serif text-3xl text-[#172B43]">
    Common Statistical Tests
  </h2>

  <p className="mt-6 leading-8 text-[#526174]">
    Statistical tests provide formal procedures for evaluating
    hypotheses using sample data. Different tests are designed
    for different research questions, variable types, study
    designs, and statistical assumptions.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.1 Z-test
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    A Z-test is commonly used to test hypotheses about a population
    mean when the population standard deviation is known, or under
    suitable large-sample approximations.
  </p>

  <MathEquation equation={String.raw`Z = \frac{\bar X-\mu_0}{\sigma/\sqrt n}`} />

  <p className="mt-4 leading-8 text-[#526174]">
    Here, the sample mean is compared with the hypothesized
    population mean using the standard error.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.2 T-tests
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    T-tests are used to investigate hypotheses about means when
    the population standard deviation is unknown.
  </p>

  <p className="mt-4 font-semibold text-[#172B43]">
    One-sample t-test
  </p>

  <MathEquation equation={String.raw`t = \frac{\bar X-\mu_0}{s/\sqrt n}`} />

  <p className="mt-3 leading-8 text-[#526174]">
    Compares a sample mean with a specified population value.
  </p>

  <p className="mt-6 font-semibold text-[#172B43]">
    Independent two-sample t-test
  </p>

  <p className="mt-3 leading-8 text-[#526174]">
    Compares the means of two independent groups. Welch's t-test
    is particularly useful when equal population variances cannot
    be assumed.
  </p>

  <MathEquation equation={String.raw`t = \frac{\bar X_1-\bar X_2}{\sqrt{s_1^2/n_1+s_2^2/n_2}}`} />

  <p className="mt-6 font-semibold text-[#172B43]">
    Paired t-test
  </p>

  <p className="mt-3 leading-8 text-[#526174]">
    Used when observations are naturally paired, such as blood
    pressure measurements taken from the same individuals before
    and after treatment.
  </p>

  <MathEquation equation={String.raw`t = \frac{\bar d}{s_d/\sqrt n}`} />

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.3 Chi-square Tests
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Chi-square tests are commonly used with categorical data.
    They compare observed frequencies with frequencies expected
    under a specified hypothesis.
  </p>

  <MathEquation equation={String.raw`\chi^2 = \sum \frac{(O_i-E_i)^2}{E_i}`} />

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Goodness-of-fit:</strong> Evaluates whether observed
      categorical frequencies follow a specified distribution.
    </li>
    <li>
      <strong>Test of independence:</strong> Evaluates whether two
      categorical variables are associated.
    </li>
    <li>
      <strong>Test of homogeneity:</strong> Compares categorical
      distributions across different populations or groups.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.4 Analysis of Variance (ANOVA)
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    ANOVA evaluates whether the means of three or more groups
    differ statistically.
  </p>

  <MathEquation equation={String.raw`F = \frac{\text{Between-group mean square}}{\text{Within-group mean square}}`} />

  <p className="mt-4 leading-8 text-[#526174]">
    A significant ANOVA result indicates evidence that not all
    population means are equal. It does not identify which groups
    differ. Post-hoc comparisons, such as Tukey's method, can
    investigate specific differences while accounting for
    multiple comparisons.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.5 Correlation Tests
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Correlation tests investigate the strength and direction of
    association between two variables.
  </p>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Pearson correlation:</strong> Measures linear
      association between quantitative variables.
    </li>
    <li>
      <strong>Spearman correlation:</strong> Measures monotonic
      association using ranks.
    </li>
  </ul>

  <MathEquation equation={String.raw`r = \frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}`} />

  <p className="mt-4 leading-8 text-[#526174]">
    A correlation coefficient does not establish a causal
    relationship between variables.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.6 Regression-Based Tests
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Regression models allow researchers to examine relationships
    between outcomes and explanatory variables while accounting
    for other measured factors.
  </p>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Linear regression:</strong> Commonly uses t-tests
      for individual regression coefficients and F-tests for
      joint hypotheses.
    </li>
    <li>
      <strong>Logistic regression:</strong> Uses Wald, likelihood
      ratio, or score tests to evaluate regression coefficients
      and model hypotheses.
    </li>
  </ul>

  <MathEquation equation={String.raw`t = \frac{\hat\beta_j-\beta_{j,0}}{SE(\hat\beta_j)}`} />

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.7 Nonparametric Tests
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Nonparametric methods are useful when the assumptions of
    conventional parametric procedures are unsuitable. Many
    nonparametric tests operate on ranks rather than raw values.
  </p>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Mann–Whitney U test:</strong> Compares two independent
      groups using ranks.
    </li>
    <li>
      <strong>Wilcoxon signed-rank test:</strong> Analyzes paired
      observations or one-sample differences.
    </li>
    <li>
      <strong>Kruskal–Wallis test:</strong> Compares three or more
      independent groups.
    </li>
    <li>
      <strong>Friedman test:</strong> Compares three or more related
      conditions or repeated measurements.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.8 Choosing an Appropriate Statistical Test
  </h3>

  <div className="mt-6 overflow-x-auto">
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-[#DAD8CF] text-[#172B43]">
          <th className="p-3">Research question</th>
          <th className="p-3">Possible method</th>
        </tr>
      </thead>
      <tbody className="text-[#526174]">
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Compare one mean with a reference value</td>
          <td className="p-3">One-sample t-test</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Compare two independent means</td>
          <td className="p-3">Independent t-test</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Compare paired measurements</td>
          <td className="p-3">Paired t-test</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Compare several group means</td>
          <td className="p-3">ANOVA</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Examine categorical association</td>
          <td className="p-3">Chi-square test</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Examine linear association</td>
          <td className="p-3">Pearson correlation</td>
        </tr>
        <tr className="border-b border-[#E5E3DC]">
          <td className="p-3">Model a binary outcome</td>
          <td className="p-3">Logistic regression</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    10.9 Assumptions and Limitations
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Every statistical procedure has assumptions. These may involve
    independence, distributional form, equal variances, measurement
    scale, or sampling design.
  </p>

  <p className="mt-4 leading-8 text-[#526174]">
    In health research, clustered samples, repeated measurements,
    complex survey designs, and missing observations may require
    specialized methods rather than ordinary tests.
  </p>

  <div className="mt-8 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
    <p className="font-semibold text-[#172B43]">
      Important principle
    </p>
    <p className="mt-2 leading-7 text-[#526174]">
      A statistical test should be selected based on the research
      question, study design, outcome type, and assumptions—not
      simply because it is familiar or commonly used.
    </p>
  </div>

  <div className="mt-12 border-t border-[#DAD8CF] pt-8">
    <h3 className="font-serif text-2xl text-[#172B43]">
      10.10 Chapter Summary
    </h3>

    <p className="mt-4 leading-8 text-[#526174]">
      Statistical tests provide different approaches to evaluating
      hypotheses. Selecting an appropriate test requires an
      understanding of the research question, data structure,
      study design, and underlying assumptions.
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
      <li>Z-tests and t-tests are commonly used for hypotheses about means.</li>
      <li>Chi-square tests investigate categorical frequency patterns and associations.</li>
      <li>ANOVA compares means across multiple groups.</li>
      <li>Correlation tests measure the strength and direction of associations.</li>
      <li>Regression-based tests evaluate relationships between outcomes and explanatory variables.</li>
      <li>Nonparametric tests provide alternatives when certain parametric assumptions are unsuitable.</li>
      <li>Complex survey designs, clustering, and repeated measurements may require specialized procedures.</li>
    </ul>
  </div>

</section>


{/* SECTION 11: BOOTSTRAP AND RESAMPLING */}

<section
  id="bootstrap"
  className="mt-12 border-t border-[#DAD8CF] pt-12"
>
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
    11 — Statistical Inference
  </p>

  <h2 className="mt-4 font-serif text-3xl text-[#172B43]">
    Bootstrap and Resampling
  </h2>

  <p className="mt-6 leading-8 text-[#526174]">
    Resampling methods use repeated samples generated from
    observed data to investigate the variability and uncertainty
    of statistical estimates. They are particularly useful when
    traditional theoretical approximations are difficult to derive.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.1 The Bootstrap Method
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    The bootstrap is a resampling technique in which many new
    datasets are generated by sampling observations with
    replacement from the original dataset.
  </p>

  <p className="mt-4 leading-8 text-[#526174]">
    Each bootstrap sample has the same sample size as the original
    dataset. Because sampling is performed with replacement,
    some observations may appear multiple times while others
    may not appear at all.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.2 Bootstrap Algorithm
  </h3>

  <ol className="mt-4 list-decimal space-y-3 pl-6 leading-8 text-[#526174]">
    <li>Start with an observed dataset containing n observations.</li>
    <li>
      Draw n observations with replacement from the original dataset.
    </li>
    <li>
      Calculate the statistic of interest using this bootstrap sample.
    </li>
    <li>
      Repeat the procedure B times.
    </li>
    <li>
      Use the resulting bootstrap estimates to investigate
      sampling variability and uncertainty.
    </li>
  </ol>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.3 Bootstrap Standard Error
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Suppose the statistic of interest is estimated from B bootstrap
    samples. The standard deviation of these bootstrap estimates
    provides an estimate of the standard error.
  </p>

  <MathEquation equation={String.raw`SE_{\text{boot}} = \sqrt{\frac{1}{B-1}\sum_{b=1}^{B}(\hat\theta_b^*-\bar{\hat\theta}^*)^2}`} />

  <p className="mt-4 leading-8 text-[#526174]">
    Here, the bootstrap estimate from replication b is
    <MathEquation inline equation={String.raw`\hat\theta_b^*`} />,
    and their average is
    <MathEquation inline equation={String.raw`\bar{\hat\theta}^*`} />.
  </p>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.4 Bootstrap Confidence Intervals
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Several approaches can be used to construct confidence
    intervals from bootstrap estimates.
  </p>

  <ul className="mt-4 list-disc space-y-4 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Percentile interval:</strong> Uses the appropriate
      empirical quantiles of the bootstrap estimates.
    </li>
    <li>
      <strong>Basic bootstrap interval:</strong> Reflects the
      percentile limits around the original sample estimate.
    </li>
    <li>
      <strong>Bias-corrected and accelerated (BCa) interval:</strong>
      Adjusts for bias and skewness in the bootstrap distribution.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.5 Other Resampling Methods
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Bootstrap is not the only resampling approach. Other methods
    address different statistical problems.
  </p>

  <ul className="mt-4 list-disc space-y-4 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Permutation tests:</strong> Assess hypotheses by
      repeatedly rearranging group labels or observations under
      an appropriate exchangeability assumption.
    </li>
    <li>
      <strong>Jackknife:</strong> Recalculates a statistic after
      systematically leaving out individual observations or units.
    </li>
    <li>
      <strong>Cross-validation:</strong> Repeatedly partitions data
      into training and validation subsets to evaluate predictive
      performance.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.6 Types of Bootstrap Procedures
  </h3>

  <ul className="mt-4 list-disc space-y-4 pl-6 leading-8 text-[#526174]">
    <li>
      <strong>Nonparametric bootstrap:</strong> Resamples directly
      from the observed empirical distribution.
    </li>
    <li>
      <strong>Parametric bootstrap:</strong> Generates new datasets
      from a fitted probability model.
    </li>
    <li>
      <strong>Stratified bootstrap:</strong> Resamples separately
      within predefined strata.
    </li>
    <li>
      <strong>Cluster bootstrap:</strong> Resamples entire clusters
      rather than individual observations when the sampling
      structure requires it.
    </li>
    <li>
      <strong>Block bootstrap:</strong> Resamples blocks of
      observations to preserve dependence, such as in time series.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.7 Applications in Health Research
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Resampling methods are useful in epidemiology, clinical
    research, and medical statistics.
  </p>

  <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
    <li>
      Estimating confidence intervals for prevalence and risk ratios.
    </li>
    <li>
      Evaluating uncertainty in regression coefficients.
    </li>
    <li>
      Assessing prediction model performance.
    </li>
    <li>
      Investigating the stability of complex statistical estimators.
    </li>
    <li>
      Quantifying uncertainty in causal effect estimates.
    </li>
  </ul>

  <h3 className="mt-10 font-serif text-2xl text-[#172B43]">
    11.8 Advantages and Limitations
  </h3>

  <p className="mt-4 leading-8 text-[#526174]">
    Bootstrap methods can reduce dependence on complicated
    analytical variance formulas and can be applied to many
    statistical estimators.
  </p>

  <p className="mt-4 leading-8 text-[#526174]">
    However, bootstrap procedures do not automatically solve
    problems caused by biased samples, poor study designs,
    model misspecification, or insufficient data. Their validity
    depends on an appropriate resampling scheme.
  </p>

  <div className="mt-8 border-l-2 border-[#A58B56] bg-[#F1F0EA] p-6">
    <p className="font-semibold text-[#172B43]">
      Important consideration for survey data
    </p>
    <p className="mt-2 leading-7 text-[#526174]">
      When observations come from a clustered or multistage
      sampling design, resampling individual observations may
      underestimate or otherwise misrepresent uncertainty.
      The bootstrap should respect the original sampling design,
      for example by resampling primary sampling units when
      appropriate.
    </p>
  </div>

  <div className="mt-12 border-t border-[#DAD8CF] pt-8">
    <h3 className="font-serif text-2xl text-[#172B43]">
      11.9 Chapter Summary
    </h3>

    <p className="mt-4 leading-8 text-[#526174]">
      Resampling methods provide computational approaches to
      understanding statistical uncertainty. The bootstrap,
      in particular, allows researchers to estimate sampling
      variability and construct confidence intervals using
      repeated samples from observed data.
    </p>

    <ul className="mt-5 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
      <li>Bootstrap samples are generated by sampling with replacement.</li>
      <li>Bootstrap standard errors estimate the variability of an estimator.</li>
      <li>Percentile, basic, and BCa methods provide different approaches to bootstrap confidence intervals.</li>
      <li>Permutation tests, jackknife methods, and cross-validation serve different resampling purposes.</li>
      <li>Parametric, stratified, cluster, and block bootstrap procedures address different data structures.</li>
      <li>The resampling scheme must respect the dependence and sampling structure of the data.</li>
    </ul>
  </div>

</section>









<div className="mt-20 border-t border-[#DAD8CF] pt-12">
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58B56]">
    Continue Learning
  </p>

  <h2 className="mt-4 font-serif text-3xl">
    Take Statistical Inference into the Laboratory
  </h2>

  <p className="mt-4 max-w-2xl leading-8 text-[#647184]">
    You have explored the theoretical foundations of statistical inference.
    Now investigate how these principles behave through computational
    experiments and interactive simulations.
  </p>

  <Link
    href="/knowledge/inference/laboratory"
    className="mt-7 inline-block bg-[#172B43] px-7 py-4 text-sm text-white transition hover:bg-[#294766]"
  >
    Explore Interactive Laboratory →
  </Link>
</div>


      </section>

      <footer className="border-t border-[#E5E3DC] px-6 py-8 text-center text-xs tracking-wide text-[#8A806D]">
        BANGLADESH HEALTH INTELLIGENCE · STATISTICAL KNOWLEDGE LIBRARY
      </footer>
    </main>
  );
}
