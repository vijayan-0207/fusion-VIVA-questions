import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion, WORKSPACES } from '../data';

export function QuizView() {
  const [stage, setStage] = useState<'setup' | 'active' | 'results'>('setup');
  const [countChoice, setCountChoice] = useState<10 | 24>(10);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bestScorePct, setBestScorePct] = useState<number | null>(() => {
    try {
      const val = localStorage.getItem('fusionviva_best_quiz_pct');
      return val !== null ? Number(val) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (stage !== 'results' || questions.length === 0) return;
    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correct / questions.length) * 100);
    if (bestScorePct === null || pct > bestScorePct) {
      setBestScorePct(pct);
      try {
        localStorage.setItem('fusionviva_best_quiz_pct', String(pct));
      } catch {
        // ignore
      }
    }
  }, [stage, questions, answers, bestScorePct]);

  const startQuiz = (pool?: QuizQuestion[]) => {
    const source = pool ?? [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, countChoice);
    setQuestions(source);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setStage('active');
  };

  const chooseOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const q = questions[currentIdx];
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= questions.length) {
      setStage('results');
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  if (stage === 'setup') {
    return (
      <div className="max-w-[720px] mx-auto px-6 py-16 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#0B5FFF]">Mock Practical Viva Assessment</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Test your Fusion 360 exam readiness
          </h1>
          <p className="text-[15px] text-[#475569] leading-relaxed">
            Practice realistic multiple-choice examiner questions covering Sketching, Constraints, Solid Create/Modify, Joints, Surface, Sheet Metal, 2D Drawings, FEA, and CAM. Instant explanations follow every answer.
          </p>
        </div>

        <div className="bg-white border border-[#E2E6EC] rounded-lg p-6 space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0F172A]">Choose Quiz Length</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCountChoice(10)}
                className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                  countChoice === 10
                    ? 'bg-[#E8F0FF] border-[#0B5FFF] text-[#0F172A]'
                    : 'bg-white border-[#E2E6EC] text-[#475569] hover:bg-[#F7F8FA]'
                }`}
              >
                <p className="font-display text-lg font-bold tabular-nums">10 Questions</p>
                <p className="text-xs text-[#64748B] mt-0.5">Quick warm-up (~3 mins)</p>
              </button>
              <button
                type="button"
                onClick={() => setCountChoice(24)}
                className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                  countChoice === 24
                    ? 'bg-[#E8F0FF] border-[#0B5FFF] text-[#0F172A]'
                    : 'bg-white border-[#E2E6EC] text-[#475569] hover:bg-[#F7F8FA]'
                }`}
              >
                <p className="font-display text-lg font-bold tabular-nums">All 24 Questions</p>
                <p className="text-xs text-[#64748B] mt-0.5">Full viva coverage (~8 mins)</p>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E6EC]">
            <div className="text-sm text-[#64748B] tabular-nums">
              {bestScorePct !== null ? (
                <>
                  Personal best: <span className="font-semibold text-[#0F172A]">{bestScorePct}%</span>
                </>
              ) : (
                'Your best score saves automatically on this device.'
              )}
            </div>
            <button
              type="button"
              onClick={() => startQuiz()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0B5FFF] hover:bg-[#0049D6] text-white rounded-md cursor-pointer"
            >
              Start Viva Quiz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'results') {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const missed = questions.filter((q) => answers[q.id] !== q.correctIndex);

    return (
      <div className="max-w-[820px] mx-auto px-6 py-12 space-y-10">
        <div className="bg-white border border-[#E2E6EC] rounded-xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#64748B]">Quiz Complete</p>
            <h1 className="font-display text-4xl font-bold text-[#0F172A] tabular-nums">
              {correctCount} / {questions.length} Correct ({pct}%)
            </h1>
            <p className="text-sm text-[#475569]">
              {pct >= 80
                ? 'Exam ready! Review any missed explanations below before your practical.'
                : 'Good progress. Retry the missed questions and review those workspace guides.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {missed.length > 0 && (
              <button
                type="button"
                onClick={() => startQuiz(missed)}
                className="px-4 py-2.5 text-sm font-medium bg-[#0B5FFF] hover:bg-[#0049D6] text-white rounded-md cursor-pointer"
              >
                Retry {missed.length} Missed
              </button>
            )}
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              New Quiz
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0F172A]">
            Answer Review
          </h2>
          {questions.map((q, idx) => {
            const userIdx = answers[q.id];
            const isCorrect = userIdx === q.correctIndex;
            return (
              <div
                key={q.id}
                className="p-5 bg-white border border-[#E2E6EC] rounded-lg space-y-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {idx + 1}. {q.question}
                  </p>
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  )}
                </div>
                <p className="text-xs text-[#475569]">
                  Correct Answer:{' '}
                  <span className="font-medium text-[#047857]">
                    {q.options[q.correctIndex]}
                  </span>
                </p>
                {!isCorrect && (
                  <p className="text-xs text-[#DC2626]">
                    Your Answer: {q.options[userIdx]}
                  </p>
                )}
                <p className="text-xs text-[#64748B] leading-relaxed pt-1">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const wsLabel = WORKSPACES.find((w) => w.id === q.workspace)?.shortLabel;
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === q.correctIndex;

  return (
    <div className="max-w-[760px] mx-auto px-6 py-10 space-y-8">
      <div className="flex items-center justify-between gap-4 text-sm text-[#475569] tabular-nums">
        <span>
          Question <span className="font-semibold text-[#0F172A]">{currentIdx + 1}</span> of {questions.length}
          <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">·</span>
          <span>{wsLabel}</span>
        </span>
        <button
          type="button"
          onClick={() => setStage('setup')}
          className="text-xs text-[#64748B] hover:text-[#0F172A] cursor-pointer"
        >
          Exit Quiz
        </button>
      </div>

      {/* Slim progress track */}
      <div className="h-1.5 bg-[#E2E6EC] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#0B5FFF] transition-all duration-300"
          style={{ width: `${((currentIdx + (answered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white border border-[#E2E6EC] rounded-xl p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug">
          {q.question}
        </h2>

        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            let style =
              'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0B5FFF] hover:bg-[#F7F8FA]';
            if (answered) {
              if (idx === q.correctIndex) {
                style = 'bg-[#ECFDF5] border-[#059669] text-[#065F46] font-medium';
              } else if (idx === selectedOption) {
                style = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
              } else {
                style = 'bg-white border-[#E2E6EC] text-[#94A3B8]';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => chooseOption(idx)}
                className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                } ${style}`}
              >
                <span className="font-mono text-xs pt-0.5 shrink-0">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="leading-relaxed flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`p-4 rounded-lg border space-y-1.5 ${
              isCorrect
                ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                : 'bg-[#FFFBEB] border-[#FDE68A]'
            }`}
          >
            <p
              className={`text-xs font-semibold ${
                isCorrect ? 'text-[#047857]' : 'text-[#B45309]'
              }`}
            >
              {isCorrect ? 'Correct Answer' : 'Review Explanation'}
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              {q.explanation}
            </p>
          </div>
        )}

        {answered && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={nextQuestion}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0B5FFF] hover:bg-[#0049D6] text-white rounded-md cursor-pointer"
            >
              {currentIdx + 1 >= questions.length ? 'View Final Score' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
