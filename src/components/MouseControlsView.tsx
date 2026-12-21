import { useState } from 'react';
import { MOUSE_CONTROLS, MouseControlItem, NAV_PRESETS, SHORTCUTS } from '../data';

const CATEGORIES: ('All' | MouseControlItem['category'])[] = [
  'All',
  'Core Navigation',
  'Selection',
  'Context & Editing',
  'Viewport',
];

export function MouseControlsView() {
  const [selectedCat, setSelectedCat] = useState<'All' | MouseControlItem['category']>('All');
  const [activeMouse, setActiveMouse] = useState<MouseControlItem['buttonHighlight']>('middle');
  const [selectedControlId, setSelectedControlId] = useState<string>('mc-pan');

  const filtered =
    selectedCat === 'All'
      ? MOUSE_CONTROLS
      : MOUSE_CONTROLS.filter((c) => c.category === selectedCat);

  const selectedControl =
    MOUSE_CONTROLS.find((c) => c.id === selectedControlId) ?? MOUSE_CONTROLS[0];

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-14">
      {/* Header */}
      <div className="space-y-2 max-w-2xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          Fusion 360 Mouse Controls & Navigation
        </h1>
        <p className="text-[15px] text-[#475569] leading-relaxed">
          Exact mouse button actions, Modifier keys, Window vs Crossing selection, Marking Menu gestures, and navigation presets frequently asked in EDM practical vivas.
        </p>
      </div>

      {/* Interactive Mouse Visual + Live Exam Answer Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-[#E2E6EC] rounded-xl p-6 flex flex-col items-center justify-center gap-4 drafting-grid-fine">
          <svg
            viewBox="0 0 260 320"
            className="w-full max-w-[230px] h-auto select-none"
            aria-label="Interactive 3-button CAD mouse diagram"
          >
            {/* Cord */}
            <path
              d="M 130 42 C 130 16, 150 10, 175 12"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Mouse Body */}
            <rect
              x="44"
              y="44"
              width="172"
              height="248"
              rx="78"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="3"
            />
            {/* Left Button */}
            <path
              d="M 46 130 C 46 72, 82 46, 128 46 L 128 148 L 46 148 Z"
              fill={activeMouse === 'left' || activeMouse === 'window' ? '#E8F0FF' : '#F8FAFC'}
              stroke={activeMouse === 'left' || activeMouse === 'window' ? '#0B5FFF' : '#CBD5E1'}
              strokeWidth={activeMouse === 'left' || activeMouse === 'window' ? '2.5' : '1.5'}
              className="cursor-pointer transition-colors"
              onClick={() => {
                setActiveMouse('left');
                setSelectedControlId('mc-select');
              }}
            />
            {/* Right Button */}
            <path
              d="M 132 46 C 178 46, 214 72, 214 130 L 214 148 L 132 148 Z"
              fill={activeMouse === 'right' ? '#E8F0FF' : '#F8FAFC'}
              stroke={activeMouse === 'right' ? '#0B5FFF' : '#CBD5E1'}
              strokeWidth={activeMouse === 'right' ? '2.5' : '1.5'}
              className="cursor-pointer transition-colors"
              onClick={() => {
                setActiveMouse('right');
                setSelectedControlId('mc-marking');
              }}
            />
            {/* Scroll Wheel / Middle Button */}
            <rect
              x="114"
              y="72"
              width="32"
              height="62"
              rx="14"
              fill={activeMouse === 'middle' || activeMouse === 'scroll' ? '#0B5FFF' : '#334155'}
              stroke="#0F172A"
              strokeWidth="2"
              className="cursor-pointer transition-colors"
              onClick={() => {
                setActiveMouse('middle');
                setSelectedControlId('mc-pan');
              }}
            />
            {/* Scroll notches */}
            <line x1="124" y1="90" x2="136" y2="90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="124" y1="103" x2="136" y2="103" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="124" y1="116" x2="136" y2="116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Labels */}
            <text x="86" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill={activeMouse === 'left' || activeMouse === 'window' ? '#0B5FFF' : '#475569'} fontFamily="IBM Plex Mono, monospace">
              LMB
            </text>
            <text x="174" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill={activeMouse === 'right' ? '#0B5FFF' : '#475569'} fontFamily="IBM Plex Mono, monospace">
              RMB
            </text>
            <text x="130" y="172" textAnchor="middle" fontSize="11" fontWeight="600" fill={activeMouse === 'middle' || activeMouse === 'scroll' ? '#0B5FFF' : '#64748B'} fontFamily="IBM Plex Mono, monospace">
              MMB / Scroll Wheel
            </text>
            <text x="130" y="232" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="Plus Jakarta Sans, sans-serif">
              Click any button or card
            </text>
          </svg>
        </div>

        {/* Highlighted Control Detail + Window vs Crossing Diagram */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="bg-white border border-[#E2E6EC] rounded-xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>{selectedControl.category}</span>
              <span className="font-mono font-semibold text-[#0B5FFF]">
                {selectedControl.control}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              {selectedControl.action}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {selectedControl.shortExplanation}
            </p>
            <div className="p-3.5 bg-[#F7F8FA] border border-[#E2E6EC] rounded-md">
              <p className="text-xs font-semibold text-[#0F172A] mb-1">
                Exact Viva Answer to Say:
              </p>
              <p className="text-sm text-[#0F172A]">{selectedControl.examAnswer}</p>
            </div>
          </div>

          {/* Window vs Crossing Selection Box visual */}
          <div className="bg-white border border-[#E2E6EC] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <svg viewBox="0 0 220 90" className="w-full h-auto bg-[#F7F8FA] rounded border border-[#E2E6EC]">
                <circle cx="72" cy="46" r="14" fill="#FFFFFF" stroke="#0B5FFF" strokeWidth="2" />
                <circle cx="152" cy="46" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="44" y="18" width="96" height="54" fill="#0B5FFF" fillOpacity="0.12" stroke="#0B5FFF" strokeWidth="1.8" />
                <text x="52" y="31" fontSize="9" fontWeight="600" fill="#0B5FFF" fontFamily="IBM Plex Mono, monospace">L → R</text>
              </svg>
              <p className="text-xs font-semibold text-[#0F172A]">Window Select (Blue Solid)</p>
              <p className="text-xs text-[#64748B]">Drag Left → Right. Selects ONLY completely enclosed items.</p>
            </div>

            <div className="space-y-2">
              <svg viewBox="0 0 220 90" className="w-full h-auto bg-[#F7F8FA] rounded border border-[#E2E6EC]">
                <circle cx="72" cy="46" r="14" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
                <circle cx="152" cy="46" r="18" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
                <rect x="44" y="18" width="98" height="54" fill="#D97706" fillOpacity="0.12" stroke="#B45309" strokeWidth="1.8" strokeDasharray="5 3" />
                <text x="52" y="31" fontSize="9" fontWeight="600" fill="#B45309" fontFamily="IBM Plex Mono, monospace">R → L</text>
              </svg>
              <p className="text-xs font-semibold text-[#0F172A]">Crossing Select (Yellow Dashed)</p>
              <p className="text-xs text-[#64748B]">Drag Right → Left. Selects items inside OR touched.</p>
            </div>
          </div>
        </div>
      </div>

      {/* All Mouse Controls Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Complete Mouse Controls List
          </h2>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg w-fit max-w-full overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedCat === cat
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const active = item.id === selectedControlId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedControlId(item.id);
                  setActiveMouse(item.buttonHighlight);
                }}
                className={`text-left p-5 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-[#F8FAFF] border-[#0B5FFF]'
                    : 'bg-white border-[#E2E6EC] hover:border-[#94A3B8]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#0F172A]">
                      {item.action}
                    </h3>
                    {item.highYield && (
                      <span className="text-[11px] font-medium text-[#B45309] shrink-0">
                        Key
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#0B5FFF]">
                    {item.control}
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.shortExplanation}
                  </p>
                </div>
                <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#F0F2F5]">
                  {item.modifier}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Navigation Presets Table */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Pan / Zoom / Orbit Preferences Table
          </h2>
          <p className="text-sm text-[#475569]">
            Sometimes examiners change Preferences → Pan, Zoom, Orbit Shortcuts to another CAD preset. Know all five:
          </p>
        </div>

        <div className="bg-white border border-[#E2E6EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-5">CAD Preset</th>
                  <th className="py-3 px-5">Pan</th>
                  <th className="py-3 px-5">Zoom</th>
                  <th className="py-3 px-5">Orbit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5]">
                {NAV_PRESETS.map((row) => (
                  <tr key={row.preset} className="hover:bg-[#F7F8FA]/60">
                    <td className="py-3 px-5 font-semibold text-[#0F172A]">{row.preset}</td>
                    <td className="py-3 px-5 font-mono text-xs text-[#0B5FFF]">{row.pan}</td>
                    <td className="py-3 px-5 font-mono text-xs text-[#334155]">{row.zoom}</td>
                    <td className="py-3 px-5 font-mono text-xs text-[#0F172A]">{row.orbit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Essential Keyboard Hotkeys */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          Must-Know Single-Key Shortcuts
        </h2>
        <div className="bg-white border border-[#E2E6EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-5 w-[24%]">Key</th>
                  <th className="py-3 px-5 w-[42%]">Command</th>
                  <th className="py-3 px-5 w-[34%]">Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5]">
                {SHORTCUTS.map((s) => (
                  <tr key={`${s.key}-${s.command}`} className="hover:bg-[#F7F8FA]/60">
                    <td className="py-2.5 px-5">
                      <kbd className="font-mono text-xs font-semibold text-[#0B5FFF]">
                        {s.key}
                      </kbd>
                    </td>
                    <td className="py-2.5 px-5 font-medium text-[#0F172A]">{s.command}</td>
                    <td className="py-2.5 px-5 text-xs text-[#64748B]">{s.context}</td>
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
