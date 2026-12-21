import { useMemo, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Mouse, Search, X } from 'lucide-react';
import {
  FUSION_MENU_LISTS,
  MOUSE_CONTROLS,
  MenuListGroup,
  RAPID_VIVA_QA,
} from '../data';
import { AppView } from './TopNav';

interface VivaRecallHomeProps {
  onNavigate: (view: AppView) => void;
}

const MENU_CATEGORIES: ('All' | MenuListGroup['category'])[] = [
  'All',
  'Sketch',
  'Solid',
  'Dialog Options',
  'Assemble & Construct',
  'Inspect & Workspaces',
  'Colors & Basics',
];

export function VivaRecallHome({ onNavigate }: VivaRecallHomeProps) {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<'All' | MenuListGroup['category']>('All');
  const [qaTopic, setQaTopic] = useState<'All' | 'Mouse Control' | 'Constraint' | 'Menu List' | 'Shortcut' | 'Dialog'>('All');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set(RAPID_VIVA_QA.map((q) => q.id)));

  const topMouseControls = MOUSE_CONTROLS.slice(0, 6);

  const filteredMenus = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FUSION_MENU_LISTS.filter((group) => {
      if (selectedCat !== 'All' && group.category !== selectedCat) return false;
      if (!q) return true;
      return (
        group.title.toLowerCase().includes(q) ||
        group.examinerPrompt.toLowerCase().includes(q) ||
        group.menuPath.toLowerCase().includes(q) ||
        group.items.some(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.meaning.toLowerCase().includes(q) ||
            (item.shortcut && item.shortcut.toLowerCase().includes(q))
        )
      );
    });
  }, [search, selectedCat]);

  const filteredQA = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RAPID_VIVA_QA.filter((qa) => {
      if (qaTopic !== 'All' && qa.topic !== qaTopic) return false;
      if (!q) return true;
      return (
        qa.question.toLowerCase().includes(q) ||
        qa.answer.toLowerCase().includes(q) ||
        qa.topic.toLowerCase().includes(q)
      );
    });
  }, [qaTopic, search]);

  const allRevealed = filteredQA.length > 0 && filteredQA.every((q) => revealedIds.has(q.id));

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllQA = () => {
    if (allRevealed) {
      setRevealedIds(new Set());
    } else {
      setRevealedIds(new Set(RAPID_VIVA_QA.map((q) => q.id)));
    }
  };

  return (
    <div className="space-y-14 pb-20">
      {/* Compact Hero focused directly on EDM Practical Viva style */}
      <section className="bg-white border-b border-[#E2E6EC]">
        <div className="max-w-[1280px] mx-auto px-6 py-10 lg:py-14 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-medium text-[#0B5FFF]">
                EDM Practical Exam & Oral Viva Sheet · Autodesk Fusion 360 · By VIJAYAN M
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.1]">
                Mouse controls, constraint lists & exact viva answers
              </h1>
              <p className="text-[15px] text-[#475569] leading-relaxed max-w-[62ch]">
                Built for how examiners actually ask questions in the lab: how to Pan, Orbit, Zoom, Box-Select, and what exact features sit inside Constraints, Create, Modify, Construct, Inspect, and every dialog.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('mouse')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#0B5FFF] hover:bg-[#0049D6] text-white rounded-md cursor-pointer"
              >
                <Mouse className="w-4 h-4" />
                Mouse Diagram
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer"
              >
                Mock Viva Quiz
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search "pan", "constrain", "extrude", "joint", "hole", "orbit"...'
              aria-label="Search viva lists and answers"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F7F8FA] border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#0B5FFF]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 1. At-a-Glance Mouse Controls Strip */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Quick Mouse Controls (Asked First in Viva)
            </h2>
            <p className="text-sm text-[#475569]">
              Default Autodesk Fusion 360 mouse navigation & box selection shortcuts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mouse')}
            className="text-sm font-medium text-[#0B5FFF] hover:text-[#0049D6] cursor-pointer whitespace-nowrap shrink-0"
          >
            See all 16 mouse controls + presets
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topMouseControls.map((mc) => (
            <div
              key={mc.id}
              className="bg-white border border-[#E2E6EC] rounded-lg p-5 space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  {mc.action}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#0B5FFF] text-right shrink-0">
                  {mc.control}
                </span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {mc.shortExplanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. "What Features Are Inside...?" Menu Checklists */}
      <section id="menu-checklists" className="max-w-[1280px] mx-auto px-6 space-y-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            "What Features Are Inside Each Menu?"
          </h2>
          <p className="text-sm text-[#475569] max-w-2xl">
            Complete itemized lists of every Fusion 360 menu — including all 12 Sketch Constraints, Sketch Create/Modify, Solid Create/Modify, Extrude/Hole/Fillet options, Construct planes, Joints, and Inspect tools.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg w-fit max-w-full overflow-x-auto">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedCat === cat
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredMenus.length === 0 ? (
          <div className="py-12 text-center bg-white border border-[#E2E6EC] rounded-lg text-sm text-[#64748B]">
            No menu checklists match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="space-y-6">
            {filteredMenus.map((group) => (
              <article
                key={group.id}
                className="bg-white border border-[#E2E6EC] rounded-xl overflow-hidden"
              >
                <div className="px-6 py-5 border-b border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B]">
                      <span className="font-mono text-[#0B5FFF]">{group.menuPath}</span>
                      <span aria-hidden="true">·</span>
                      <span>{group.countLabel}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      Examiner asks: &ldquo;{group.examinerPrompt}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                        <th className="py-2.5 px-6 w-[6%]">#</th>
                        <th className="py-2.5 px-4 w-[28%]">Feature / Option</th>
                        <th className="py-2.5 px-4 w-[14%]">Key / Symbol</th>
                        <th className="py-2.5 px-6 w-[52%]">One-Line Viva Meaning</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F2F5]">
                      {group.items.map((item, idx) => (
                        <tr key={item.name} className="hover:bg-[#F7F8FA]/60">
                          <td className="py-2.5 px-6 font-mono text-xs text-[#64748B] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </td>
                          <td className="py-2.5 px-4 font-semibold text-[#0F172A]">
                            {item.name}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-xs text-[#0B5FFF]">
                            {item.shortcut ?? item.symbol ?? '—'}
                          </td>
                          <td className="py-2.5 px-6 text-[#334155]">
                            {item.meaning}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 py-3 bg-[#F7F8FA] border-t border-[#E2E6EC] text-xs text-[#475569]">
                  <span className="font-semibold text-[#0F172A]">Memory Tip: </span>
                  {group.quickTip}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. Rapid-Fire Examiner Oral Q&A Sheet */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Rapid-Fire Oral Viva Q&A (25 Questions)
            </h2>
            <p className="text-sm text-[#475569]">
              Hide answers to test yourself verbally before your practical exam.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleAllQA}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#0F172A] rounded-md cursor-pointer whitespace-nowrap shrink-0"
          >
            {allRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {allRevealed ? 'Hide All Answers' : 'Reveal All Answers'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg w-fit max-w-full overflow-x-auto">
          {(['All', 'Mouse Control', 'Constraint', 'Menu List', 'Shortcut', 'Dialog'] as const).map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setQaTopic(topic)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                qaTopic === topic
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQA.map((qa, idx) => {
            const shown = revealedIds.has(qa.id);
            return (
              <button
                key={qa.id}
                type="button"
                onClick={() => toggleReveal(qa.id)}
                className="text-left bg-white border border-[#E2E6EC] hover:border-[#0B5FFF]/50 rounded-lg p-5 space-y-2.5 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span className="font-mono tabular-nums">
                    Q{String(idx + 1).padStart(2, '0')} · {qa.topic}
                  </span>
                  <span className="text-[#0B5FFF] font-medium">
                    {shown ? 'Click to hide' : 'Reveal answer'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#0F172A] leading-snug">
                  {qa.question}
                </p>
                {shown ? (
                  <p className="text-sm text-[#334155] leading-relaxed pt-2 border-t border-[#F0F2F5]">
                    {qa.answer}
                  </p>
                ) : (
                  <p className="text-xs italic text-[#94A3B8] pt-2 border-t border-[#F0F2F5]">
                    Answer hidden — tap to check your recall
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
