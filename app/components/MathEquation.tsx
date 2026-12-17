
"use client";

import { MathJax, MathJaxContext } from "better-react-mathjax";

type MathEquationProps = {
  equation: string;
  inline?: boolean;
};

const config = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
  },
};

export default function MathEquation({
  equation,
  inline = false,
}: MathEquationProps) {
  return (
    <MathJaxContext config={config}>
      <div className="my-8 overflow-x-auto border border-[#DAD8CF] bg-[#F1F0EA] p-6 text-center text-xl">
        <MathJax dynamic>
          {inline
            ? `\\(${equation}\\)`
            : `\\[${equation}\\]`}
        </MathJax>
      </div>
    </MathJaxContext>
  );
}
