import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FILE_FORMATS, SHORTCUTS, ShortcutItem } from '../data';

const CATEGORIES: ('All' | ShortcutItem['category'])[] = [
  'All',
  'Navigation',
  'Sketch',
  'Solid & Modify',
  'Assembly & Inspect',
  'General',
];

export function ShortcutsView() {
  const [category, setCategory] = useState<'All' | ShortcutItem['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.key.toLowerCase().includes(q) ||
        s.command.toLowerCase().includes(q) ||
        s.context.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-10 space-y-16">
      {/* Shortcuts Section */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Shortcuts & CAD File Formats
            </h1>
            <p className="text-[15px] text-[#475569]">
              Fast recall sheet for keyboard hotkeys, mouse orbit controls, and import/export file extensions examiners ask about.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter shortcut or command..."
              aria-label="Filter shortcuts"
              className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B5FFF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear shortcut filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg w-fit max-w-full overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E2E6EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-5 w-[24%]">Shortcut Key</th>
                  <th className="py-3 px-5 w-[38%]">Command</th>
                  <th className="py-3 px-5 w-[20%]">Workspace / Context</th>
                  <th className="py-3 px-5 w-[18%]">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5]">
                {filtered.map((s) => (
                  <tr key={`${s.key}-${s.command}`} className="hover:bg-[#F7F8FA]/60">
                    <td className="py-3 px-5">
                      <kbd className="font-mono text-xs font-semibold text-[#0B5FFF]">
                        {s.key}
                      </kbd>
                    </td>
                    <td className="py-3 px-5 font-medium text-[#0F172A]">
                      {s.command}
                    </td>
                    <td className="py-3 px-5 text-[#475569]">{s.context}</td>
                    <td className="py-3 px-5 text-xs text-[#64748B]">{s.category}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-[#64748B]">
                      No shortcuts match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* File Formats Reference */}
      <section className="space-y-5">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Fusion 360 File Formats Reference
          </h2>
          <p className="text-[15px] text-[#475569]">
            Know exactly when to export native archives, neutral solid STEP models, STL meshes, or laser-ready DXFs.
          </p>
        </div>

        <div className="bg-white border border-[#E2E6EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-5 w-[18%]">Extension</th>
                  <th className="py-3 px-5 w-[24%]">Format Name</th>
                  <th className="py-3 px-5 w-[16%]">Type</th>
                  <th className="py-3 px-5 w-[42%]">Practical Exam / Industry Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5]">
                {FILE_FORMATS.map((f) => (
                  <tr key={f.extension} className="hover:bg-[#F7F8FA]/60">
                    <td className="py-3 px-5 font-mono text-xs font-semibold text-[#0F172A]">
                      {f.extension}
                    </td>
                    <td className="py-3 px-5 font-medium text-[#0F172A]">
                      {f.name}
                    </td>
                    <td className="py-3 px-5 text-xs text-[#64748B]">{f.type}</td>
                    <td className="py-3 px-5 text-[#475569] leading-relaxed">
                      {f.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
