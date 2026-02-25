"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { getExamSession } from "@/core/api/client";
import type { ExamQuestion, ExamSection, ExamSession } from "@/core/domain/models";
import { examSessionSnapshot } from "@/core/mock/data";
import {
  cloneSession,
  formatTime,
  getQuestionStatus,
  getSectionStats,
  normalizeSession,
  type PaletteStatus,
  type SectionStats,
  updateQuestionInSession,
} from "@/features/exam/session-utils";

type ExamPhase =
  | "intro_instructions"
  | "intro_declaration"
  | "exam"
  | "submit_section"
  | "submit_final"
  | "submitted";

export default function ExamPage() {
  const [phase, setPhase] = useState<ExamPhase>("intro_instructions");
  const [session, setSession] = useState<ExamSession | null>(() =>
    normalizeSession(cloneSession(examSessionSnapshot.session)),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [submittedSections, setSubmittedSections] = useState<ExamSection[]>([]);
  const [isPaletteCollapsed, setIsPaletteCollapsed] = useState(false);
  const [showStatusPopover, setShowStatusPopover] = useState(false);
  const [showInstructionModal, setShowInstructionModal] = useState(false);
  const [showQuestionPaperModal, setShowQuestionPaperModal] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorInput, setCalculatorInput] = useState("0");

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    void (async () => {
      try {
        const response = await getExamSession();
        if (!mounted) {
          return;
        }
        setSession(normalizeSession(response.session));
      } catch (error) {
        if (!mounted) {
          return;
        }
        console.error("Failed to load exam session", error);
        setSession((previous) => previous ?? normalizeSession(cloneSession(examSessionSnapshot.session)));
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (phase !== "exam") {
      return;
    }

    const timerId = window.setInterval(() => {
      setSession((previous) => {
        if (!previous) {
          return previous;
        }
        return {
          ...previous,
          timeLeftSeconds: Math.max(previous.timeLeftSeconds - 1, 0),
        };
      });
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [phase]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      setShowInstructionModal(false);
      setShowQuestionPaperModal(false);
      setShowCalculator(false);
      setShowStatusPopover(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeSection = useMemo(() => {
    if (!session) {
      return null;
    }
    return session.sections.find((section) => section.section === session.activeSection) ?? null;
  }, [session]);

  const activeQuestion = useMemo(() => {
    if (!activeSection || !session) {
      return null;
    }
    return activeSection.questions.find((question) => question.id === session.activeQuestionId) ?? null;
  }, [activeSection, session]);

  const activeQuestionIndex = useMemo(() => {
    if (!activeSection || !activeQuestion) {
      return -1;
    }
    return activeSection.questions.findIndex((question) => question.id === activeQuestion.id);
  }, [activeQuestion, activeSection]);

  const activeSectionStats = useMemo(() => {
    if (!activeSection) {
      return null;
    }
    return getSectionStats(activeSection.questions);
  }, [activeSection]);

  const isLastSection = useMemo(() => {
    if (!session) {
      return false;
    }
    const sectionIndex = session.sectionOrder.indexOf(session.activeSection);
    return sectionIndex === session.sectionOrder.length - 1;
  }, [session]);

  const canGoPrevious = activeQuestionIndex > 0;
  const canGoNext = activeSection ? activeQuestionIndex < activeSection.questions.length - 1 : false;

  const updateActiveQuestion = (updater: (question: ExamQuestion) => ExamQuestion) => {
    setSession((previous) => {
      if (!previous) {
        return previous;
      }
      return updateQuestionInSession(
        previous,
        previous.activeSection,
        previous.activeQuestionId,
        updater,
      );
    });
  };

  const moveToQuestionByOffset = (offset: number) => {
    if (!activeSection || !session) {
      return;
    }

    const nextIndex = activeQuestionIndex + offset;
    if (nextIndex < 0 || nextIndex >= activeSection.questions.length) {
      return;
    }

    const nextQuestion = activeSection.questions[nextIndex];
    setSession((previous) => {
      if (!previous) {
        return previous;
      }
      const withVisited = updateQuestionInSession(
        previous,
        previous.activeSection,
        nextQuestion.id,
        (question) => ({ ...question, visited: true }),
      );
      return {
        ...withVisited,
        activeQuestionId: nextQuestion.id,
      };
    });
  };

  const selectQuestion = (questionId: string) => {
    if (!session) {
      return;
    }

    setSession((previous) => {
      if (!previous) {
        return previous;
      }

      const withVisited = updateQuestionInSession(
        previous,
        previous.activeSection,
        questionId,
        (question) => ({ ...question, visited: true }),
      );
      return {
        ...withVisited,
        activeQuestionId: questionId,
      };
    });
  };

  const handleSaveAndNext = () => {
    if (!activeQuestion) {
      return;
    }

    updateActiveQuestion((question) => ({ ...question, visited: true }));
    if (canGoNext) {
      moveToQuestionByOffset(1);
    }
  };

  const handleMarkForReviewAndNext = () => {
    if (!activeQuestion) {
      return;
    }

    updateActiveQuestion((question) => ({
      ...question,
      visited: true,
      markedForReview: true,
    }));
    if (canGoNext) {
      moveToQuestionByOffset(1);
    }
  };

  const handleClearResponse = () => {
    updateActiveQuestion((question) => ({
      ...question,
      visited: true,
      selectedOptionId: null,
      titaAnswer: null,
      markedForReview: false,
    }));
  };

  const handleSectionSubmitOpen = () => {
    if (isLastSection) {
      setPhase("submit_final");
      return;
    }
    setPhase("submit_section");
  };

  const handleSectionSubmitConfirm = () => {
    if (!session) {
      return;
    }

    const currentSection = session.activeSection;
    if (!submittedSections.includes(currentSection)) {
      setSubmittedSections((previous) => [...previous, currentSection]);
    }

    const currentIndex = session.sectionOrder.indexOf(currentSection);
    const nextSection = session.sectionOrder[currentIndex + 1];

    if (!nextSection) {
      setPhase("submitted");
      return;
    }

    const nextSectionState = session.sections.find((section) => section.section === nextSection);
    const firstQuestion = nextSectionState?.questions[0]?.id;
    setSession({
      ...session,
      activeSection: nextSection,
      activeQuestionId: firstQuestion ?? session.activeQuestionId,
    });
    setShowCalculator(false);
    setPhase("exam");
  };

  const handleFinalSubmitConfirm = () => {
    if (!session) {
      return;
    }

    if (!submittedSections.includes(session.activeSection)) {
      setSubmittedSections((previous) => [...previous, session.activeSection]);
    }
    setPhase("submitted");
  };

  const handleCalculatorButton = (token: string) => {
    if (token === "C") {
      setCalculatorInput("0");
      return;
    }

    if (token === "back") {
      setCalculatorInput((previous) => (previous.length > 1 ? previous.slice(0, -1) : "0"));
      return;
    }

    if (token === "sqrt") {
      setCalculatorInput((previous) => {
        const value = Number(previous);
        if (Number.isNaN(value) || value < 0) {
          return "0";
        }
        return String(Math.sqrt(value));
      });
      return;
    }

    if (token === "=") {
      setCalculatorInput((previous) => {
        const expression = previous.replace(/x/g, "*");
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
          return "0";
        }

        try {
          const result = Function(`"use strict"; return (${expression});`)();
          return Number.isFinite(result) ? String(result) : "0";
        } catch {
          return "0";
        }
      });
      return;
    }

    setCalculatorInput((previous) => (previous === "0" ? token : `${previous}${token}`));
  };

  const handleTitaInput = (token: string) => {
    if (!activeQuestion || activeQuestion.type !== "tita") {
      return;
    }

    if (token === "back") {
      updateActiveQuestion((question) => {
        const currentValue = question.titaAnswer ?? "";
        return {
          ...question,
          visited: true,
          titaAnswer: currentValue.length > 0 ? currentValue.slice(0, -1) : "",
        };
      });
      return;
    }

    if (token === "clear") {
      updateActiveQuestion((question) => ({
        ...question,
        visited: true,
        titaAnswer: "",
      }));
      return;
    }

    updateActiveQuestion((question) => ({
      ...question,
      visited: true,
      titaAnswer: `${question.titaAnswer ?? ""}${token}`,
    }));
  };

  if (isLoading) {
    return (
      <div className="exam-root exam-loading">
        <div className="exam-loader">Loading exam interface...</div>
      </div>
    );
  }

  if (!session || !activeSection || !activeQuestion || !activeSectionStats) {
    return (
      <div className="exam-root exam-loading">
        <div className="exam-loader">Unable to load exam interface. Refresh to retry.</div>
      </div>
    );
  }

  const renderProfilePanel = (
    <aside className="exam-profile-panel">
      <div className="exam-profile-avatar-wrap">
        <Image
          src={session.candidateAvatarSrc}
          alt={`${session.candidateName} avatar`}
          width={112}
          height={112}
          className="exam-profile-avatar"
        />
      </div>
      <p className="exam-profile-name">{session.candidateName}</p>
    </aside>
  );

  const renderIntroInstructions = (
    <div className="exam-intro-main">
      <header className="exam-intro-header">Instructions</header>
      <section className="exam-intro-scroll">
        <p className="exam-intro-highlight">
          The number, type and pattern of questions, as well as sequence and timing of sections in the
          Mock Exam are only indicative and these are subject to variations from year to year as decided
          by the CAT authorities.
        </p>
        <h2>General Instructions:</h2>
        <ol>
          <li>
            To log in, enter your registration number and password following the instructions
            provided to you by the invigilator.
          </li>
          <li>
            The total duration of the test is 120 minutes. For PwD candidates, the total duration is
            160 minutes.
          </li>
          <li>
            The test has 3 (three) sections. The time allotted to each section is 40 minutes (53
            minutes and 20 seconds for PwD candidates). As soon as the candidate visits a section, the
            clock displayed as &quot;Time Left&quot; in the top right corner of the screen will start.
            On completion of 40 minutes, the clock will stop, the section will be locked, and answers
            in that section will be auto-submitted.
          </li>
          <li>
            For PwD candidates, the process is the same as above, except that each section can continue
            up to 53 minutes and 20 seconds and can also be submitted after completion of 40 minutes.
          </li>
          <li>
            The candidate&apos;s computer time will be synchronized with the server clock. The countdown
            timer at the top right indicates the remaining time for the current section.
          </li>
          <li>No candidate will be allowed to leave the test hall before 120 minutes.</li>
          <li>
            A writing pad will be provided for rough work and must be returned after the test.
          </li>
        </ol>
      </section>
      <footer className="exam-intro-footer">
        <button
          type="button"
          className="exam-btn exam-btn-light"
          onClick={() => setPhase("intro_declaration")}
        >
          Next
        </button>
      </footer>
    </div>
  );

  const renderIntroDeclaration = (
    <div className="exam-intro-main">
      <header className="exam-intro-header">Other Important Instructions</header>
      <section className="exam-intro-scroll">
        <h2>Section Specific Information:</h2>
        <ol>
          <li>The number of items on the test are as follows:</li>
        </ol>
        <table className="exam-intro-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>No. of Items</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Verbal Ability and Reading Comprehension (VARC)</td>
              <td>24</td>
            </tr>
            <tr>
              <td>Data Interpretation and Logical Reasoning (DILR)</td>
              <td>20</td>
            </tr>
            <tr>
              <td>Quantitative Ability (QA)</td>
              <td>22</td>
            </tr>
          </tbody>
        </table>
        <ol start={2}>
          <li>
            In the Data Interpretation and Logical Reasoning section, each problem is based on
            situations or scenarios and has either four or five sub-questions.
          </li>
          <li>
            For Reading Comprehension, each passage consists of a group of four sub-questions.
          </li>
        </ol>
      </section>
      <section className="exam-declaration-block">
        <label className="exam-declaration-head">
          <input
            type="checkbox"
            checked={declarationAccepted}
            onChange={(event) => setDeclarationAccepted(event.target.checked)}
          />
          <span>Declaration by the Candidate:</span>
        </label>
        <ul>
          <li>I have read and understood all the above instructions.</li>
          <li>
            I have also read and understood the instructions provided on the admit card and the CAT
            website and will follow them accordingly.
          </li>
          <li>
            I declare that I am not wearing/carrying/in possession of any electronic communication
            gadgets or any prohibited material in the examination hall.
          </li>
        </ul>
      </section>
      <footer className="exam-intro-footer exam-intro-footer-center">
        <button
          type="button"
          className="exam-btn exam-btn-muted"
          onClick={() => setPhase("intro_instructions")}
        >
          Previous
        </button>
        <button
          type="button"
          disabled={!declarationAccepted}
          className="exam-btn exam-btn-primary"
          onClick={() => setPhase("exam")}
        >
          I am ready to begin
        </button>
      </footer>
    </div>
  );

  const renderStatusBadge = (value: number, label: string, status: PaletteStatus) => (
    <div className={`exam-status-row exam-status-row-${status}`} key={label}>
      <span className={`exam-status-chip exam-status-chip-${status}`}>{value}</span>
      <span>{label}</span>
    </div>
  );

  const renderPaletteLegendItem = (
    value: number,
    label: string,
    status: PaletteStatus,
    variantClass?: string,
  ) => (
    <div
      role="listitem"
      className={`exam-status-row exam-status-row-${status}${variantClass ? ` ${variantClass}` : ""}`}
      key={`palette-${status}-${label}`}
    >
      <span className={`exam-status-chip exam-status-chip-${status}`}>{value}</span>
      <span>{label}</span>
    </div>
  );

  const isSummaryPhase = phase === "submit_section" || phase === "submit_final" || phase === "submitted";
  const summarySectionOrder = isSummaryPhase
    ? [session.activeSection, ...session.sectionOrder.filter((sectionId) => sectionId !== session.activeSection)]
    : session.sectionOrder;

  const referenceSummaryStats: Record<ExamSection, SectionStats> = {
    varc: { answered: 0, notAnswered: 1, notVisited: 23, marked: 0, answeredMarked: 0 },
    dilr: { answered: 0, notAnswered: 1, notVisited: 19, marked: 0, answeredMarked: 0 },
    qa: { answered: 0, notAnswered: 1, notVisited: 21, marked: 0, answeredMarked: 0 },
  };

  const renderExamBody = (
    <>
      <div className="exam-body-layout">
      <div className="exam-top-strip">
        <span className="exam-title">{session.examTitle}</span>
        {!isSummaryPhase ? (
          <div className="exam-top-actions">
            <button
              type="button"
              className="exam-link-btn"
              onClick={() => {
                setShowInstructionModal(true);
                setShowQuestionPaperModal(false);
              }}
            >
              <span className="exam-sprite exam-sprite-info-sm" aria-hidden />
              Instructions
            </button>
            <button
              type="button"
              className="exam-link-btn"
              onClick={() => {
                setShowQuestionPaperModal(true);
                setShowInstructionModal(false);
              }}
            >
              <span className="exam-sprite exam-sprite-questionpaper-sm" aria-hidden />
              Question Paper
            </button>
          </div>
        ) : null}
      </div>

      {!isSummaryPhase ? (
        <>
          <div className="exam-header-row">
            <div className="exam-section-tabs">
              {session.sectionOrder.map((sectionId) => {
                const section = session.sections.find((entry) => entry.section === sectionId);
                const isActive = sectionId === session.activeSection;
                const disabled = !isActive;
                return (
                  <button
                    type="button"
                    key={sectionId}
                    disabled={disabled}
                    className={`exam-section-tab ${isActive ? "active" : ""}`}
                  >
                    {section?.label ?? sectionId.toUpperCase()}
                    <span
                      className="exam-info-dot"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setShowStatusPopover((previous) => !previous);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setShowStatusPopover((previous) => !previous);
                        }
                      }}
                    >
                      <span className="exam-sprite exam-sprite-tab-info" aria-hidden />
                    </span>
                  </button>
                );
              })}
              {showStatusPopover && (
                <div className="exam-status-popover">
                  <h4>{activeSection.label}</h4>
                  {renderStatusBadge(activeSectionStats.answered, "Answered", "answered")}
                  {renderStatusBadge(activeSectionStats.notAnswered, "Not Answered", "not_answered")}
                  {renderStatusBadge(activeSectionStats.notVisited, "Not Visited", "not_visited")}
                  {renderStatusBadge(activeSectionStats.marked, "Marked for Review", "marked")}
                  {renderStatusBadge(
                    activeSectionStats.answeredMarked,
                    "Answered & Marked",
                    "answered_marked",
                  )}
                </div>
              )}
            </div>
            <div className="exam-head-right">
              <button
                type="button"
                className="exam-calculator-trigger"
                onClick={() => setShowCalculator((previous) => !previous)}
                title="Calculator"
                aria-label="Calculator"
              >
                <span className="exam-sprite exam-sprite-calculator" aria-hidden />
                <span className="exam-calculator-tooltip" aria-hidden>
                  Calculator
                </span>
              </button>
              <aside className="exam-profile-panel exam-profile-panel-exam">
                <div className="exam-profile-avatar-wrap">
                  <Image
                    src={session.candidateAvatarSrc}
                    alt={`${session.candidateName} avatar`}
                    width={112}
                    height={112}
                    className="exam-profile-avatar"
                  />
                </div>
                <p className="exam-profile-name">{session.candidateName}</p>
              </aside>
            </div>
          </div>

          <div className="exam-mid-row">
            <p>Sections</p>
            <p className="exam-time-label">Time Left : {formatTime(session.timeLeftSeconds)}</p>
          </div>

          <div className="exam-mid-row exam-mid-row-current">
            <div className="exam-current-section-pill">
              <span>{activeSection.label}</span>
              <span className="exam-info-dot exam-sprite exam-sprite-tab-info" aria-hidden />
            </div>
          </div>

          <div className={`exam-mid-row-marking ${isPaletteCollapsed ? "palette-collapsed" : ""}`}>
            <p className="exam-marking-rule">
              Marks for correct answer: <span>{activeQuestion.marksForCorrect}</span> | Negative Marks:
              <span>{activeQuestion.negativeMarks}</span>
            </p>
          </div>
        </>
      ) : (
        <div className="exam-summary-head-row">
          <div className="exam-summary-head-spacer" />
          <aside className="exam-profile-panel exam-profile-panel-exam">
            <div className="exam-profile-avatar-wrap">
              <Image
                src={session.candidateAvatarSrc}
                alt={`${session.candidateName} avatar`}
                width={112}
                height={112}
                className="exam-profile-avatar"
              />
            </div>
            <p className="exam-profile-name">{session.candidateName}</p>
          </aside>
        </div>
      )}

      {isSummaryPhase ? (
        <section className="exam-summary-view">
          <h2>Exam Summary</h2>
          {summarySectionOrder.map((sectionId) => {
              const section = session.sections.find((entry) => entry.section === sectionId);
              if (!section) {
                return null;
              }

              const stats = referenceSummaryStats[section.section];
              const isCurrent = section.section === session.activeSection;
              const isAlreadySubmitted = submittedSections.includes(section.section);
              if (!isCurrent && phase === "submit_section" && !isAlreadySubmitted) {
                return (
                  <p key={`${section.section}-yet`} className="exam-summary-note">
                    <strong>{section.label}</strong> : ( Yet to attempt )
                  </p>
                );
              }

              return (
                <div key={section.section} className="exam-summary-table-wrap">
                  <p className="exam-summary-note">
                    <strong>{section.label}</strong> : (
                    {isCurrent
                      ? " Current Group "
                      : " Attempted Group ; View not allowed; Edit not allowed"}
                    )
                  </p>
                  <table className="exam-summary-table">
                    <thead>
                      <tr>
                        <th>Section Name</th>
                        <th>No. of Questions</th>
                        <th>Answered</th>
                        <th>Not Answered</th>
                        <th>Marked for Review</th>
                        <th>Answered & Marked for Review</th>
                        <th>Not Visited</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{section.label}</td>
                        <td>{section.totalQuestions}</td>
                        <td>{stats.answered}</td>
                        <td>{stats.notAnswered}</td>
                        <td>{stats.marked}</td>
                        <td>{stats.answeredMarked}</td>
                        <td>{stats.notVisited}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              );
            })}

          {phase !== "submitted" ? (
            <footer className="exam-summary-footer">
              <p>
                Are you sure to submit this Group? Click <strong>Yes</strong> to proceed; Click{" "}
                <strong>No</strong> to go back.
              </p>
              <p>Once the Group is submitted, you cannot revisit and edit your responses.</p>
              <div className="exam-summary-actions">
                <button
                  type="button"
                  className="exam-btn exam-btn-light"
                  onClick={phase === "submit_final" ? handleFinalSubmitConfirm : handleSectionSubmitConfirm}
                >
                  Yes
                </button>
                <button type="button" className="exam-btn exam-btn-light" onClick={() => setPhase("exam")}>
                  No
                </button>
              </div>
            </footer>
          ) : (
            <footer className="exam-summary-footer">
              <p className="exam-complete">Your CAT attempt has been submitted successfully.</p>
            </footer>
          )}
        </section>
      ) : (
        <>
          <div className="exam-workspace">
            <section className="exam-question-space">
              <div className="exam-question-card">
                <h3>Question No. {activeQuestion.index}</h3>
                {activeQuestion.type === "tita" ? (
                  <div className="exam-tita-layout">
                    <p>{activeQuestion.prompt}</p>
                    <ol>
                      <li>
                        In the central nervous systems of other animal species, comprehensive
                        regeneration has not yet been proven beyond doubt.
                      </li>
                      <li>
                        Biologists discovered rapid regeneration of injured neurons and their function
                        in the central nervous system of zebrafish.
                      </li>
                      <li>
                        They studied the Mauthner cells, solely responsible for escape behaviour of the
                        fish, and previously regarded as incapable of regeneration.
                      </li>
                      <li>However, their ability to regenerate depends on the location of the injury.</li>
                    </ol>
                    <div className="exam-tita-pad-wrap">
                      <input
                        type="text"
                        readOnly
                        value={activeQuestion.titaAnswer ?? ""}
                        className="exam-tita-input"
                      />
                      <div className="exam-tita-pad">
                        <button type="button" onClick={() => handleTitaInput("back")}>
                          Backspace
                        </button>
                        {[
                          "7",
                          "8",
                          "9",
                          "4",
                          "5",
                          "6",
                          "1",
                          "2",
                          "3",
                          "0",
                          ".",
                          "-",
                        ].map((entry) => (
                          <button key={entry} type="button" onClick={() => handleTitaInput(entry)}>
                            {entry}
                          </button>
                        ))}
                        <button type="button" onClick={() => handleTitaInput("clear")}>
                          Clear All
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={`exam-mcq-layout ${activeQuestion.passage ? "with-passage" : ""}`}>
                    {activeQuestion.passage ? (
                      <article className="exam-passage-pane">
                        <p>
                          The passage below is accompanied by a set of questions. Choose the best
                          answer to each question.
                        </p>
                        {activeQuestion.passage.map((paragraph, index) => (
                          <p key={`${paragraph.slice(0, 12)}-${index}`}>{paragraph}</p>
                        ))}
                      </article>
                    ) : null}
                    <article className="exam-option-pane">
                      <p className="exam-option-prompt">{activeQuestion.prompt}</p>
                      <div className="exam-options">
                        {(activeQuestion.options ?? []).map((option) => {
                          const selected = option.id === activeQuestion.selectedOptionId;
                          return (
                            <button
                              type="button"
                              key={option.id}
                              className={`exam-option ${selected ? "selected" : ""}`}
                              onClick={() =>
                                updateActiveQuestion((question) => ({
                                  ...question,
                                  visited: true,
                                  selectedOptionId: option.id,
                                  titaAnswer: null,
                                }))
                              }
                            >
                              <span className="exam-radio" aria-hidden />
                              <span className="exam-option-text">
                                {option.text}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </article>
                  </div>
                )}
              </div>
            </section>

            <button
              type="button"
              className="exam-palette-toggle"
              onClick={() => setIsPaletteCollapsed((previous) => !previous)}
              aria-label={isPaletteCollapsed ? "Expand question palette" : "Collapse question palette"}
              data-arrow={isPaletteCollapsed ? "<" : ">"}
            >
              {isPaletteCollapsed ? "<" : ">"}
            </button>

            {!isPaletteCollapsed ? (
              <aside className="exam-palette-pane">
                <div className="exam-palette-legend" role="complementary" aria-label="question status legend">
                  <div className="exam-palette-legend-list" role="list">
                    {renderPaletteLegendItem(
                      activeSectionStats.answered,
                      "Answered",
                      "answered",
                      "exam-status-row-legend-left",
                    )}
                    {renderPaletteLegendItem(
                      activeSectionStats.notAnswered,
                      "Not Answered",
                      "not_answered",
                    )}
                    <div className="exam-status-clear" aria-hidden />
                    {renderPaletteLegendItem(
                      activeSectionStats.notVisited,
                      "Not Visited",
                      "not_visited",
                      "exam-status-row-legend-left",
                    )}
                    {renderPaletteLegendItem(
                      activeSectionStats.marked,
                      "Marked for Review",
                      "marked",
                    )}
                    <div className="exam-status-clear" aria-hidden />
                    {renderPaletteLegendItem(
                      activeSectionStats.answeredMarked,
                      "Answered & Marked for Review (will also be evaluated)",
                      "answered_marked",
                      "exam-status-row-legend-full",
                    )}
                  </div>
                </div>
                <div className="exam-palette-head">{activeSection.label}</div>
                <p className="exam-palette-subhead">Choose a Question</p>
                <div className="exam-palette-grid">
                  {activeSection.questions.map((question) => {
                    const status = getQuestionStatus(question);
                    const isCurrent = question.id === session.activeQuestionId;
                    return (
                      <button
                        type="button"
                        key={question.id}
                        onClick={() => selectQuestion(question.id)}
                        className={`exam-palette-item exam-palette-${status} ${isCurrent ? "current" : ""}`}
                      >
                        {question.index}
                        {status === "answered_marked" ? <span className="exam-badge-dot" aria-hidden /> : null}
                      </button>
                    );
                  })}
                </div>
              </aside>
            ) : null}
          </div>

          <footer className={`exam-action-footer ${isPaletteCollapsed ? "palette-collapsed" : ""}`}>
            <div className="exam-action-main">
              <div className="exam-left-actions">
                <button type="button" className="exam-btn exam-btn-muted" onClick={handleMarkForReviewAndNext}>
                  Mark for Review & Next
                </button>
                <button type="button" className="exam-btn exam-btn-muted" onClick={handleClearResponse}>
                  Clear Response
                </button>
              </div>
              <div className="exam-right-actions">
                <button
                  type="button"
                  className="exam-btn exam-btn-light"
                  onClick={() => moveToQuestionByOffset(-1)}
                  disabled={!canGoPrevious}
                >
                  Previous
                </button>
                <button type="button" className="exam-btn exam-btn-primary" onClick={handleSaveAndNext}>
                  Save & Next
                </button>
                {isPaletteCollapsed ? (
                  <button
                    type="button"
                    className="exam-btn exam-btn-primary exam-submit-inline"
                    onClick={handleSectionSubmitOpen}
                  >
                    Submit
                  </button>
                ) : null}
              </div>
            </div>
            {!isPaletteCollapsed ? (
              <div className="exam-footer-submit-pane">
                <button
                  type="button"
                  className="exam-btn exam-btn-primary exam-submit-btn-footer"
                  onClick={handleSectionSubmitOpen}
                >
                  Submit
                </button>
              </div>
            ) : null}
          </footer>
        </>
      )}
      </div>

      {showCalculator ? (
        <div className="exam-calculator-window" role="dialog" aria-label="Calculator">
          <div className="exam-calculator-head">
            <p>Normal Calculator</p>
            <button type="button" onClick={() => setShowCalculator(false)}>
              x
            </button>
          </div>
          <div className="exam-calculator-display">{calculatorInput}</div>
          <div className="exam-calculator-grid">
            {[
              "MC",
              "MR",
              "MS",
              "M+",
              "M-",
              "back",
              "C",
              "+/-",
              "sqrt",
              "7",
              "8",
              "9",
              "/",
              "%",
              "4",
              "5",
              "6",
              "*",
              "1/x",
              "1",
              "2",
              "3",
              "-",
              "=",
              "0",
              ".",
              "+",
            ].map((entry) => (
              <button
                type="button"
                key={entry}
                onClick={() => handleCalculatorButton(entry)}
                className={entry === "=" ? "equals" : ""}
              >
                {entry === "back" ? "<-" : entry}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {showInstructionModal ? (
        <div className="exam-modal-backdrop" role="dialog" aria-modal>
          <div className="exam-modal">
            <header>
              <p>Instructions</p>
              <button type="button" onClick={() => setShowInstructionModal(false)}>
                Close
              </button>
            </header>
            <section>
              <p className="exam-modal-warning">
                Note that the timer is ticking while you read the instructions. Close this page to
                return to answering the questions.
              </p>
              <h3>Instructions</h3>
              <ol>
                <li>Total duration of examination is 120 minutes.</li>
                <li>
                  The Question Palette displayed on the right side of the screen will show the status
                  of each question.
                </li>
                <li>Answered and Marked for Review questions will also be considered for evaluation.</li>
                <li>The marked for review status indicates that you want to revisit that question.</li>
                <li>Use the right side arrows to collapse/expand the question palette.</li>
              </ol>
            </section>
          </div>
        </div>
      ) : null}

      {showQuestionPaperModal ? (
        <div className="exam-modal-backdrop" role="dialog" aria-modal>
          <div className="exam-modal">
            <header>
              <p>Question Paper</p>
              <button type="button" onClick={() => setShowQuestionPaperModal(false)}>
                Close
              </button>
            </header>
            <section>
              <p className="exam-modal-warning">
                Note that the timer is ticking while you read the instructions. Close this page to
                return to answering the questions.
              </p>
              <h3>{activeSection.label}</h3>
              {activeSection.questions.slice(0, 4).map((question) => (
                <article key={`paper-${question.id}`} className="exam-paper-row">
                  <p>
                    <strong>Q.{question.index})</strong> {question.prompt}
                  </p>
                  <p className="exam-paper-marks">
                    Marks for correct answer: {question.marksForCorrect} ; Negative Marks:{" "}
                    {question.negativeMarks}
                  </p>
                </article>
              ))}
            </section>
          </div>
        </div>
      ) : null}
    </>
  );

  return (
    <div className="exam-root">
      <div className="exam-shell">
        {phase === "intro_instructions" || phase === "intro_declaration" ? (
          <div className="exam-intro-layout">
            {phase === "intro_instructions" ? renderIntroInstructions : renderIntroDeclaration}
            {renderProfilePanel}
          </div>
        ) : (
          renderExamBody
        )}
        <div className="exam-version-bar">Version : 17.07.00</div>
      </div>
    </div>
  );
}
