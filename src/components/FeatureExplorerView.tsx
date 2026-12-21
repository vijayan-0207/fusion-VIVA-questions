import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Search, X } from 'lucide-react';
import { ALL_FEATURES, FusionFeature, WORKSPACES, WorkspaceId } from '../data';

interface FeatureExplorerViewProps {
  initialWorkspace: WorkspaceId | 'all';
  masteredIds: Set<string>;
  bookmarkedIds: Set<string>;
  onOpenFeature: (feature: FusionFeature) => void;
}

export function FeatureExplorerView({
  initialWorkspace,
  masteredIds,
  bookmarkedIds,
  onOpenFeature,
}: FeatureExplorerViewProps) {
  const [selectedWs, setSelectedWs] = useState<WorkspaceId | 'all'>(initialWorkspace);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'high-yield' | 'saved' | 'remaining'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FEATURES.filter((feat) => {
      if (selectedWs !== 'all' && feat.workspace !== selectedWs) return false;
      if (filterMode === 'high-yield' && !feat.highYield) return false;
      if (filterMode === 'saved' && !bookmarkedIds.has(feat.id)) return false;
      if (filterMode === 'remaining' && masteredIds.has(feat.id)) return false;
      if (!q) return true;
      return (
        feat.name.toLowerCase().includes(q) ||
        feat.summary.toLowerCase().includes(q) ||
        feat.definition.toLowerCase().includes(q) ||
        feat.menuPath.toLowerCase().includes(q) ||
        (feat.shortcut && feat.shortcut.toLowerCase().includes(q)) ||
        feat.keyOptions.some((o) => o.toLowerCase().includes(q)) ||
        feat.vivaQA.some(
          (qa) =>
            qa.question.toLowerCase().includes(q) ||
            qa.answer.toLowerCase().includes(q)
        )
      );
    });
  }, [selectedWs, query, filterMode, bookmarkedIds, masteredIds]);

  const activeWsMeta = WORKSPACES.find((w) => w.id === selectedWs);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Complete Fusion 360 Feature Index
          </h1>
          <p className="text-[15px] text-[#475569]">
            Click any feature to inspect its menu path, shortcut, parameters, step-by-step workflow, and likely examiner viva Q&A.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, shortcuts, or viva Q&A..."
            aria-label="Search Fusion 360 features"
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B5FFF]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Workspace Sidebar + Feature Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Workspace List */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-2">
          <p className="text-xs font-semibold text-[#64748B] px-3 pb-1">
            Workspaces ({WORKSPACES.length})
          </p>
          <div className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            <button
              type="button"
              onClick={() => setSelectedWs('all')}
              className={`flex items-center justify-between gap-3 px-3 py-2 text-sm rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedWs === 'all'
                  ? 'bg-[#E8F0FF] text-[#0B5FFF] font-semibold'
                  : 'text-[#334155] hover:bg-[#EAECEF]'
              }`}
            >
              <span>All Workspaces</span>
              <span className="font-mono text-xs tabular-nums text-[#64748B]">
                {ALL_FEATURES.length}
              </span>
            </button>
            {WORKSPACES.map((ws) => {
              const count = ALL_FEATURES.filter((f) => f.workspace === ws.id).length;
              const active = selectedWs === ws.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => setSelectedWs(ws.id)}
                  className={`flex items-center justify-between gap-3 px-3 py-2 text-sm rounded-md whitespace-nowrap shrink-0 transition-colors text-left cursor-pointer ${
                    active
                      ? 'bg-[#E8F0FF] text-[#0B5FFF] font-semibold'
                      : 'text-[#334155] hover:bg-[#EAECEF]'
                  }`}
                >
                  <span className="truncate">{ws.shortLabel}</span>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Feature Results */}
        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E6EC]">
            <div className="text-sm text-[#475569] tabular-nums">
              {activeWsMeta ? (
                <>
                  <span className="font-semibold text-[#0F172A]">
                    {activeWsMeta.label}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">·</span>
                  <span>{filtered.length} features</span>
                </>
              ) : (
                <>
                  Showing <span className="font-semibold text-[#0F172A]">{filtered.length}</span> of {ALL_FEATURES.length} features
                </>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#EAECEF] rounded-md w-fit max-w-full overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'high-yield', label: 'High-Yield' },
                  { id: 'saved', label: `Saved (${bookmarkedIds.size})` },
                  { id: 'remaining', label: 'To Review' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`px-3 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    filterMode === tab.id
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeWsMeta && (
            <p className="text-sm text-[#475569]">{activeWsMeta.description}</p>
          )}

          {filtered.length === 0 ? (
            <div className="py-16 text-center bg-white border border-[#E2E6EC] rounded-lg space-y-3">
              <p className="text-base font-semibold text-[#0F172A]">
                No matching features found
              </p>
              <p className="text-sm text-[#64748B]">
                Try clearing your search query or switching workspace filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedWs('all');
                  setFilterMode('all');
                }}
                className="px-4 py-2 text-sm font-medium text-[#0B5FFF] hover:bg-[#E8F0FF] rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((feat) => {
                const wsShort =
                  WORKSPACES.find((w) => w.id === feat.workspace)?.shortLabel ??
                  feat.workspace;
                const mastered = masteredIds.has(feat.id);
                const saved = bookmarkedIds.has(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => onOpenFeature(feat)}
                    className="group text-left bg-white border border-[#E2E6EC] rounded-lg p-5 hover:border-[#0B5FFF]/50 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                          {feat.name}
                        </h3>
                        <div className="flex items-center gap-2 shrink-0 pt-0.5">
                          {saved && (
                            <Bookmark
                              className="w-4 h-4 text-[#0B5FFF]"
                              fill="currentColor"
                              aria-label="Saved"
                            />
                          )}
                          {mastered && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#047857]"
                              aria-label="Mastered"
                            />
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {feat.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0F2F5] text-xs text-[#64748B]">
                      <span>
                        {wsShort}
                        {feat.highYield && (
                          <>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span className="text-[#B45309] font-medium">High-Yield</span>
                          </>
                        )}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="tabular-nums">{feat.vivaQA.length} Q&A</span>
                      </span>
                      {feat.shortcut && (
                        <kbd className="font-mono font-medium text-[#0F172A]">
                          {feat.shortcut}
                        </kbd>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
