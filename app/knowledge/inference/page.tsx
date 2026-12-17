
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



        <div className="mt-20 border-t border-[#DAD8CF] pt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A58B56]">Next Section</p>
          <h2 className="mt-3 font-serif text-3xl">
            02 — Sampling and Sampling Distributions
          </h2>
          <p className="mt-3 text-[#647184]">
            Discover how statistics behave across repeated samples
            and why sampling distributions are essential for inference.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#E5E3DC] px-6 py-8 text-center text-xs tracking-wide text-[#8A806D]">
        BANGLADESH HEALTH INTELLIGENCE · STATISTICAL KNOWLEDGE LIBRARY
      </footer>
    </main>
  );
}
