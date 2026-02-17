import Link from "next/link";

import { getActiveMockQuestion } from "@/lib/api/client";

const questionStates = [
  "current",
  "attempted",
  "review",
  "unattempted",
  "unattempted",
  "attempted",
  "review",
  "attempted",
  "unattempted",
  "attempted",
  "unattempted",
  "unattempted",
  "attempted",
  "attempted",
  "current",
  "unattempted",
  "review",
  "attempted",
  "unattempted",
  "unattempted",
  "attempted",
  "unattempted",
  "review",
  "attempted",
];

function stateClass(value: string): string {
  if (value === "attempted") {
    return "bg-green-100 text-green-700";
  }
  if (value === "review") {
    return "bg-violet-100 text-violet-700";
  }
  if (value === "current") {
    return "bg-cat-yellow text-cat-black";
  }
  return "bg-cat-white text-zinc-700";
}

export default async function MockTestPage() {
  const question = await getActiveMockQuestion();

  return (
    <div className="grid-canvas min-h-screen text-cat-black">
      <div className="mx-auto min-h-screen max-w-[1400px] border-x-[3px] border-cat-black bg-cat-canvas">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-cat-black bg-cat-white px-5 py-4 md:px-8">
          <div>
            <p className="mono text-xs uppercase text-zinc-600">CAT Mock Arena</p>
            <h1 className="text-4xl font-black md:text-5xl">VARC Timed Session</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="brutal-panel bg-cat-black px-4 py-2">
              <p className="mono text-2xl font-bold text-cat-yellow">34:12</p>
            </div>
            <Link href="/dashboard" className="brutal-button btn-white">
              Back to Dashboard
            </Link>
          </div>
        </header>

        <main className="grid gap-6 p-4 md:p-6 xl:grid-cols-[1.7fr_0.8fr]">
          <section className="space-y-6">
            <article className="brutal-shell p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="tag bg-cat-yellow">Question {question.index}</p>
                <p className="mono text-base text-zinc-600">
                  14 / {question.totalQuestions} solved
                </p>
              </div>

              <div className="mt-4 h-4 border-[3px] border-cat-black bg-zinc-100 p-0.5">
                <div className="h-full w-[58%] bg-cat-blue" />
              </div>
            </article>

            <div className="grid gap-6 lg:grid-cols-2">
              <article className="brutal-shell p-5">
                <p className="mono text-xs uppercase text-zinc-600">Passage</p>
                <div className="mono mt-4 space-y-4 text-sm leading-relaxed">
                  <p>
                    Consistency in CAT preparation is less about occasional long
                    sessions and more about repeatable systems. Learners who close
                    the loop between attempt, explanation, and retrial reduce
                    variance under timed pressure.
                  </p>
                  <p>
                    High performers do not merely solve more questions. They solve
                    with feedback awareness and preserve decision speed.
                  </p>
                </div>
              </article>

              <article className="brutal-shell p-5">
                <p className="mono text-xs uppercase text-zinc-600">Prompt</p>
                <h2 className="mt-3 text-3xl font-black leading-tight">
                  {question.prompt}
                </h2>
                <div className="mt-5 space-y-3">
                  {question.options.map((option) => {
                    const selected = option.id === question.selectedOptionId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`brutal-panel w-full px-3 py-3 text-left text-base font-semibold transition ${
                          selected ? "bg-cat-blue text-white" : "hover:bg-zinc-100"
                        }`}
                      >
                        <span className="mono mr-2 text-sm">[{option.label}]</span>
                        {option.text}
                      </button>
                    );
                  })}
                </div>
              </article>
            </div>

            <article className="brutal-shell p-5">
              <div className="flex flex-wrap justify-end gap-3">
                <button type="button" className="brutal-button btn-white">
                  Clear Response
                </button>
                <button type="button" className="brutal-button btn-yellow">
                  Mark for Review
                </button>
                <button type="button" className="brutal-button btn-blue">
                  Save and Next
                </button>
              </div>
            </article>
          </section>

          <aside className="space-y-6">
            <article className="brutal-shell p-5">
              <p className="text-2xl font-black">Question Palette</p>
              <div className="mt-4 grid grid-cols-6 gap-2">
                {questionStates.map((state, index) => (
                  <button
                    key={`${state}-${index}`}
                    type="button"
                    className={`brutal-panel py-2 text-sm font-bold ${stateClass(state)}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              <div className="mt-5 space-y-2 text-sm">
                <p>
                  <span className="inline-block h-3 w-3 border border-cat-black bg-green-200" />{" "}
                  Attempted
                </p>
                <p>
                  <span className="inline-block h-3 w-3 border border-cat-black bg-violet-200" />{" "}
                  Marked for review
                </p>
                <p>
                  <span className="inline-block h-3 w-3 border border-cat-black bg-cat-yellow" />{" "}
                  Current
                </p>
              </div>
            </article>

            <article className="brutal-shell p-5">
              <p className="tag bg-cat-yellow">Performance Hint</p>
              <p className="mt-4 text-lg leading-relaxed text-zinc-700">
                Average time on similar questions is 1:45. Keep each decision
                under 90 seconds unless you mark it for review.
              </p>
            </article>

            <article className="brutal-shell p-5">
              <p className="text-2xl font-black">Section Switch</p>
              <div className="mt-4 space-y-3">
                <button type="button" className="brutal-button btn-blue w-full">
                  VARC (Active)
                </button>
                <button type="button" className="brutal-button btn-white w-full">
                  LRDI (Locked)
                </button>
                <button type="button" className="brutal-button btn-white w-full">
                  Quant (Locked)
                </button>
              </div>
              <button type="button" className="brutal-button btn-black mt-5 w-full">
                Submit Section
              </button>
            </article>
          </aside>
        </main>
      </div>
    </div>
  );
}

