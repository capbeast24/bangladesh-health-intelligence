
import Link from "next/link";

import Navbar from "../../components/Navbar";
import MathEquation from "../../components/MathEquation";
import CoinTossSimulator from "../../components/CoinTossSimulator";
import SampleSpaceExplorer from "../../components/SampleSpaceExplorer";
import VennDiagramExplorer from "../../components/VennDiagramExplorer";
import AdditionRuleExplorer from "../../components/AdditionRuleExplorer";
import ConditionalProbabilityExplorer from "../../components/ConditionalProbabilityExplorer";
import BayesTheoremExplorer from "../../components/BayesTheoremExplorer";
import CentralLimitTheoremExplorer from "../../components/CentralLimitTheoremExplorer";

export default function ProbabilityPage() {
  const chapters = [
    { id: "introduction", title: "Introduction to Probability" },
    { id: "sample-spaces", title: "Sample Spaces and Events" },
    { id: "random-variables", title: "Random Variables" },
    { id: "distributions", title: "Probability Distributions" },
    { id: "conditional-probability", title: "Conditional Probability" },
    { id: "bayes-theorem", title: "Bayes' Theorem" },
    { id: "expectation-variance", title: "Expectation and Variance" },
    { id: "total-probability", title: "Law of Total Probability" },
{ id: "joint-marginal", title: "Joint and Marginal Distributions" },
{ id: "independence", title: "Independence of Random Variables" },
{ id: "covariance-correlation", title: "Covariance and Correlation" },
{ id: "common-distributions", title: "Common Probability Distributions" },
{ id: "central-limit-theorem", title: "Central Limit Theorem" },
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#172B43]">
      <Navbar />
     

      <article className="mx-auto max-w-4xl px-8 py-24">
        <header className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17C45]">
            Statistical Foundations · Chapter 01
          </p>

          <h1 className="mb-6 font-serif text-5xl leading-tight md:text-6xl">
            Probability Theory
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-[#687586]">
            Understanding uncertainty is the foundation of statistical
            reasoning. Probability provides the mathematical language
            through which we describe uncertain events and quantify
            the likelihood of possible outcomes.
          </p>
        </header>

        {/* Clickable chapter contents */}
        <section className="mb-20 border-y border-[#DAD8CF] py-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            In this chapter
          </p>

          <ol className="grid gap-4 text-sm md:grid-cols-2">
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  className="group flex items-center gap-3 text-[#536273] transition hover:text-[#A17C45]"
                >
                  <span className="font-mono text-xs text-[#A17C45]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="border-b border-transparent group-hover:border-[#A17C45]">
                    {chapter.title}
                  </span>
                  <span className="ml-auto opacity-0 transition group-hover:opacity-100">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* 01 Introduction */}
        <section id="introduction" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            01 · Introduction
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            What is probability?
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            Probability is a mathematical framework for measuring
            uncertainty. It assigns a numerical value between zero
            and one to an event, representing how likely that event
            is to occur.
          </p>

          <MathEquation equation={`0 \\leq P(A) \\leq 1`} />

          <p className="mb-5 leading-8 text-[#536273]">
            A probability of zero represents an impossible event,
            while a probability of one represents a certain event.
            Values between zero and one describe different degrees
            of uncertainty.
          </p>

          <div className="my-8 border-l-2 border-[#A17C45] bg-[#F1F0EA] p-6">
            <p className="mb-2 font-serif text-lg">Public health example</p>
            <p className="leading-7 text-[#536273]">
              Suppose a health survey estimates that 80% of children
              in a population are fully immunized. The probability
              that a randomly selected child is fully immunized is
              0.80.
            </p>
          </div>
        </section>
        
        <CoinTossSimulator />

        {/* 02 Sample spaces */}
        <section id="sample-spaces" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            02 · Sample Spaces and Events
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            Outcomes, sample spaces, and events
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            A sample space is the set of all possible outcomes of
            a random experiment. An event is a subset of that
            sample space.
          </p>

          <p className="mb-3 font-semibold">Example: Tossing a coin</p>

          <MathEquation equation={`S = \\{H,T\\}`} />

          <p className="mb-5 leading-8 text-[#536273]">
            Here, H represents heads and T represents tails.
            The event of obtaining heads is:
          </p>

          <MathEquation equation={`A = \\{H\\}`} />

          <p className="leading-8 text-[#536273]">
            Events can contain one or more outcomes. Probability
            theory provides rules for calculating the likelihood
            of these events.
          </p>
        </section>
        <SampleSpaceExplorer />
        <VennDiagramExplorer />
        <AdditionRuleExplorer />
       

        {/* 03 Random variables */}
        <section id="random-variables" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            03 · Random Variables
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            From outcomes to numerical values
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            A random variable is a numerical function that assigns
            a value to each possible outcome of a random experiment.
            It allows us to study uncertain phenomena mathematically.
          </p>

          <p className="mb-3 font-semibold">
            Example: Number of vaccinated children
          </p>

          <p className="mb-5 leading-8 text-[#536273]">
            Suppose we randomly select three children and record
            whether each child is fully immunized. Let X represent
            the number of fully immunized children.
          </p>

          <MathEquation equation={`X \\in \\{0,1,2,3\\}`} />

          <p className="leading-8 text-[#536273]">
            Since X counts outcomes, it is a discrete random
            variable. Random variables can be discrete or continuous.
          </p>
        </section>

        {/* 04 Probability distributions */}
        <section id="distributions" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            04 · Probability Distributions
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            Describing uncertainty
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            A probability distribution describes the possible values
            of a random variable and the probabilities associated
            with those values.
          </p>

          <p className="mb-3 font-semibold">
            Discrete probability distribution
          </p>

          <p className="mb-5 leading-8 text-[#536273]">
            For a discrete random variable, the probability mass
            function assigns a probability to each possible value.
          </p>

          <MathEquation equation={`P(X=x) = p(x)`} />

          <p className="mb-5 leading-8 text-[#536273]">
            The probabilities must satisfy two conditions:
          </p>

          <MathEquation equation={`p(x) \\geq 0`} />
          <MathEquation equation={`\\sum_x p(x) = 1`} />

          <p className="mb-3 font-semibold">
            Continuous probability distribution
          </p>

          <p className="mb-5 leading-8 text-[#536273]">
            A continuous random variable can take values over
            an interval. Its distribution is described using
            a probability density function.
          </p>

          <MathEquation equation={`f(x) \\geq 0`} />
          <MathEquation equation={`\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1`} />

          <p className="leading-8 text-[#536273]">
            Unlike discrete variables, the probability of a
            continuous variable taking one exact value is zero.
            Probabilities are calculated over intervals.
          </p>

          <MathEquation equation={`P(a \\leq X \\leq b) = \\int_a^b f(x)\\,dx`} />
        </section>

        {/* 05 Conditional probability */}
        <section id="conditional-probability" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            05 · Conditional Probability
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            Probability under given information
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            Conditional probability measures the probability
            of an event occurring when we already know that
            another event has occurred.
          </p>

          <p className="mb-5 leading-8 text-[#536273]">
            The probability of event A given event B is written
            as P(A | B).
          </p>

          <MathEquation
            equation={`P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`}
          />

          <p className="mb-5 leading-8 text-[#536273]">
            This formula applies when P(B) is greater than zero.
            Conditional probability is particularly important
            in epidemiology, where researchers examine disease
            risks within particular population groups.
          </p>
           <ConditionalProbabilityExplorer />

          <div className="my-8 border-l-2 border-[#A17C45] bg-[#F1F0EA] p-6">
            <p className="mb-2 font-serif text-lg">Public health example</p>
            <p className="leading-7 text-[#536273]">
              We may want to estimate the probability of developing
              a disease among individuals who have a particular
              exposure. This is a conditional probability.
            </p>
          </div>
        </section>

        {/* 06 Bayes theorem */}
        <section id="bayes-theorem" className="mb-20 scroll-mt-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            06 · Bayes' Theorem
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            Updating probability with evidence
          </h2>

          <p className="mb-5 leading-8 text-[#536273]">
            Bayes' theorem describes how we update the probability
            of a hypothesis when new evidence becomes available.
            It connects prior information with observed evidence.
          </p>

          <MathEquation
            equation={`P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)}`}
          />

          <p className="mb-5 leading-8 text-[#536273]">
            The components have specific interpretations:
          </p>

          <ul className="mb-8 space-y-3 pl-6 leading-7 text-[#536273]">
            <li>
              <strong>Prior probability:</strong> P(A), our initial
              belief about event A.
            </li>
            <li>
              <strong>Likelihood:</strong> P(B | A), the probability
              of observing evidence B if A is true.
            </li>
            <li>
              <strong>Evidence:</strong> P(B), the overall probability
              of observing B.
            </li>
            <li>
              <strong>Posterior probability:</strong> P(A | B),
              our updated belief after observing B.
            </li>
          </ul>

          <BayesTheoremExplorer />

          <p className="leading-8 text-[#536273]">
            Bayesian statistics builds on this principle and
            provides a framework for learning from data while
            incorporating prior information.
          </p>



        </section>


<section
  id="total-probability"
  className="scroll-mt-24 border-t border-[#DAD8CF] py-12"
>
  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
    08 · Probability Foundations
  </p>

  <h2 className="font-serif text-3xl text-[#172B43]">
    Law of Total Probability
  </h2>

  <p className="mt-5 text-base leading-8 text-[#626B73]">
    The Law of Total Probability allows us to calculate the probability
    of an event by dividing the sample space into mutually exclusive
    and collectively exhaustive events.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Mathematical formulation
  </h3>

  <MathEquation
    equation={`P(A) = \\sum_{i=1}^{n} P(A \\mid B_i)P(B_i)`}
  />

  <p className="text-sm leading-7 text-[#626B73]">
    Here, B₁, B₂, ..., Bₙ form a partition of the sample space.
    This means that the events are mutually exclusive and their union
    covers the entire sample space.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Example: Disease prevalence
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Suppose a population consists of two groups. Group 1 represents
    60% of the population and Group 2 represents 40%. The probability
    of a disease is 10% in Group 1 and 5% in Group 2.
  </p>

  <MathEquation
    equation={`P(D) = P(D \\mid G_1)P(G_1) + P(D \\mid G_2)P(G_2)`}
  />

  <MathEquation
    equation={`= (0.10)(0.60) + (0.05)(0.40) = 0.08`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    Therefore, the overall disease prevalence is 8%.
    This demonstrates how subgroup-specific probabilities can be
    combined to obtain a population-level probability.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Why is it important?
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    This law is fundamental to Bayesian probability, epidemiological
    stratification, diagnostic testing, and the calculation of
    population-level risks from subgroup information.
  </p>
</section>


<section
  id="joint-marginal"
  className="scroll-mt-24 border-t border-[#DAD8CF] py-12"
>
  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
    09 · Random Variables
  </p>

  <h2 className="font-serif text-3xl text-[#172B43]">
    Joint and Marginal Distributions
  </h2>

  <p className="mt-5 text-base leading-8 text-[#626B73]">
    When studying two or more random variables simultaneously,
    we use a joint probability distribution. It describes the
    probability behaviour of the variables considered together.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Joint probability mass function
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    For two discrete random variables X and Y, the joint probability
    mass function is defined as:
  </p>

  <MathEquation equation={`p_{X,Y}(x,y) = P(X=x,Y=y)`} />

  <p className="text-sm leading-7 text-[#626B73]">
    The joint probabilities must be non-negative and sum to one
    over all possible combinations of x and y.
  </p>

  <MathEquation
    equation={`\\sum_x \\sum_y p_{X,Y}(x,y)=1`}
  />

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Marginal probability distributions
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    A marginal distribution describes the probability distribution
    of one variable without explicitly considering the value of
    the other variable. We obtain it by summing the joint
    distribution over the other variable.
  </p>

<MathEquation
  equation={`p_X(x)=\\sum_y p_{X,Y}(x,y)`}
/>

<MathEquation
  equation={`p_Y(y)= \\sum_x p_{X,Y}(x,y)`}
/>
  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Continuous random variables
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    For continuous random variables, we use joint probability
    density functions. Marginal densities are obtained by
    integration rather than summation.
  </p>

  <MathEquation
    equation={`f_X(x)=\\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy`}
  />

  <MathEquation
    equation={`f_Y(y)=\\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dx`}
  />

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Example: Public health research
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Consider two variables: X represents nutritional status and
    Y represents childhood anaemia status. Their joint distribution
    describes the probability of observing each combination of
    nutritional and anaemia status. The marginal distributions
    describe each variable separately.
  </p>

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    Joint distributions are especially important when studying
    associations between multiple health outcomes and exposures.
  </p>
</section>


<section
  id="independence"
  className="scroll-mt-24 border-t border-[#DAD8CF] py-12"
>
  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
    10 · Random Variables
  </p>

  <h2 className="font-serif text-3xl text-[#172B43]">
    Independence of Random Variables
  </h2>

  <p className="mt-5 text-base leading-8 text-[#626B73]">
    Two random variables are independent if knowing the value
    of one variable provides no information about the probability
    distribution of the other.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Mathematical definition
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    For two discrete random variables X and Y, independence
    requires their joint probability mass function to equal
    the product of their marginal probability mass functions.
  </p>

  <MathEquation
    equation={`p_{X,Y}(x,y)=p_X(x)p_Y(y)`}
  />

  <p className="mt-5 text-sm leading-7 text-[#626B73]">
    For continuous random variables, the corresponding condition
    is:
  </p>

  <MathEquation
    equation={`f_{X,Y}(x,y)=f_X(x)f_Y(y)`}
  />

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Conditional independence
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Two variables can be dependent overall but independent
    conditional on a third variable Z. This is known as
    conditional independence.
  </p>

  <MathEquation
    equation={`P(X,Y\\mid Z)=P(X\\mid Z)P(Y\\mid Z)`}
  />

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Example: Epidemiology
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Consider smoking status and respiratory disease. These
    variables are unlikely to be independent in a population.
    Their relationship may also depend on age, occupation,
    and environmental exposure.
  </p>

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    Independence is a fundamental assumption in many probability
    models and statistical procedures. However, independence
    should not be confused with zero correlation: two variables
    can have zero correlation and still be dependent.
  </p>
</section>



        {/* 07 Expectation and variance */}
        <section id="expectation-variance" className="mb-20 scroll-mt-24 border-t border-[#DAD8CF] pt-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            07 · Moments of a Distribution
          </p>

          <h2 className="mb-6 font-serif text-3xl">
            Expectation and Variance
          </h2>

          <p className="mb-8 leading-8 text-[#536273]">
            A probability distribution tells us which values a
            random variable can take and how likely those values
            are. Two important summaries help us understand its
            behaviour: expectation and variance.
          </p>

          <h3 className="mb-4 font-serif text-2xl">
            Mathematical Expectation
          </h3>

          <p className="mb-5 leading-8 text-[#536273]">
            The mathematical expectation, also called the expected
            value or mean, represents the long-run average value
            of a random variable over repeated observations.
          </p>

          <p className="mb-3 font-semibold">
            For a discrete random variable:
          </p>

          <MathEquation equation={`E(X) = \\sum_x xP(X=x)`} />

          <p className="mb-3 font-semibold">
            For a continuous random variable:
          </p>

          <MathEquation
            equation={`E(X) = \\int_{-\\infty}^{\\infty} xf_X(x)\\,dx`}
          />

          <p className="mb-8 leading-8 text-[#536273]">
            The expected value is a theoretical average. It does
            not necessarily represent a value that the random
            variable can actually take.
          </p>

          <h3 className="mb-4 font-serif text-2xl">
            Variance
          </h3>

          <p className="mb-5 leading-8 text-[#536273]">
            While expectation describes the centre of a distribution,
            variance measures how widely the values are spread
            around their mean.
          </p>

          <MathEquation
            equation={`\\operatorname{Var}(X) = E[(X-\\mu)^2]`}
          />

          <p className="mb-5 leading-8 text-[#536273]">
            An equivalent computational formula is:
          </p>

          <MathEquation
            equation={`\\operatorname{Var}(X) = E(X^2)-[E(X)]^2`}
          />

          <p className="mb-8 leading-8 text-[#536273]">
            A larger variance indicates greater dispersion.
            A variance of zero means that the random variable
            always takes the same value.
          </p>

          <h3 className="mb-4 font-serif text-2xl">
            Standard Deviation
          </h3>

          <p className="mb-5 leading-8 text-[#536273]">
            Standard deviation is the square root of variance.
            It measures dispersion in the same units as the
            original random variable.
          </p>

          <MathEquation
            equation={`\\sigma = \\sqrt{\\operatorname{Var}(X)}`}
          />

          <div className="my-10 border-l-2 border-[#A17C45] bg-[#F1F0EA] p-6">
            <p className="mb-3 font-serif text-xl">
              Public Health Example
            </p>

            <p className="mb-5 leading-7 text-[#536273]">
              Suppose we randomly select three children. Assume
              each child independently has an 80% probability
              of being fully immunized.
            </p>

            <p className="mb-3 leading-7 text-[#536273]">
              Let X represent the number of fully immunized
              children. Then:
            </p>

            <MathEquation
              equation={`X \\sim \\operatorname{Binomial}(n=3,p=0.8)`}
            />

            <p className="mb-3 font-semibold">
              Expected number of immunized children:
            </p>

            <MathEquation equation={`E(X)=np=3(0.8)=2.4`} />

            <p className="mb-3 font-semibold">
              Variance:
            </p>

            <MathEquation
              equation={`\\operatorname{Var}(X)=np(1-p)=3(0.8)(0.2)=0.48`}
            />

            <p className="mb-3 font-semibold">
              Standard deviation:
            </p>

            <MathEquation
              equation={`\\sigma=\\sqrt{0.48}\\approx 0.693`}
            />

            <p className="mt-5 leading-7 text-[#536273]">
              In this simplified example, the expected number
              of immunized children is 2.4. The variance and
              standard deviation describe how much the number
              of immunized children may vary across repeated
              samples of three children.
            </p>
          </div>

          <h3 className="mb-4 font-serif text-2xl">
            Why does this matter in public health?
          </h3>

          <p className="leading-8 text-[#536273]">
            Expectation and variance are fundamental to statistical
            inference. They help researchers describe population
            characteristics, quantify uncertainty, construct
            confidence and credible intervals, and develop
            statistical models for epidemiological data.
          </p>
        </section>



<section
  id="covariance-correlation"
  className="scroll-mt-24 border-t border-[#DAD8CF] py-12"
>
  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
    11 · Dependence and Association
  </p>

  <h2 className="font-serif text-3xl text-[#172B43]">
    Covariance and Correlation
  </h2>

  <p className="mt-5 text-base leading-8 text-[#626B73]">
    Covariance and correlation describe how two random variables
    vary together. They are important tools for understanding
    statistical dependence and association.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Covariance
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    The covariance between two random variables X and Y measures
    how their deviations from their respective means vary together.
  </p>

  <MathEquation
    equation={`\\operatorname{Cov}(X,Y)=E[(X-E[X])(Y-E[Y])]`}
  />

  <MathEquation
    equation={`\\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    A positive covariance indicates that the variables tend
    to move in the same direction. A negative covariance
    indicates that they tend to move in opposite directions.
    A zero covariance indicates no linear association.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Correlation
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    The Pearson correlation coefficient standardizes covariance
    by dividing it by the product of the standard deviations
    of the two variables.
  </p>

  <MathEquation
    equation={`\\rho_{X,Y}=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    The correlation coefficient ranges from -1 to +1.
  </p>

  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#626B73]">
    <li><strong className="text-[#172B43]">+1:</strong> Perfect positive linear correlation.</li>
    <li><strong className="text-[#172B43]">0:</strong> No linear correlation.</li>
    <li><strong className="text-[#172B43]">−1:</strong> Perfect negative linear correlation.</li>
  </ul>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Important properties
  </h3>

  <MathEquation
    equation={`\\operatorname{Cov}(X,X)=\\operatorname{Var}(X)`}
  />

  <MathEquation
    equation={`\\operatorname{Cov}(X,Y)=\\operatorname{Cov}(Y,X)`}
  />

  <MathEquation
    equation={`\\operatorname{Cov}(aX+b,cY+d)=ac\\operatorname{Cov}(X,Y)`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    If X and Y are independent and have finite second moments,
    their covariance is zero. However, zero covariance does
    not generally imply independence.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Example: Public health
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    A researcher may investigate the association between
    household income and child nutritional status. Covariance
    measures their joint variation, while correlation provides
    a standardized measure of their linear association.
  </p>

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    Correlation does not establish causation. A relationship
    between two variables may be influenced by confounding
    variables or other underlying mechanisms.
  </p>
</section>


<section
  id="central-limit-theorem"
  className="scroll-mt-24 border-t border-[#DAD8CF] py-12"
>
  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A17B45]">
    13 · Fundamental Theorems
  </p>

  <h2 className="font-serif text-3xl text-[#172B43]">
    Central Limit Theorem
  </h2>

  <p className="mt-5 text-base leading-8 text-[#626B73]">
    The Central Limit Theorem (CLT) is one of the most important
    results in probability theory. It states that, under
    appropriate conditions, the standardized sum or sample mean
    of a sufficiently large collection of independent and
    identically distributed random variables approaches a
    standard Normal distribution, regardless of the original
    population distribution.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Mathematical formulation
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Let X₁, X₂, ..., Xₙ be independent and identically distributed
    random variables with finite mean μ and finite, positive
    variance σ². Define the sample mean as:
  </p>

  <MathEquation
    equation={`\\bar{X}_n=\\frac{1}{n}\\sum_{i=1}^{n}X_i`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    As the sample size increases, the standardized sample mean
    converges in distribution to a standard Normal random variable:
  </p>

  <MathEquation
    equation={`\\frac{\\bar{X}_n-\\mu}{\\sigma/\\sqrt{n}}\\xrightarrow{d}N(0,1)`}
  />

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Understanding the theorem
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    The theorem concerns the distribution of sample means
    obtained from repeated random samples. It does not claim
    that the original population itself becomes Normally
    distributed.
  </p>

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    The original population may be skewed, uniform, or have
    another distribution. Under the theorem's assumptions,
    the distribution of the standardized sample mean becomes
    approximately Normal as the sample size increases.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Standard error of the sample mean
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    The standard deviation of the sampling distribution of
    the sample mean is known as the standard error.
  </p>

  <MathEquation
    equation={`SE(\\bar{X})=\\frac{\\sigma}{\\sqrt{n}}`}
  />

  <p className="mt-4 text-sm leading-7 text-[#626B73]">
    As sample size increases, the standard error decreases.
    This means that sample means tend to become more
    concentrated around the population mean.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Importance in statistical inference
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    The Central Limit Theorem provides theoretical justification
    for many statistical procedures, including approximate
    confidence intervals and hypothesis tests involving sample
    means.
  </p>

  <h3 className="mt-8 font-serif text-xl text-[#172B43]">
    Applications in public health
  </h3>

  <p className="mt-3 text-sm leading-7 text-[#626B73]">
    Researchers may repeatedly sample households to estimate
    average child weight, mean blood pressure, or average
    healthcare expenditure. The CLT helps explain why the
    sampling distribution of these estimates can often be
    approximated using a Normal distribution under appropriate
    sampling assumptions.
  </p>

  <div className="mt-8 border-l-2 border-[#A17B45] pl-4">
    <p className="text-sm font-semibold text-[#172B43]">
      Important distinction
    </p>
    <p className="mt-2 text-sm leading-7 text-[#626B73]">
      The CLT does not mean every sample is Normally distributed.
      It describes the limiting behaviour of the sampling
      distribution of a standardized sum or sample mean.
      The required sample size depends on the characteristics
      of the underlying population.
    </p>
  </div>
  <CentralLimitTheoremExplorer />
</section>



        {/* End of chapter */}
        <div className="mt-20 border-t border-[#DAD8CF] pt-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C45]">
            End of introductory chapter
          </p>

          <p className="mb-8 font-serif text-2xl">
            Probability is the language of uncertainty.
          </p>

          <Link
            href="/knowledge"
            className="text-sm font-semibold text-[#A17C45] transition hover:text-[#172B43]"
          >
            ← Return to Statistical Knowledge
          </Link>
        </div>
      </article>

      <footer className="border-t border-[#E5E3DC] px-8 py-8 text-center text-xs text-[#687586]">
        Bangladesh Health Intelligence · Statistical Knowledge
      </footer>
    </main>
  );
}
