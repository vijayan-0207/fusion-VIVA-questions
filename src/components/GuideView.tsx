import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ALL_FEATURES,
  ASSETS,
  COMPARISONS,
  FusionFeature,
  HIGH_YIELD_FEATURES,
  SHORTCUTS,
  TOTAL_VIVA_QA_COUNT,
  WORKSPACES,
  WorkspaceId,
} from '../data';
import { CadImage } from './CadImage';
import { InteractiveCadLab, LabPreset } from './InteractiveCadLab';
import { AppView } from './TopNav';

interface GuideViewProps {
  masteredIds: Set<string>;
  onNavigate: (view: AppView) => void;
  onSelectWorkspace: (ws: WorkspaceId) => void;
  onOpenFeature: (feature: FusionFeature) => void;
  onOpenLab: (preset: LabPreset) => void;
}

const WORKSPACE_SHOWCASE: {
  title: string;
  subtitle: string;
  image: string;
  targetWorkspace: WorkspaceId;
  meta: string;
}[] = [
  {
    title: 'Sketch & Solid Modeling',
    subtitle: '2D profiles, all 12 constraints, Extrude, Revolve, Sweep, Loft, Fillet, Chamfer, and Shell.',
    image: ASSETS.solidSketch,
    targetWorkspace: 'solid-create',
    meta: 'Sketch · Solid · Construct',
  },
  {
    title: 'Surface & Freeform (T-Splines)',
    subtitle: 'Zero-thickness open geometry, Patch, Stitch, Zebra continuity, and organic sculpting.',
    image: ASSETS.surfaceForm,
    targetWorkspace: 'surface',
    meta: 'Surface · Form · Sheet Metal',
  },
  {
    title: 'Assemblies & All 7 Joints',
    subtitle: 'Component architecture, DOF motion tables, As-Built Joints, Motion Links, and Contact Sets.',
    image: ASSETS.assemblyJoints,
    targetWorkspace: 'assemble',
    meta: 'Assemble · Inspect · Motion',
  },
  {
    title: '2D Drawings, Simulation & CAM',
    subtitle: 'First/Third Angle orthographic views, Section & Detail callouts, BOM, FEA stress, and G-code.',
    image: ASSETS.drawingCam,
    targetWorkspace: 'drawing',
    meta: 'Drawing · Render · FEA · CAM',
  },
];

export function GuideView({
  masteredIds,
  onNavigate,
  onSelectWorkspace,
  onOpenFeature,
  onOpenLab,
}: GuideViewProps) {
  const masteryPct = Math.round((masteredIds.size / ALL_FEATURES.length) * 100);
  const featuredHighYield = HIGH_YIELD_FEATURES.slice(0, 9);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Split — items-stretch for equal height balance */}
      <section className="max-w-[1280px] mx-auto px-6 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#0B5FFF] tracking-wide">
              EDM Practical Exam & Viva Preparation · Autodesk Fusion 360
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-[#0F172A]">
              Master every Fusion 360 feature before your viva
            </h1>
            <p className="text-base text-[#475569] leading-relaxed max-w-[54ch]">
              A complete engineering drawing and modeling reference covering all 14 Fusion 360 workspaces—with exact definitions, keyboard shortcuts, interactive geometry demos, and examiner Q&A.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('features')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0B5FFF] hover:bg-[#0049D6] rounded-md transition-colors cursor-pointer"
              >
                Explore All Features
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#0F172A] hover:text-[#0B5FFF] transition-colors cursor-pointer underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0B5FFF]"
              >
                Take Mock Viva Quiz
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E2E6EC] bg-white">
              <CadImage
                src={ASSETS.hero}
                alt="Isometric CNC machined aluminum mechanical bracket and gear housing on drafting grid paper"
                className="w-full h-full object-cover"
                fallbackLabel="Precision Fusion 360 Solid Assembly"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column unboxed summary strip */}
        <div className="mt-12 pt-8 border-t border-[#E2E6EC] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl font-bold text-[#0F172A] tabular-nums">
              {ALL_FEATURES.length}
            </p>
            <p className="text-sm text-[#64748B] mt-1">
              Feature Guides across {WORKSPACES.length} Workspaces
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#0F172A] tabular-nums">
              {TOTAL_VIVA_QA_COUNT}
            </p>
            <p className="text-sm text-[#64748B] mt-1">
              Viva Questions with Model Answers
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#0F172A] tabular-nums">
              {SHORTCUTS.length}
            </p>
            <p className="text-sm text-[#64748B] mt-1">
              Essential Hotkeys & Navigation Controls
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#0B5FFF] tabular-nums">
              {masteryPct}%
            </p>
            <p className="text-sm text-[#64748B] mt-1 tabular-nums">
              Your Progress ({masteredIds.size}/{ALL_FEATURES.length} mastered)
            </p>
          </div>
        </div>
      </section>

      {/* 4-Workspace Visual Showcase */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Explore by Fusion 360 Workspace
            </h2>
            <p className="text-[15px] text-[#475569]">
              Every toolbar tab covered in practical exams—from constrained 2D sketches to G-code toolpaths.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('features')}
            className="text-sm font-medium text-[#0B5FFF] hover:text-[#0049D6] cursor-pointer whitespace-nowrap shrink-0"
          >
            View full index
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKSPACE_SHOWCASE.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectWorkspace(item.targetWorkspace)}
              className="group text-left bg-white border border-[#E2E6EC] rounded-lg overflow-hidden hover:border-[#0B5FFF]/50 transition-colors cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0F2F5] border-b border-[#E2E6EC]">
                <CadImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#64748B]">{item.meta}</p>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0B5FFF]">
                  Open workspace
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive CAD Feature Lab Preview */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Interactive CAD Lab
            </h2>
            <p className="text-[15px] text-[#475569]">
              Drag sliders to see real-time geometric behavior and review examiner notes right beside the blueprint.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLab('joint')}
            className="text-sm font-medium text-[#0B5FFF] hover:text-[#0049D6] cursor-pointer whitespace-nowrap shrink-0"
          >
            Jump to Joint DOF Simulator
          </button>
        </div>

        <InteractiveCadLab compact />
      </section>

      {/* High-Yield Features Quick Jump */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Most Asked Practical Viva Features
          </h2>
          <p className="text-[15px] text-[#475569]">
            Start with these high-yield tools examiners test first during hands-on modeling and oral questioning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-[#E2E6EC]">
          {featuredHighYield.map((feat) => {
            const mastered = masteredIds.has(feat.id);
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => onOpenFeature(feat)}
                className="group py-5 border-b border-[#E2E6EC] text-left flex flex-col gap-2 hover:bg-white/70 transition-colors px-2 -mx-2 rounded cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                    {feat.name}
                  </span>
                  {mastered ? (
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
                  ) : feat.shortcut ? (
                    <kbd className="font-mono text-xs text-[#64748B] shrink-0">
                      {feat.shortcut}
                    </kbd>
                  ) : null}
                </div>
                <p className="text-sm text-[#475569] leading-relaxed line-clamp-2">
                  {feat.summary}
                </p>
                <p className="text-xs text-[#64748B]">
                  {WORKSPACES.find((w) => w.id === feat.workspace)?.shortLabel} · {feat.vivaQA.length} Q&A
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Examiner "Difference Between" Comparison Tables */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Classic "Difference Between" Viva Tables
          </h2>
          <p className="text-[15px] text-[#475569]">
            Direct side-by-side comparisons for the exact oral questions examiners ask most often.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COMPARISONS.map((comp) => (
            <div
              key={comp.id}
              className="bg-white border border-[#E2E6EC] rounded-lg overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-[#E2E6EC]">
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  {comp.title}
                </h3>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F8FA] border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                      <th className="py-2.5 px-4 w-[28%]">Criteria</th>
                      <th className="py-2.5 px-4 w-[36%]">{comp.leftLabel}</th>
                      <th className="py-2.5 px-4 w-[36%]">{comp.rightLabel}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0F2F5]">
                    {comp.rows.map((row) => (
                      <tr key={row.criterion}>
                        <td className="py-2.5 px-4 font-medium text-[#0F172A] align-top">
                          {row.criterion}
                        </td>
                        <td className="py-2.5 px-4 text-[#475569] align-top">
                          {row.left}
                        </td>
                        <td className="py-2.5 px-4 text-[#475569] align-top">
                          {row.right}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3 bg-[#F7F8FA] border-t border-[#E2E6EC] text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">Viva Tip: </span>
                {comp.examinerTip}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
