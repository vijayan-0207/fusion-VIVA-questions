import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { ALL_FEATURES, RAPID_VIVA_QA, WORKSPACES, WorkspaceId } from '../data';

interface FlashcardItem {
  id: string;
  workspace: WorkspaceId | 'rapid';
  featureName: string;
  question: string;
  answer: string;
}

const RAPID_FLASHCARDS: FlashcardItem[] = RAPID_VIVA_QA.map((rq) => ({
  id: `rapid-${rq.id}`,
  workspace: 'rapid',
  featureName: rq.topic,
  question: rq.question,
  answer: rq.answer,
}));

const FEATURE_FLASHCARDS: FlashcardItem[] = ALL_FEATURES.flatMap((feat) =>
  feat.vivaQA.map((qa, idx) => ({
    id: `${feat.id}-qa-${idx}`,
    workspace: feat.workspace,
    featureName: feat.name,
    question: qa.question,
    answer: qa.answer,
  }))
);

const ALL_FLASHCARDS: FlashcardItem[] = [...RAPID_FLASHCARDS, ...FEATURE_FLASHCARDS];

export function FlashcardsView() {
  const [wsFilter, setWsFilter] = useState<WorkspaceId | 'all' | 'rapid'>('rapid');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem('fusionviva_known_cards');
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'fusionviva_known_cards',
        JSON.stringify(Array.from(knownIds))
      );
    } catch {
      // ignore storage errors
    }
  }, [knownIds]);

  const deck = useMemo(() => {
    const base =
      wsFilter === 'all'
        ? [...ALL_FLASHCARDS]
        : ALL_FLASHCARDS.filter((c) => c.workspace === wsFilter);
    if (shuffleSeed === 0) return base;
    // Deterministic Fisher-Yates shuffle based on seed
    let seed = shuffleSeed * 9301 + 49297;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
    return base;
  }, [wsFilter, shuffleSeed]);

  const currentCard = deck[Math.min(index, Math.max(0, deck.length - 1))];

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [wsFilter, shuffleSeed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => (deck.length ? (i + 1) % deck.length : 0));
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => (deck.length ? (i - 1 + deck.length) % deck.length : 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length]);

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  };

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };

  const markKnown = (known: boolean) => {
    if (!currentCard) return;
    setKnownIds((prev) => {
      const next = new Set(prev);
      if (known) next.add(currentCard.id);
      else next.delete(currentCard.id);
      return next;
    });
    goNext();
  };

  const knownInDeck = deck.filter((c) => knownIds.has(c.id)).length;
  const wsLabel = currentCard
    ? currentCard.workspace === 'rapid'
      ? 'Rapid Viva (Mouse & Lists)'
      : WORKSPACES.find((w) => w.id === currentCard.workspace)?.label
    : '';

  return (
    <div className="max-w-[920px] mx-auto px-6 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          Viva Q&A Flashcards
        </h1>
        <p className="text-[15px] text-[#475569]">
          Press <kbd className="font-mono text-xs px-1.5 py-0.5 bg-[#EAECEF] rounded text-[#0F172A]">Space</kbd> or click the card to reveal the model examiner answer. Use arrow keys to step through.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter flashcards by workspace"
            value={wsFilter}
            onChange={(e) => setWsFilter(e.target.value as WorkspaceId | 'all' | 'rapid')}
            className="px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] focus:outline-none focus:border-[#0B5FFF] cursor-pointer"
          >
            <option value="rapid">Mouse Controls & Viva Lists ({RAPID_FLASHCARDS.length} cards)</option>
            <option value="all">All Flashcards ({ALL_FLASHCARDS.length} cards)</option>
            {WORKSPACES.map((ws) => {
              const count = ALL_FLASHCARDS.filter((c) => c.workspace === ws.id).length;
              return (
                <option key={ws.id} value={ws.id}>
                  {ws.shortLabel} ({count})
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => setShuffleSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            Shuffle
          </button>
        </div>

        <div className="text-sm text-[#475569] tabular-nums">
          Card <span className="font-semibold text-[#0F172A]">{index + 1}</span> of {deck.length}
          <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">·</span>
          <span className="text-[#047857] font-medium">{knownInDeck} known</span>
        </div>
      </div>

      {/* Active Flashcard */}
      {currentCard && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className={`w-full min-h-[300px] sm:min-h-[340px] p-8 sm:p-12 rounded-xl border text-left transition-colors duration-200 flex flex-col justify-between cursor-pointer ${
              flipped
                ? 'bg-[#F8FAFF] border-[#0B5FFF]/50'
                : 'bg-white border-[#E2E6EC] hover:border-[#94A3B8]'
            }`}
          >
            <div className="flex items-center justify-between gap-4 text-xs text-[#64748B]">
              <span>
                {wsLabel} · {currentCard.featureName}
              </span>
              <span className="font-medium text-[#0B5FFF]">
                {flipped ? 'Model Answer' : 'Examiner Question'}
              </span>
            </div>

            <div className="my-8">
              <p
                className={`leading-relaxed ${
                  flipped
                    ? 'text-lg sm:text-xl text-[#0F172A]'
                    : 'font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight'
                }`}
              >
                {flipped ? currentCard.answer : currentCard.question}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5" />
                Click to {flipped ? 'show question' : 'reveal answer'}
              </span>
              {knownIds.has(currentCard.id) && (
                <span className="inline-flex items-center gap-1 text-[#047857] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Marked known
                </span>
              )}
            </div>
          </button>

          {/* Navigation & Confidence Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => markKnown(false)}
                className="px-4 py-2 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#FFFBEB] hover:border-[#FCD34D] text-[#334155] rounded-md cursor-pointer"
              >
                Review Again
              </button>
              <button
                type="button"
                onClick={() => markKnown(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#0B5FFF] hover:bg-[#0049D6] text-white rounded-md cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
