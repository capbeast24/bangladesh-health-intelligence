
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import MathEquation from "../../components/MathEquation";

const chapters = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction to Regression Analysis",
    part: "PART I — FOUNDATIONS",
  },
  {
    id: "mathematical-foundations",
    number: "02",
    title: "Mathematical Foundations and Regression Notation",
    part: "PART I — FOUNDATIONS",
  },
  {
    id: "simple-linear",
    number: "03",
    title: "Simple Linear Regression",
    part: "PART I — FOUNDATIONS",
  },
  {
    id: "multiple-linear",
    number: "04",
    title: "Multiple Linear Regression",
    part: "PART I — FOUNDATIONS",
  },
  {
    id: "ols",
    number: "05",
    title: "Ordinary Least Squares Estimation",
    part: "PART I — FOUNDATIONS",
  },
  {
    id: "assumptions",
    number: "06",
    title: "Assumptions of Linear Regression",
    part: "PART II — LINEAR REGRESSION INFERENCE",
  },
  {
    id: "sampling-properties",
    number: "07",
    title: "Sampling Properties of OLS",
    part: "PART II — LINEAR REGRESSION INFERENCE",
  },
  {
    id: "hypothesis-testing",
    number: "08",
    title: "Hypothesis Testing and Confidence Intervals",
    part: "PART II — LINEAR REGRESSION INFERENCE",
  },
  {
    id: "model-fit",
    number: "09",
    title: "Model Fit and Explained Variation",
    part: "PART II — LINEAR REGRESSION INFERENCE",
  },
  {
    id: "diagnostics",
    number: "10",
    title: "Regression Diagnostics and Model Violations",
    part: "PART II — LINEAR REGRESSION INFERENCE",
  },
  {
    id: "glm-introduction",
    number: "11",
    title: "Introduction to Generalized Linear Models",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "exponential-family",
    number: "12",
    title: "The Exponential Family of Distributions",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "glm-components",
    number: "13",
    title: "The Three Components of a GLM",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "link-functions",
    number: "14",
    title: "Link Functions and Linear Predictors",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "glm-estimation",
    number: "15",
    title: "Maximum Likelihood Estimation and IRLS",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "glm-inference",
    number: "16",
    title: "Statistical Inference and Evaluation in GLMs",
    part: "PART III — GENERALIZED LINEAR MODELS",
  },
  {
    id: "binary-logistic",
    number: "17",
    title: "Binary Logistic Regression",
    part: "PART IV — LOGISTIC REGRESSION",
  },
  {
    id: "odds-ratios",
    number: "18",
    title: "Odds, Odds Ratios, and Interpretation",
    part: "PART IV — LOGISTIC REGRESSION",
  },
  {
    id: "logistic-inference",
    number: "19",
    title: "Estimation and Inference in Logistic Regression",
    part: "PART IV — LOGISTIC REGRESSION",
  },
  {
    id: "logistic-evaluation",
    number: "20",
    title: "Evaluation, Diagnostics, and Classification",
    part: "PART IV — LOGISTIC REGRESSION",
  },
  {
    id: "multinomial-logistic",
    number: "21",
    title: "Multinomial and Ordinal Logistic Regression",
    part: "PART IV — LOGISTIC REGRESSION",
  },
  {
    id: "poisson",
    number: "22",
    title: "Poisson Regression",
    part: "PART V — POISSON AND COUNT REGRESSION",
  },
  {
    id: "incidence-rates",
    number: "23",
    title: "Incidence Rates, Rate Ratios, and Exposure Offsets",
    part: "PART V — POISSON AND COUNT REGRESSION",
  },
  {
    id: "overdispersion",
    number: "24",
    title: "Overdispersion and Negative Binomial Regression",
    part: "PART V — POISSON AND COUNT REGRESSION",
  },
  {
    id: "zero-inflated",
    number: "25",
    title: "Zero-Inflated and Hurdle Models",
    part: "PART V — POISSON AND COUNT REGRESSION",
  },
  {
    id: "categorical-interactions",
    number: "26",
    title: "Categorical Predictors and Interaction Effects",
    part: "PART VI — ADVANCED REGRESSION",
  },
  {
    id: "nonlinear",
    number: "27",
    title: "Nonlinear Regression and Polynomial Models",
    part: "PART VI — ADVANCED REGRESSION",
  },
  {
    id: "model-selection",
    number: "28",
    title: "Model Selection and Validation",
    part: "PART VI — ADVANCED REGRESSION",
  },
  {
    id: "robust-gls",
    number: "29",
    title: "Robust Regression and Generalized Least Squares",
    part: "PART VI — ADVANCED REGRESSION",
  },
  {
    id: "regularization",
    number: "30",
    title: "Ridge, Lasso, and Elastic Net Regression",
    part: "PART VI — ADVANCED REGRESSION",
  },
];

export default function RegressionPage() {
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);

  const currentIndex = chapters.findIndex(
    (chapter) => chapter.id === selectedChapter
  );

  const currentChapter = chapters[currentIndex];

  function goToTop() {
    setSelectedChapter(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToNextChapter() {
    if (currentIndex < chapters.length - 1) {
      setSelectedChapter(chapters[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#172B43]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">

        {/* PAGE HEADER */}

        <div className="mb-12 border-b border-[#DAD8CF] pb-10">
          <Link
            href="/knowledge"
            className="mb-8 inline-block text-sm text-[#7B8490] transition hover:text-[#9A7545]"
          >
            ← Back to Knowledge Collection
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7545]">
            Statistical Knowledge Collection
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-5xl">
            Regression Analysis
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-[#526174]">
            A comprehensive study of regression methods, from classical
            linear regression to generalized linear models, logistic
            regression, and count regression. The collection develops the
            mathematical foundations, statistical theory, estimation
            procedures, inference, and practical applications of regression
            analysis.
          </p>
        </div>

        {/* CHAPTER SELECTION */}

        {selectedChapter === null && (
          <section id="chapter-selection">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7545]">
                Course Contents
              </p>

              <h2 className="font-serif text-3xl">
                Select a Chapter
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#647184]">
                Choose a chapter to begin studying. Only the selected
                chapter will appear on the screen.
              </p>
            </div>

            {Array.from(new Set(chapters.map((chapter) => chapter.part))).map(
              (part) => (
                <div key={part} className="mb-12">
                  <h3 className="mb-5 border-b border-[#DAD8CF] pb-3 text-xs font-semibold tracking-[0.18em] text-[#9A7545]">
                    {part}
                  </h3>

                  <div className="space-y-3">
                    {chapters
                      .filter((chapter) => chapter.part === part)
                      .map((chapter) => (
                        <button
                          key={chapter.id}
                          onClick={() => {
                            setSelectedChapter(chapter.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="group flex w-full items-center gap-5 border border-[#E5E3DC] bg-white px-5 py-5 text-left transition hover:border-[#B49A72] hover:bg-[#F6F4EE] md:px-7"
                        >
                          <span className="font-serif text-xl text-[#A18A66]">
                            {chapter.number}
                          </span>

                          <span className="flex-1 text-sm font-medium text-[#263B53] transition group-hover:text-[#9A7545] md:text-base">
                            {chapter.title}
                          </span>

                          <span className="text-[#9A7545] transition group-hover:translate-x-1">
                            →
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              )
            )}

            <div className="mt-12 border-t border-[#DAD8CF] pt-8">
              <Link
                href="/knowledge"
                className="text-sm text-[#7B8490] transition hover:text-[#9A7545]"
              >
                ← Return to Knowledge Collection
              </Link>
            </div>
          </section>
        )}

        {/* SELECTED CHAPTER */}

        {selectedChapter !== null && currentChapter && (
          <section>
            <div className="mb-12 border-b border-[#DAD8CF] pb-8">
              <button
                onClick={goToTop}
                className="mb-8 text-sm text-[#7B8490] transition hover:text-[#9A7545]"
              >
                ← All Chapters
              </button>

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7545]">
                {currentChapter.part}
              </p>

              <p className="mb-3 text-sm tracking-widest text-[#A18A66]">
                CHAPTER {currentChapter.number}
              </p>

              <h2 className="font-serif text-3xl leading-tight md:text-4xl">
                {currentChapter.title}
              </h2>
            </div>

            {/* CHAPTER 1 CONTENT */}

            {selectedChapter === "introduction" && (
              <article className="max-w-4xl space-y-12">

                {/* SECTION 1.1 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.1 What Is Regression Analysis?
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression analysis is a statistical methodology used
                    to investigate the relationship between a response
                    variable and one or more explanatory variables. It
                    provides a mathematical framework for describing how
                    the expected value of an outcome changes as explanatory
                    variables change.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    In statistical research, we often want to understand
                    questions such as whether age is associated with blood
                    pressure, whether education is related to income, or
                    whether an intervention changes the risk of a disease.
                    Regression models help us investigate these relationships
                    while accounting for other relevant variables.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    The general idea is to express the relationship between
                    an outcome variable and explanatory variables through
                    a mathematical model.
                  </p>

                  <MathEquation
                    equation={String.raw`Y_i = f(X_{i1}, X_{i2}, \ldots, X_{ip}) + \varepsilon_i`}
                  />

                  <p className="mt-5 leading-8 text-[#526174]">
                    Here, \(Y_i\) represents the response for observation
                    \(i\), the \(X\) variables represent explanatory
                    information, and \(\varepsilon_i\) represents the
                    unexplained random component.
                  </p>
                </section>

                {/* SECTION 1.2 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.2 Objectives of Regression Analysis
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression analysis serves several important purposes
                    in statistical research. The objective depends on the
                    research question and the structure of the data.
                  </p>

                  <div className="mt-6 space-y-6">
                    <div>
                      <h4 className="mb-2 font-semibold text-[#263B53]">
                        1. Explanation
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Regression can help explain how an outcome is
                        associated with one or more explanatory variables.
                        For example, researchers may investigate how age,
                        body mass index, and smoking status are associated
                        with systolic blood pressure.
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-[#263B53]">
                        2. Prediction
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        A fitted regression model can be used to predict
                        outcomes for observations with known explanatory
                        variables. For example, a model may predict an
                        individual's expected blood pressure from their
                        characteristics.
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-[#263B53]">
                        3. Statistical Inference
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Regression allows researchers to estimate
                        parameters and quantify uncertainty using standard
                        errors, confidence intervals, and hypothesis tests.
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold text-[#263B53]">
                        4. Adjustment for Other Variables
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Multiple regression models can include several
                        explanatory variables simultaneously. This allows
                        researchers to examine the association between
                        a particular predictor and an outcome while
                        statistically accounting for other included
                        variables.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 1.3 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.3 Regression versus Correlation
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression and correlation are both used to study
                    relationships between variables, but they serve
                    different purposes.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Correlation measures the strength and direction of
                    association between two variables. It is symmetric:
                    the correlation between X and Y is the same as the
                    correlation between Y and X.
                  </p>

                  <MathEquation
                    equation={String.raw`r_{XY} = \frac{\operatorname{Cov}(X,Y)}{\sigma_X \sigma_Y}`}
                  />

                  <p className="mt-5 leading-8 text-[#526174]">
                    Regression, on the other hand, distinguishes between
                    a response variable and explanatory variables. It
                    describes how the expected response changes according
                    to the explanatory variables.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    For example, if we investigate the relationship between
                    age and blood pressure, correlation measures their
                    association, whereas regression can model expected
                    blood pressure as a function of age.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    An important distinction is that neither correlation
                    nor ordinary regression automatically establishes
                    causation.
                  </p>
                </section>

                {/* SECTION 1.4 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.4 Types of Regression Models
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression models can be classified according to
                    the nature of the response variable and the
                    assumptions made about its distribution.
                  </p>

                  <div className="mt-6 space-y-6">
                    <div className="border-l-2 border-[#B49A72] pl-5">
                      <h4 className="mb-2 font-semibold">
                        Linear Regression
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Used primarily for continuous outcomes. It models
                        the expected response as a linear function of
                        explanatory variables.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#B49A72] pl-5">
                      <h4 className="mb-2 font-semibold">
                        Logistic Regression
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Used for binary outcomes, such as whether an
                        individual has a disease or does not have a disease.
                        It models the probability of an outcome through
                        the logistic function.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#B49A72] pl-5">
                      <h4 className="mb-2 font-semibold">
                        Poisson Regression
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Commonly used for count outcomes, such as the
                        number of hospital visits or disease cases
                        observed in a population.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#B49A72] pl-5">
                      <h4 className="mb-2 font-semibold">
                        Other Regression Models
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        Other approaches include negative binomial
                        regression, survival regression, mixed-effects
                        regression, Bayesian regression, and
                        nonparametric regression.
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 leading-8 text-[#526174]">
                    The choice of regression model depends on the
                    research question, the outcome variable, the
                    sampling structure, and the assumptions that
                    can reasonably be made about the data.
                  </p>
                </section>

                {/* SECTION 1.5 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.5 Response and Explanatory Variables
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression analysis distinguishes between two
                    fundamental types of variables.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <h4 className="mb-2 font-semibold">
                        Response Variable
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        The response variable, also called the dependent
                        or outcome variable, is the variable that the
                        model aims to explain or predict. It is commonly
                        represented by Y.
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold">
                        Explanatory Variable
                      </h4>
                      <p className="leading-8 text-[#526174]">
                        An explanatory variable, also called a predictor
                        or independent variable, is used to explain
                        variation in the response. It is commonly
                        represented by X.
                      </p>
                    </div>
                  </div>

                  <MathEquation
                    equation={String.raw`Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i`}
                  />

                  <p className="mt-5 leading-8 text-[#526174]">
                    In this simple regression equation, Y is the response,
                    X is the explanatory variable, beta zero is the
                    intercept, beta one is the slope coefficient, and
                    epsilon represents random error.
                  </p>
                </section>

                {/* SECTION 1.6 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.6 Regression in Public Health and Epidemiology
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression analysis is an essential tool in
                    epidemiology and public-health research. It allows
                    researchers to investigate associations between
                    health outcomes and demographic, environmental,
                    behavioural, and socioeconomic characteristics.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Consider a study investigating factors associated
                    with childhood malnutrition in Bangladesh. Researchers
                    may examine variables such as household income,
                    maternal education, birth weight, sanitation, and
                    access to healthcare.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Depending on how malnutrition is measured, different
                    regression models may be appropriate. A continuous
                    nutritional measurement could be analysed using
                    linear regression, while a binary malnutrition
                    indicator could be analysed using logistic regression.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Count outcomes, such as the number of disease episodes,
                    may require Poisson or negative binomial regression.
                    The appropriate choice depends on the outcome's
                    statistical structure.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Regression is also widely used in health surveys,
                    clinical trials, disease surveillance, and health
                    services research.
                  </p>
                </section>

                {/* SECTION 1.7 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.7 Statistical Modelling and Prediction
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    A regression model is a simplified mathematical
                    representation of a real-world process. It does
                    not capture every factor affecting an outcome.
                    Instead, it describes the systematic component
                    of the relationship while accounting for unexplained
                    variation through a random component.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    The process of regression modelling generally
                    involves identifying a research question, selecting
                    relevant variables, specifying a model, estimating
                    its parameters, evaluating assumptions, and
                    interpreting the results.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Prediction and explanation should not be treated
                    as identical objectives. A model that predicts
                    accurately does not necessarily identify causal
                    relationships. Similarly, a model designed to
                    estimate an interpretable association may not
                    provide the best possible predictions.
                  </p>
                </section>

                {/* SECTION 1.8 */}

                <section>
                  <h3 className="mb-5 font-serif text-2xl">
                    1.8 Limitations and Interpretation of Regression
                  </h3>

                  <p className="leading-8 text-[#526174]">
                    Regression analysis is powerful, but its conclusions
                    depend on the quality of the data, the model
                    specification, and the assumptions underlying
                    the estimation procedure.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Important limitations include omitted variables,
                    measurement error, multicollinearity, influential
                    observations, incorrect functional forms, and
                    violations of distributional assumptions.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    In observational health research, confounding is
                    particularly important. An observed association
                    between an explanatory variable and an outcome
                    may partly reflect other variables related to both.
                    Statistical adjustment can help, but ordinary
                    regression adjustment alone does not guarantee
                    an unbiased causal effect.
                  </p>

                  <p className="mt-5 leading-8 text-[#526174]">
                    Consequently, regression results must be interpreted
                    in the context of the research design, subject-matter
                    knowledge, and statistical assumptions.
                  </p>
                </section>

                {/* CHAPTER SUMMARY */}

                <section className="border-t border-[#DAD8CF] pt-10">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7545]">
                    Chapter Summary
                  </p>

                  <h3 className="mb-5 font-serif text-2xl">
                    Key Concepts
                  </h3>

                  <ul className="list-disc space-y-3 pl-6 leading-8 text-[#526174]">
                    <li>
                      Regression analysis studies relationships between
                      a response variable and explanatory variables.
                    </li>
                    <li>
                      Its main purposes include explanation, prediction,
                      statistical inference, and adjustment for other
                      variables.
                    </li>
                    <li>
                      Regression differs from correlation because it
                      distinguishes between response and explanatory
                      variables.
                    </li>
                    <li>
                      Linear, logistic, and Poisson regression are
                      commonly used for different types of outcomes.
                    </li>
                    <li>
                      Regression does not automatically establish
                      causation.
                    </li>
                    <li>
                      Model assumptions, data quality, and research
                      design are essential for interpreting results.
                    </li>
                  </ul>
                </section>
              </article>
            )}

            
{/* CHAPTER 2: MATHEMATICAL FOUNDATIONS */}

{selectedChapter === "mathematical-foundations" && (
  <article className="max-w-4xl space-y-12">

    {/* 2.1 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.1 Introduction to Mathematical Foundations
      </h3>

      <p className="leading-8 text-[#526174]">
        Regression analysis uses mathematical expressions to describe
        relationships between variables. Before studying regression
        estimation, hypothesis testing, and statistical inference, we
        need to understand some basic mathematical concepts and
        notation.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The purpose of this chapter is not to develop advanced
        mathematics. Instead, we will establish the mathematical
        language required to understand regression models and their
        estimation procedures.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        We will begin with variables, parameters, observations,
        summation notation, functions, vectors, and matrices.
      </p>
    </section>

    {/* 2.2 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.2 Observations, Variables, and Parameters
      </h3>

      <p className="leading-8 text-[#526174]">
        Statistical data usually consist of observations collected
        from individuals, households, hospitals, or other units.
        Each observation contains information about one or more
        variables.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        Consider a hypothetical dataset containing the ages and
        systolic blood pressure measurements of five individuals.
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#DAD8CF] text-left">
              <th className="px-4 py-3">Individual</th>
              <th className="px-4 py-3">Age (years)</th>
              <th className="px-4 py-3">Blood Pressure (mmHg)</th>
            </tr>
          </thead>
          <tbody className="text-[#526174]">
            {[
              [1, 25, 115],
              [2, 32, 122],
              [3, 40, 128],
              [4, 48, 135],
              [5, 55, 142],
            ].map((row) => (
              <tr key={row[0]} className="border-b border-[#E5E3DC]">
                {row.map((value, index) => (
                  <td key={index} className="px-4 py-3">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 leading-8 text-[#526174]">
        In this example, each row represents an observation.
        Age and blood pressure are variables. We can represent
        the age of individual i as Xᵢ and their blood pressure
        as Yᵢ.
      </p>

      <MathEquation
        equation={String.raw`(X_i,Y_i), \qquad i=1,2,\ldots,n`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Here:
      </p>

      <ul className="list-disc space-y-3 pl-6 leading-8 text-[#526174]">
        <li>i identifies an individual observation.</li>
        <li>n represents the total number of observations.</li>
        <li>Xᵢ represents the explanatory variable for observation i.</li>
        <li>Yᵢ represents the response variable for observation i.</li>
      </ul>

      <p className="mt-5 leading-8 text-[#526174]">
        We must also distinguish between parameters and estimates.
        A parameter is an unknown quantity describing a population
        model, whereas an estimate is calculated from observed data.
      </p>

      <MathEquation
        equation={String.raw`\beta_1 \quad \text{and} \quad \widehat{\beta}_1`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Beta one represents a population regression coefficient.
        Beta one with a hat represents its estimate obtained from
        a sample.
      </p>
    </section>

    {/* 2.3 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.3 Summation Notation
      </h3>

      <p className="leading-8 text-[#526174]">
        Summation notation is one of the most frequently used
        mathematical tools in regression analysis. It provides
        a compact way to represent the addition of many observations.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The Greek capital letter sigma, Σ, represents summation.
        Consider the following observations:
      </p>

      <MathEquation
        equation={String.raw`X_1=2,\quad X_2=4,\quad X_3=6,\quad X_4=8`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Their total can be written as:
      </p>

      <MathEquation
        equation={String.raw`\sum_{i=1}^{4}X_i = X_1+X_2+X_3+X_4=20`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The lower limit indicates where summation begins, while
        the upper limit indicates where it ends.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        For a dataset containing n observations, the sum of all
        observed values is:
      </p>

      <MathEquation
        equation={String.raw`\sum_{i=1}^{n}X_i`}
      />

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Important Summation Rules
      </h4>

      <p className="leading-8 text-[#526174]">
        Several basic rules will appear repeatedly when we derive
        regression estimators.
      </p>

      <MathEquation
        equation={String.raw`\sum_{i=1}^{n}c = nc`}
      />

      <MathEquation
        equation={String.raw`\sum_{i=1}^{n}(X_i+Y_i)=\sum_{i=1}^{n}X_i+\sum_{i=1}^{n}Y_i`}
      />

      <MathEquation
        equation={String.raw`\sum_{i=1}^{n}cX_i=c\sum_{i=1}^{n}X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Here, c represents a constant. These properties allow
        complicated expressions to be simplified during
        mathematical derivations.
      </p>
    </section>

    {/* 2.4 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.4 Arithmetic Mean and Deviations
      </h3>

      <p className="leading-8 text-[#526174]">
        The arithmetic mean is the average of all observations.
        It is particularly important in regression because many
        estimation formulas involve deviations from sample means.
      </p>

      <MathEquation
        equation={String.raw`\bar{X}=\frac{1}{n}\sum_{i=1}^{n}X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Using our previous observations, the mean is:
      </p>

      <MathEquation
        equation={String.raw`\bar{X}=\frac{2+4+6+8}{4}=5`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        A deviation measures the difference between an observation
        and the sample mean.
      </p>

      <MathEquation
        equation={String.raw`X_i-\bar{X}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        An important mathematical property of deviations from
        the sample mean is that they always sum to zero.
      </p>

      <MathEquation
        equation={String.raw`\sum_{i=1}^{n}(X_i-\bar{X})=0`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This property is frequently used in deriving the
        ordinary least squares estimator.
      </p>
    </section>

    {/* 2.5 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.5 Functions and Mathematical Relationships
      </h3>

      <p className="leading-8 text-[#526174]">
        A function describes a relationship in which an input
        is associated with an output. In statistics, functions
        allow us to express how a response variable depends
        on explanatory variables.
      </p>

      <MathEquation
        equation={String.raw`Y=f(X)`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This notation means that Y is determined by a function
        of X. The function describes the mathematical relationship
        between the two variables.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Linear Function
      </h4>

      <p className="leading-8 text-[#526174]">
        A simple linear function can be expressed as:
      </p>

      <MathEquation
        equation={String.raw`f(X)=\beta_0+\beta_1X`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Beta zero is the intercept, while beta one is the slope.
        The slope determines how much the function changes when
        X increases by one unit.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Nonlinear Function
      </h4>

      <p className="leading-8 text-[#526174]">
        A nonlinear relationship may contain squared terms,
        exponential terms, or other transformations.
      </p>

      <MathEquation
        equation={String.raw`f(X)=\beta_0+\beta_1X+\beta_2X^2`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This is a quadratic function. Although it contains a
        squared explanatory variable, it is still linear in
        its regression coefficients. We will return to this
        distinction when studying nonlinear regression.
      </p>
    </section>

    {/* 2.6 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.6 Vectors and Vector Notation
      </h3>

      <p className="leading-8 text-[#526174]">
        A vector is an ordered collection of numbers. In regression
        analysis, vectors provide a convenient way to represent
        observations and model parameters.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        Suppose we observe the blood pressure of three individuals.
        The response vector can be written as:
      </p>

      <MathEquation
        equation={String.raw`\mathbf{Y}=\begin{bmatrix}115\\122\\128\end{bmatrix}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Similarly, the explanatory variable vector containing
        their ages can be represented as:
      </p>

      <MathEquation
        equation={String.raw`\mathbf{X}=\begin{bmatrix}25\\32\\40\end{bmatrix}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        We can also represent regression coefficients using a
        parameter vector:
      </p>

      <MathEquation
        equation={String.raw`\boldsymbol{\beta}=\begin{bmatrix}\beta_0\\\beta_1\end{bmatrix}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Vector notation makes it easier to express models involving
        many observations and explanatory variables.
      </p>
    </section>

    {/* 2.7 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.7 Matrices and Matrix Notation
      </h3>

      <p className="leading-8 text-[#526174]">
        A matrix is a rectangular arrangement of numbers organized
        into rows and columns. Matrices are fundamental to multiple
        regression because they allow several explanatory variables
        to be represented simultaneously.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        Consider three individuals, each with an intercept column
        and one explanatory variable. Their design matrix is:
      </p>

      <MathEquation
        equation={String.raw`\mathbf{X}=\begin{bmatrix}1&25\\1&32\\1&40\end{bmatrix}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The first column contains ones to represent the intercept.
        The second column contains the observed ages.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Matrix Dimensions
      </h4>

      <p className="leading-8 text-[#526174]">
        A matrix with n rows and p columns has dimensions n × p.
        Rows typically represent observations, while columns
        represent explanatory variables.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        In the example above, the design matrix has three rows
        and two columns. Therefore, its dimensions are 3 × 2.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Matrix Transpose
      </h4>

      <p className="leading-8 text-[#526174]">
        The transpose of a matrix is obtained by interchanging
        its rows and columns. The transpose of X is denoted by
        X with a superscript T.
      </p>

      <MathEquation
        equation={String.raw`\mathbf{X}^{T}=\begin{bmatrix}1&1&1\\25&32&40\end{bmatrix}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Matrix multiplication and transposition will become
        especially important when we derive the ordinary least
        squares estimator.
      </p>
    </section>

    {/* 2.8 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.8 The Matrix Representation of Regression
      </h3>

      <p className="leading-8 text-[#526174]">
        The most important application of matrix notation in
        regression analysis is expressing a complete regression
        model in a compact mathematical form.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        Consider the multiple linear regression model:
      </p>

      <MathEquation
        equation={String.raw`Y_i=\beta_0+\beta_1X_{i1}+\beta_2X_{i2}+\cdots+\beta_pX_{ip}+\varepsilon_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        For n observations, this model can be expressed using
        matrices and vectors.
      </p>

      <MathEquation
        equation={String.raw`\mathbf{Y}=\mathbf{X}\boldsymbol{\beta}+\boldsymbol{\varepsilon}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The components are:
      </p>

      <ul className="list-disc space-y-3 pl-6 leading-8 text-[#526174]">
        <li>
          Y is the n × 1 response vector.
        </li>
        <li>
          X is the n × (p + 1) design matrix, including the intercept column.
        </li>
        <li>
          Beta is the (p + 1) × 1 coefficient vector.
        </li>
        <li>
          Epsilon is the n × 1 error vector.
        </li>
      </ul>

      <p className="mt-5 leading-8 text-[#526174]">
        This matrix representation is one of the most important
        expressions in regression analysis. It provides the
        foundation for deriving the ordinary least squares
        estimator and understanding multiple regression.
      </p>
    </section>

    {/* 2.9 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.9 Basic Mathematical Operations Used in Regression
      </h3>

      <p className="leading-8 text-[#526174]">
        Several mathematical operations appear repeatedly in
        regression estimation and statistical inference.
      </p>

      <div className="mt-6 space-y-8">
        <div>
          <h4 className="mb-3 font-semibold text-[#263B53]">
            Addition and Subtraction
          </h4>
          <p className="leading-8 text-[#526174]">
            These operations are used when calculating differences,
            residuals, and deviations from sample means.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-[#263B53]">
            Multiplication
          </h4>
          <p className="leading-8 text-[#526174]">
            Products of variables appear in covariance calculations,
            cross-products, and regression coefficient estimation.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-[#263B53]">
            Squaring
          </h4>
          <p className="leading-8 text-[#526174]">
            Squared terms are particularly important in least
            squares estimation because the method minimizes
            the sum of squared residuals.
          </p>

          <MathEquation
            equation={String.raw`\sum_{i=1}^{n}(Y_i-\widehat{Y}_i)^2`}
          />
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-[#263B53]">
            Differentiation
          </h4>
          <p className="leading-8 text-[#526174]">
            Differentiation is used to find the values of
            parameters that minimize or maximize mathematical
            functions. It is central to deriving regression
            estimators and maximum likelihood estimates.
          </p>
        </div>
      </div>
    </section>

    {/* 2.10 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        2.10 Regression Notation: A Reference
      </h3>

      <p className="leading-8 text-[#526174]">
        The following notation will appear throughout the
        Regression Analysis collection.
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#DAD8CF] text-left">
              <th className="px-4 py-3">Notation</th>
              <th className="px-4 py-3">Meaning</th>
            </tr>
          </thead>
          <tbody className="text-[#526174]">
            {[
              ["n", "Number of observations"],
              ["p", "Number of explanatory variables"],
              ["Yᵢ", "Response for observation i"],
              ["Xᵢ", "Explanatory variable for observation i"],
              ["β₀", "Population intercept"],
              ["βⱼ", "Population regression coefficient"],
              ["β̂ⱼ", "Estimated regression coefficient"],
              ["εᵢ", "Random error for observation i"],
              ["Ŷᵢ", "Fitted or predicted response"],
              ["eᵢ", "Observed residual"],
              ["X̄", "Sample mean of X"],
              ["Σ", "Summation operator"],
              ["Xᵀ", "Transpose of matrix X"],
            ].map(([symbol, meaning]) => (
              <tr key={symbol} className="border-b border-[#E5E3DC]">
                <td className="px-4 py-3 font-medium text-[#263B53]">
                  {symbol}
                </td>
                <td className="px-4 py-3">{meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* SUMMARY */}

    <section className="border-t border-[#DAD8CF] pt-10">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7545]">
        Chapter Summary
      </p>

      <h3 className="mb-5 font-serif text-2xl">
        Key Concepts
      </h3>

      <ul className="list-disc space-y-3 pl-6 leading-8 text-[#526174]">
        <li>
          Observations represent individual units, while variables
          describe their characteristics.
        </li>
        <li>
          Parameters describe population models; estimates are
          calculated from sample data.
        </li>
        <li>
          Summation notation provides a compact representation
          of mathematical operations across observations.
        </li>
        <li>
          Deviations from the sample mean sum to zero.
        </li>
        <li>
          Vectors represent ordered collections of values.
        </li>
        <li>
          Matrices organize observations and explanatory variables.
        </li>
        <li>
          Matrix notation expresses multiple regression compactly
          as Y = Xβ + ε.
        </li>
        <li>
          Differentiation and matrix operations are important
          tools for regression estimation.
        </li>
      </ul>
    </section>
  </article>
)}

{/* PLACEHOLDER FOR OTHER FUTURE CHAPTERS */}

{selectedChapter !== "introduction" &&
 selectedChapter !== "mathematical-foundations" && (
  <div className="max-w-3xl border border-[#E5E3DC] bg-white p-8 md:p-12">
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7545]">
      Chapter in Development
    </p>

    <h3 className="font-serif text-2xl">
      {currentChapter.title}
    </h3>

    <p className="mt-5 leading-8 text-[#647184]">
      This chapter is part of the Regression Analysis collection
      and will be developed with theoretical explanations,
      mathematical derivations, statistical examples, and
      applications in public-health research.
    </p>

    <p className="mt-5 text-sm text-[#8A929C]">
      The chapter content has not been added yet.
    </p>
  </div>
)}

{/* CHAPTER 3: SIMPLE LINEAR REGRESSION */}

{selectedChapter === "simple-linear" && (
  <article className="max-w-4xl space-y-12">

    {/* 3.1 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.1 Introduction to Simple Linear Regression
      </h3>

      <p className="leading-8 text-[#526174]">
        Simple linear regression is a statistical method used to
        describe and estimate the relationship between two
        quantitative variables. It examines how the expected
        value of a response variable changes with a single
        explanatory variable.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        For example, a researcher may investigate whether age
        is associated with systolic blood pressure. The objective
        is to understand how blood pressure changes, on average,
        as age increases.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The model assumes that the expected response can be
        represented by a straight-line relationship with the
        explanatory variable.
      </p>

      <MathEquation
        equation={String.raw`Y_i=\beta_0+\beta_1X_i+\varepsilon_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This is the fundamental simple linear regression model.
        It contains an intercept, a slope coefficient, an
        explanatory variable, and a random error term.
      </p>
    </section>

    {/* 3.2 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.2 The Population Regression Function
      </h3>

      <p className="leading-8 text-[#526174]">
        The population regression function (PRF) describes
        the expected value of the response variable given
        a particular value of the explanatory variable.
      </p>

      <MathEquation
        equation={String.raw`E(Y_i\mid X_i)=\beta_0+\beta_1X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The conditional expectation represents the average
        response among observations having the same value
        of X, under the specified population model.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        Consider the following hypothetical relationship
        between age and systolic blood pressure:
      </p>

      <MathEquation
        equation={String.raw`E(Y_i\mid X_i)=100+0.8X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This model suggests that the expected systolic blood
        pressure increases by 0.8 mmHg for every additional
        year of age.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The intercept of 100 represents the expected blood
        pressure when age equals zero. Although this may
        have limited practical meaning in this example,
        it is mathematically part of the model.
      </p>
    </section>

    {/* 3.3 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.3 The Intercept and Slope Coefficients
      </h3>

      <p className="leading-8 text-[#526174]">
        Two unknown population parameters determine the
        position and direction of the simple regression line.
      </p>

      <h4 className="mb-3 mt-6 font-semibold text-[#263B53]">
        The Intercept: β₀
      </h4>

      <p className="leading-8 text-[#526174]">
        The intercept represents the expected value of Y
        when X equals zero.
      </p>

      <MathEquation
        equation={String.raw`\beta_0=E(Y\mid X=0)`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The interpretation of the intercept depends on
        whether zero is a meaningful value of the explanatory
        variable and whether it lies within the relevant
        range of the data.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        The Slope: β₁
      </h4>

      <p className="leading-8 text-[#526174]">
        The slope measures the expected change in the
        response variable associated with a one-unit
        increase in the explanatory variable.
      </p>

      <MathEquation
        equation={String.raw`\beta_1=\frac{\Delta E(Y\mid X)}{\Delta X}`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        A positive slope indicates an increasing relationship,
        while a negative slope indicates a decreasing
        relationship. A zero slope indicates no linear
        change in the conditional mean across values of X.
      </p>

      <div className="mt-6 space-y-4">
        <div className="border-l-2 border-[#9A7545] pl-5">
          <p className="font-semibold text-[#263B53]">
            Positive slope
          </p>
          <p className="mt-2 leading-7 text-[#526174]">
            As X increases, the expected value of Y increases.
          </p>
        </div>

        <div className="border-l-2 border-[#9A7545] pl-5">
          <p className="font-semibold text-[#263B53]">
            Negative slope
          </p>
          <p className="mt-2 leading-7 text-[#526174]">
            As X increases, the expected value of Y decreases.
          </p>
        </div>

        <div className="border-l-2 border-[#9A7545] pl-5">
          <p className="font-semibold text-[#263B53]">
            Zero slope
          </p>
          <p className="mt-2 leading-7 text-[#526174]">
            The conditional mean does not change linearly
            with X.
          </p>
        </div>
      </div>
    </section>

    {/* 3.4 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.4 The Random Error Term
      </h3>

      <p className="leading-8 text-[#526174]">
        A straight line cannot perfectly describe every
        observed response. Individuals with the same age,
        for example, may have different blood pressure
        measurements.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The random error term accounts for the difference
        between an individual's observed response and
        the population conditional mean.
      </p>

      <MathEquation
        equation={String.raw`\varepsilon_i=Y_i-E(Y_i\mid X_i)`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Therefore, the regression model can be written as:
      </p>

      <MathEquation
        equation={String.raw`Y_i=\beta_0+\beta_1X_i+\varepsilon_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The error term may reflect unmeasured factors,
        individual differences, measurement errors, and
        random variation not explained by the model.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        It is important to distinguish the random error
        from the residual. The error is part of the
        population model and is generally unobservable.
        A residual is calculated after estimating the
        regression model from sample data.
      </p>
    </section>

    {/* 3.5 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.5 The Sample Regression Function
      </h3>

      <p className="leading-8 text-[#526174]">
        In practice, researchers do not observe the entire
        population. Instead, they collect a sample and use
        the observed data to estimate the unknown population
        coefficients.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The estimated regression equation is called the
        sample regression function (SRF).
      </p>

      <MathEquation
        equation={String.raw`\widehat{Y}_i=\widehat{\beta}_0+\widehat{\beta}_1X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Here, beta zero with a hat is the estimated intercept,
        beta one with a hat is the estimated slope, and
        Y with a hat represents the fitted value.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        For example, suppose a sample produces the following
        estimated regression equation:
      </p>

      <MathEquation
        equation={String.raw`\widehat{Y}_i=102+0.75X_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        For an individual aged 40 years, the predicted
        systolic blood pressure is:
      </p>

      <MathEquation
        equation={String.raw`\widehat{Y}=102+0.75(40)=132`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The predicted value is 132 mmHg. This is an estimated
        conditional mean, not a guarantee that every
        40-year-old individual will have that blood pressure.
      </p>
    </section>

    {/* 3.6 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.6 Observed Values, Fitted Values, and Residuals
      </h3>

      <p className="leading-8 text-[#526174]">
        Regression analysis distinguishes between three
        important quantities: the observed response,
        the fitted response, and the residual.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The observed response is the actual value recorded
        in the dataset. The fitted response is the value
        predicted by the estimated regression equation.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The residual is the difference between the observed
        and fitted responses.
      </p>

      <MathEquation
        equation={String.raw`e_i=Y_i-\widehat{Y}_i`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Consider an individual whose observed blood pressure
        is 138 mmHg and whose predicted value is 132 mmHg.
      </p>

      <MathEquation
        equation={String.raw`e_i=138-132=6`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        The positive residual indicates that the observed
        blood pressure is six units higher than the fitted
        value.
      </p>

      <div className="mt-8 border border-[#E5E3DC] bg-white p-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7545]">
          Important Distinction
        </p>

        <div className="space-y-4 text-sm leading-7 text-[#526174]">
          <p>
            <strong className="text-[#263B53]">Observed value:</strong>{" "}
            The actual measurement in the dataset.
          </p>
          <p>
            <strong className="text-[#263B53]">Fitted value:</strong>{" "}
            The prediction from the estimated regression equation.
          </p>
          <p>
            <strong className="text-[#263B53]">Residual:</strong>{" "}
            The difference between the observed and fitted values.
          </p>
        </div>
      </div>
    </section>

    {/* 3.7 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.7 The Geometry of a Regression Line
      </h3>

      <p className="leading-8 text-[#526174]">
        Geometrically, simple linear regression represents
        a straight line on a two-dimensional coordinate
        system. The horizontal axis represents X, and
        the vertical axis represents the expected value
        of Y.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The intercept determines where the line crosses
        the vertical axis. The slope determines its
        direction and steepness.
      </p>

      <MathEquation
        equation={String.raw`\widehat{Y}=\widehat{\beta}_0+\widehat{\beta}_1X`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Each observation can be represented as a point
        on the scatterplot. The vertical distance between
        an observed point and the fitted regression line
        corresponds to its residual.
      </p>

      <p className="mt-5 leading-8 text-[#526174]">
        The regression line summarizes the estimated
        linear relationship. It does not necessarily
        pass through every observed point.
      </p>
    </section>

    {/* 3.8 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.8 Expected Value and Error Assumptions
      </h3>

      <p className="leading-8 text-[#526174]">
        The simple linear regression model is often studied
        under a set of assumptions about its random error
        term. These assumptions help establish the
        statistical properties of regression estimators.
      </p>

      <h4 className="mb-3 mt-6 font-semibold text-[#263B53]">
        Zero Conditional Mean
      </h4>

      <MathEquation
        equation={String.raw`E(\varepsilon_i\mid X_i)=0`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This assumption states that the expected error
        is zero for every value of the explanatory
        variable. It is important for interpreting the
        regression function as the conditional mean.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Constant Variance
      </h4>

      <MathEquation
        equation={String.raw`\operatorname{Var}(\varepsilon_i\mid X_i)=\sigma^2`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        This assumption is known as homoscedasticity.
        It states that the conditional variance of the
        errors is constant across values of X.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Independence
      </h4>

      <p className="leading-8 text-[#526174]">
        Many standard regression results rely on
        observations having independent errors. This
        assumption may be inappropriate for repeated
        measurements, clustered surveys, or time-series
        observations.
      </p>

      <h4 className="mb-3 mt-8 font-semibold text-[#263B53]">
        Normality
      </h4>

      <MathEquation
        equation={String.raw`\varepsilon_i\mid X_i\sim N(0,\sigma^2)`}
      />

      <p className="mt-5 leading-8 text-[#526174]">
        Normality is commonly introduced when deriving
        exact small-sample inference results under the
        classical model. It is not required for the
        basic definition of the regression line or for
        ordinary least squares estimation itself.
      </p>
    </section>

    {/* 3.9 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.9 Interpretation and Limitations
      </h3>

      <p className="leading-8 text-[#526174]">
        Simple linear regression is useful because it
        provides an interpretable description of the
        relationship between two variables. However,
        its simplicity also creates limitations.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <h4 className="mb-2 font-semibold text-[#263B53]">
            Only One Explanatory Variable
          </h4>
          <p className="leading-8 text-[#526174]">
            The model includes only one explanatory
            variable. In real-world applications, outcomes
            are often influenced by many factors.
          </p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold text-[#263B53]">
            Linear Relationship
          </h4>
          <p className="leading-8 text-[#526174]">
            The conditional mean is assumed to follow a
            straight-line relationship with X. This may
            not adequately describe nonlinear patterns.
          </p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold text-[#263B53]">
            Extrapolation
          </h4>
          <p className="leading-8 text-[#526174]">
            Predictions outside the observed range of
            explanatory values can be unreliable.
          </p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold text-[#263B53]">
            Association Is Not Causation
          </h4>
          <p className="leading-8 text-[#526174]">
            A regression coefficient describes a model-based
            association. Without appropriate research design
            and assumptions, it should not automatically
            be interpreted as a causal effect.
          </p>
        </div>
      </div>
    </section>

    {/* 3.10 */}

    <section>
      <h3 className="mb-5 font-serif text-2xl">
        3.10 Chapter Summary
      </h3>

      <p className="leading-8 text-[#526174]">
        Simple linear regression provides the foundation
        for understanding more advanced regression
        methodologies.
      </p>

      <ul className="mt-6 list-disc space-y-3 pl-6 leading-8 text-[#526174]">
        <li>
          The model describes the relationship between
          one response and one explanatory variable.
        </li>
        <li>
          The population regression function describes
          the conditional expected response.
        </li>
        <li>
          The intercept represents the expected response
          when the explanatory variable is zero.
        </li>
        <li>
          The slope represents the expected change in
          the response for a one-unit increase in X.
        </li>
        <li>
          The sample regression function estimates
          unknown population coefficients.
        </li>
        <li>
          Fitted values are predictions from the
          estimated model.
        </li>
        <li>
          Residuals are differences between observed
          and fitted responses.
        </li>
        <li>
          Regression assumptions are important for
          statistical inference and interpretation.
        </li>
      </ul>
    </section>

  </article>
)}


            {/* CHAPTER NAVIGATION */}

            <div className="mt-16 flex flex-col gap-4 border-t border-[#DAD8CF] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={goToTop}
                className="border border-[#DAD8CF] px-7 py-4 text-sm font-medium transition hover:border-[#9A7545] hover:bg-[#F1F0EA]"
              >
                ↑ Back to Top
              </button>

              <button
                onClick={goToNextChapter}
                disabled={currentIndex === chapters.length - 1}
                className="bg-[#172B43] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#9A7545] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Chapter →
              </button>
            </div>
          </section>
        )}
      </div>

      {/* FOOTER */}

      <footer className="mt-20 border-t border-[#DAD8CF]">
        <div className="mx-auto max-w-6xl px-6 py-8 md:px-10">
          <p className="text-xs tracking-wide text-[#7B8490]">
            Bangladesh Health Intelligence · Understanding health through
            statistical evidence.
          </p>
        </div>
      </footer>
    </main>
  );
}
