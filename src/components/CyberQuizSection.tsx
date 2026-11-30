import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';
import { CYBER_QUIZ_QUESTIONS } from '../data/cybersecurityContent';

export function CyberQuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = CYBER_QUIZ_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCorrectCurrent = chosenOption === currentQuestion.correctIndex;

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalCorrect = CYBER_QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx
    }));
  };

  const handleNext = () => {
    if (currentIdx < CYBER_QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  return (
    <section
      id="cyber-quiz"
      aria-labelledby="cyber-quiz-heading"
      className="border-b border-slate-200 bg-white py-20 hc-surface"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 hc-muted">
              Interactive Assessment · Client-Side Only
            </p>
            <h2
              id="cyber-quiz-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Cybersecurity Awareness &amp; Ethical Judgment Quiz
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 hc-muted">
              Test your skills across phishing detection, passphrase security, identity protection,
              and ethical digital conduct. Answers stay strictly in temporary browser memory.
            </p>
          </div>

          <div className="shrink-0 text-left lg:text-right">
            <p className="font-mono text-xs text-slate-500 hc-muted">Session Progress</p>
            <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {answeredCount} / {CYBER_QUIZ_QUESTIONS.length} Answered
            </p>
          </div>
        </div>

        {!showSummary ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 hc-subtle-bg">
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-slate-600 hc-muted">
                <span>
                  Question{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {currentIdx + 1}
                  </span>{' '}
                  of{' '}
                  <span className="font-mono tabular-nums">{CYBER_QUIZ_QUESTIONS.length}</span>
                </span>
                <span>{currentQuestion.domain}</span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className="h-full bg-emerald-700 transition-transform duration-200"
                  style={{
                    transform: `translateX(-${
                      100 - ((currentIdx + 1) / CYBER_QUIZ_QUESTIONS.length) * 100
                    }%)`
                  }}
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 hc-surface">
              <p className="text-xs font-semibold text-slate-500 hc-muted">Scenario</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 hc-muted">
                {currentQuestion.scenario}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
                {currentQuestion.options.map((option, idx) => {
                  const isChosen = chosenOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;

                  let optionStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-emerald-700/40 hover:bg-emerald-50/40';
                  if (hasAnsweredCurrent) {
                    if (isCorrectOption) {
                      optionStyle = 'border-emerald-700 bg-emerald-50 text-slate-900';
                    } else if (isChosen && !isCorrectOption) {
                      optionStyle = 'border-red-700 bg-red-50 text-slate-900';
                    } else {
                      optionStyle = 'border-slate-200 bg-slate-50 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isChosen}
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${optionStyle} disabled:cursor-default`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums pt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="font-medium">{option}</span>
                      </span>

                      {hasAnsweredCurrent && isCorrectOption && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}

                      {hasAnsweredCurrent && isChosen && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800 whitespace-nowrap shrink-0">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 rounded-lg border p-5 ${
                    isCorrectCurrent
                      ? 'border-emerald-700/40 bg-emerald-50/70'
                      : 'border-amber-700/40 bg-amber-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={`text-sm font-semibold ${
                        isCorrectCurrent ? 'text-emerald-900' : 'text-amber-900'
                      }`}
                    >
                      {isCorrectCurrent ? 'Correct Assessment' : 'Needs Review'}
                    </p>
                    <p className="font-mono text-xs text-slate-600">
                      {currentQuestion.referenceNote}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-3">
                {answeredCount === CYBER_QUIZ_QUESTIONS.length && (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    View Score Summary
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!hasAnsweredCurrent}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <span>
                    {currentIdx === CYBER_QUIZ_QUESTIONS.length - 1
                      ? 'Complete Quiz'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-emerald-900/15 bg-emerald-50/35 p-6 sm:p-8 hc-subtle-bg">
            <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 hc-muted">Assessment Complete</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                  Your Score:{' '}
                  <span className="font-mono text-emerald-700 tabular-nums">
                    {totalCorrect} / {CYBER_QUIZ_QUESTIONS.length}
                  </span>{' '}
                  (
                  <span className="font-mono tabular-nums">
                    {Math.round((totalCorrect / CYBER_QUIZ_QUESTIONS.length) * 100)}%
                  </span>
                  )
                </h3>
                <p className="mt-2 text-sm text-slate-600 hc-muted">
                  {totalCorrect >= 7
                    ? 'Strong command of phishing detection, password hygiene, and ethical cybersecurity judgment.'
                    : totalCorrect >= 5
                      ? 'Solid foundation. Review the scenarios below to strengthen your defense against social engineering.'
                      : 'Good start. Revisit the Threats & Scams and Phishing Lab sections, then retake the quiz.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retake Assessment</span>
              </button>
            </div>

            <ul className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white hc-surface">
              {CYBER_QUIZ_QUESTIONS.map((q, index) => {
                const userChoice = selectedAnswers[q.id];
                const correct = userChoice === q.correctIndex;
                return (
                  <li
                    key={q.id}
                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="max-w-3xl">
                      <p className="text-xs text-slate-500 hc-muted">
                        <span className="font-mono tabular-nums">Q0{index + 1}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{q.domain}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{q.referenceNote}</span>
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{q.question}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 hc-muted">
                        {q.explanation}
                      </p>
                    </div>
                    <div className="shrink-0">
                      {correct ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentIdx(index);
                            setShowSummary(false);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-900"
                        >
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Review Question</span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
