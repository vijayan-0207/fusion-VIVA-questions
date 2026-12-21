import { useEffect } from 'react';
import { Bookmark, CheckCircle2, Circle, SlidersHorizontal, X } from 'lucide-react';
import { FusionFeature, WORKSPACES } from '../data';

interface FeatureDetailDrawerProps {
  feature: FusionFeature | null;
  isBookmarked: boolean;
  isMastered: boolean;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onOpenLab: (preset: NonNullable<FusionFeature['labPreset']>) => void;
}

export function FeatureDetailDrawer({
  feature,
  isBookmarked,
  isMastered,
  onClose,
  onToggleBookmark,
  onToggleMastered,
  onOpenLab,
}: FeatureDetailDrawerProps) {
  useEffect(() => {
    if (!feature) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [feature, onClose]);

  if (!feature) return null;

  const wsLabel =
    WORKSPACES.find((w) => w.id === feature.workspace)?.label ?? feature.workspace;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-feature-title"
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/35 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-[#E2E6EC] flex flex-col">
        {/* Sticky drawer header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E2E6EC] px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0 text-xs text-[#64748B] truncate">
            <span>{wsLabel}</span>
            {feature.highYield && (
              <>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="text-[#B45309] font-medium">High-Yield Exam</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feature details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-[#F0F2F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8 flex-1">
          {/* Title & Metadata */}
          <div className="space-y-4">
            <h2
              id="drawer-feature-title"
              className="font-display text-3xl font-bold tracking-tight text-[#0F172A]"
            >
              {feature.name}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span className="font-mono text-[#0F172A]">{feature.menuPath}</span>
              {feature.shortcut && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                  <span>
                    Shortcut:{' '}
                    <kbd className="font-mono font-semibold text-[#0B5FFF]">
                      {feature.shortcut}
                    </kbd>
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>Level: {feature.difficulty}</span>
            </div>
            <p className="text-[15px] leading-relaxed text-[#334155] max-w-[65ch]">
              {feature.definition}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onToggleMastered(feature.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                  isMastered
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                    : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:bg-[#F7F8FA]'
                }`}
              >
                {isMastered ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4 text-[#64748B]" />
                )}
                {isMastered ? 'Mastered' : 'Mark as Mastered'}
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(feature.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#E8F0FF] border-[#BFDBFE] text-[#0B5FFF]'
                    : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:bg-[#F7F8FA]'
                }`}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                />
                {isBookmarked ? 'Saved' : 'Bookmark'}
              </button>

              {feature.labPreset && (
                <button
                  type="button"
                  onClick={() => onOpenLab(feature.labPreset!)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#0B5FFF] hover:bg-[#0049D6] text-white transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Try in CAD Lab
                </button>
              )}
            </div>
          </div>

          <hr className="border-[#E2E6EC]" />

          {/* Key Dialog Options */}
          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">
              Key Options & Parameters
            </h3>
            <ul className="space-y-2 text-sm text-[#334155]">
              {feature.keyOptions.map((opt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 py-1.5 border-b border-[#F0F2F5] last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#64748B] tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </li>
              ))}
            </ul>
          </section>

          <hr className="border-[#E2E6EC]" />

          {/* Step-by-step Workflow */}
          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">
              Practical Exam Workflow
            </h3>
            <ol className="space-y-2.5 text-sm text-[#334155] list-decimal list-inside marker:font-mono marker:text-xs marker:text-[#0B5FFF]">
              {feature.workflow.map((step, idx) => (
                <li key={idx} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <hr className="border-[#E2E6EC]" />

          {/* Viva Examiner Questions */}
          <section className="space-y-4">
            <h3 className="text-base font-semibold text-[#0F172A]">
              Likely Examiner Viva Questions
            </h3>
            <div className="space-y-4">
              {feature.vivaQA.map((qa, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F7F8FA] border border-[#E2E6EC] rounded-lg space-y-2"
                >
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Q{idx + 1}. {qa.question}
                  </p>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {qa.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Common Mistake */}
          <section className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg space-y-1">
            <p className="text-xs font-semibold text-[#B45309]">
              Common Practical Exam Mistake
            </p>
            <p className="text-sm text-[#78350F] leading-relaxed">
              {feature.commonMistake}
            </p>
          </section>
        </div>
      </aside>
    </div>
  );
}
