import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

export type LabPreset = 'extrude' | 'revolve' | 'fillet' | 'shell' | 'pattern' | 'joint';

interface InteractiveCadLabProps {
  initialPreset?: LabPreset;
  compact?: boolean;
}

const LAB_TABS: { id: LabPreset; label: string }[] = [
  { id: 'extrude', label: 'Extrude' },
  { id: 'revolve', label: 'Revolve' },
  { id: 'fillet', label: 'Fillet & Chamfer' },
  { id: 'shell', label: 'Shell' },
  { id: 'pattern', label: 'Pattern' },
  { id: 'joint', label: 'Joints (DOF)' },
];

type JointKind = 'Rigid' | 'Revolute' | 'Slider' | 'Cylindrical' | 'Pin-Slot' | 'Planar' | 'Ball';

const JOINT_INFO: Record<
  JointKind,
  { dof: number; trans: string; rot: string; example: string }
> = {
  Rigid: { dof: 0, trans: 'None', rot: 'None', example: 'Welded flange, bolted bracket' },
  Revolute: { dof: 1, trans: 'None', rot: '1 axis (Z)', example: 'Door hinge, wheel on axle, gear' },
  Slider: { dof: 1, trans: '1 axis (X/Z)', rot: 'None', example: 'Hydraulic piston, drawer rail' },
  Cylindrical: { dof: 2, trans: '1 axis (Z)', rot: 'Same axis (Z)', example: 'Telescoping shaft, bolt in smooth hole' },
  'Pin-Slot': { dof: 2, trans: '1 axis (X)', rot: 'Perpendicular (Z)', example: 'Crank-slot linkage, cam follower' },
  Planar: { dof: 3, trans: '2 axes (X, Y)', rot: '1 axis (Z)', example: 'Part sliding freely on a flat table' },
  Ball: { dof: 3, trans: 'None', rot: '3 axes (X, Y, Z)', example: 'Joystick, tie-rod ball joint, tripod head' },
};

export function InteractiveCadLab({
  initialPreset = 'extrude',
  compact = false,
}: InteractiveCadLabProps) {
  const [preset, setPreset] = useState<LabPreset>(initialPreset);

  // Extrude state
  const [extrudeDist, setExtrudeDist] = useState(55);
  const [extrudeTaper, setExtrudeTaper] = useState(8);
  const [extrudeSymmetric, setExtrudeSymmetric] = useState(false);

  // Revolve state
  const [revolveAngle, setRevolveAngle] = useState(270);
  const [revolveBore, setRevolveBore] = useState(22);

  // Fillet / Chamfer state
  const [edgeMode, setEdgeMode] = useState<'fillet' | 'chamfer'>('fillet');
  const [edgeSize, setEdgeSize] = useState(28);

  // Shell state
  const [wallThick, setWallThick] = useState(14);
  const [shellOpenTop, setShellOpenTop] = useState(true);

  // Pattern state
  const [patternMode, setPatternMode] = useState<'circular' | 'rectangular'>('circular');
  const [patternCount, setPatternCount] = useState(8);
  const [patternRadius, setPatternRadius] = useState(92);

  // Joint state
  const [jointKind, setJointKind] = useState<JointKind>('Revolute');
  const [jointPlaying, setJointPlaying] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setPreset(initialPreset);
  }, [initialPreset]);

  useEffect(() => {
    if (preset !== 'joint' || !jointPlaying) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setPhase(((now - start) / 2800) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preset, jointPlaying]);

  const resetActive = () => {
    if (preset === 'extrude') {
      setExtrudeDist(55);
      setExtrudeTaper(8);
      setExtrudeSymmetric(false);
    } else if (preset === 'revolve') {
      setRevolveAngle(270);
      setRevolveBore(22);
    } else if (preset === 'fillet') {
      setEdgeMode('fillet');
      setEdgeSize(28);
    } else if (preset === 'shell') {
      setWallThick(14);
      setShellOpenTop(true);
    } else if (preset === 'pattern') {
      setPatternMode('circular');
      setPatternCount(8);
      setPatternRadius(92);
    } else {
      setJointKind('Revolute');
      setJointPlaying(true);
      setPhase(0);
    }
  };

  return (
    <div className="space-y-6">
      {!compact && (
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Interactive CAD Feature Lab
          </h1>
          <p className="text-[15px] text-[#475569] leading-relaxed">
            Adjust real Fusion 360 parameters below to visualize how Extrude, Revolve, Fillet, Shell, Patterns, and all 7 Joints transform geometry and degrees of freedom.
          </p>
        </div>
      )}

      {/* Segmented Feature Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg w-fit max-w-full overflow-x-auto">
        {LAB_TABS.map((tab) => {
          const active = preset === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPreset(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Two-zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Live Technical Drafting Canvas */}
        <div className="lg:col-span-8 bg-white border border-[#E2E6EC] rounded-lg overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-[#E2E6EC] flex items-center justify-between gap-4 text-xs text-[#64748B]">
            <span className="font-medium text-[#0F172A]">
              {preset === 'extrude' && 'Extrude — Orthographic Side & Isometric Preview'}
              {preset === 'revolve' && 'Revolve — Axisymmetric Cross-Section & Arc Sweep'}
              {preset === 'fillet' &&
                (edgeMode === 'fillet'
                  ? 'Fillet (F) — Rounded Tangent Stress-Relief Edge'
                  : 'Chamfer — Flat Angled Bevel Edge')}
              {preset === 'shell' && 'Shell — Cross-Section A–A Uniform Wall View'}
              {preset === 'pattern' &&
                (patternMode === 'circular'
                  ? 'Circular Pattern — Bolt Circle Array (PCD)'
                  : 'Rectangular Pattern — 2D Linear Grid')}
              {preset === 'joint' && `Joint (J) — ${jointKind} Kinematic Motion (${JOINT_INFO[jointKind].dof} DOF)`}
            </span>
            <button
              type="button"
              onClick={resetActive}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0B5FFF] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="flex-1 min-h-[340px] sm:min-h-[380px] drafting-grid-fine flex items-center justify-center p-4 sm:p-6">
            {preset === 'extrude' && (
              <ExtrudeSvg
                distance={extrudeDist}
                taper={extrudeTaper}
                symmetric={extrudeSymmetric}
              />
            )}
            {preset === 'revolve' && (
              <RevolveSvg angle={revolveAngle} bore={revolveBore} />
            )}
            {preset === 'fillet' && (
              <FilletChamferSvg mode={edgeMode} size={edgeSize} />
            )}
            {preset === 'shell' && (
              <ShellSvg thickness={wallThick} openTop={shellOpenTop} />
            )}
            {preset === 'pattern' && (
              <PatternSvg
                mode={patternMode}
                count={patternCount}
                radius={patternRadius}
              />
            )}
            {preset === 'joint' && <JointSvg kind={jointKind} phase={phase} />}
          </div>
        </div>

        {/* Right: Parameter Controls & Viva Concept Note */}
        <div className="lg:col-span-4 bg-white border border-[#E2E6EC] rounded-lg p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <h3 className="text-base font-semibold text-[#0F172A]">
              Parameters & Options
            </h3>

            {preset === 'extrude' && (
              <>
                <SliderControl
                  label="Distance"
                  value={extrudeDist}
                  unit="mm"
                  min={15}
                  max={95}
                  onChange={setExtrudeDist}
                />
                <SliderControl
                  label="Taper Angle"
                  value={extrudeTaper}
                  unit="°"
                  min={-15}
                  max={25}
                  onChange={setExtrudeTaper}
                />
                <div className="flex items-center justify-between pt-2 border-t border-[#F0F2F5]">
                  <span className="text-sm text-[#334155]">Direction</span>
                  <div className="flex items-center gap-1 p-0.5 bg-[#F0F2F5] rounded-md">
                    <button
                      type="button"
                      onClick={() => setExtrudeSymmetric(false)}
                      className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                        !extrudeSymmetric
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#64748B]'
                      }`}
                    >
                      One Side
                    </button>
                    <button
                      type="button"
                      onClick={() => setExtrudeSymmetric(true)}
                      className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                        extrudeSymmetric
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#64748B]'
                      }`}
                    >
                      Symmetric
                    </button>
                  </div>
                </div>
                <VivaNote
                  title="Exam Check"
                  body={`Positive taper narrows the extrusion outward for mold release draft. In Symmetric mode, Half Length gives ${extrudeDist * 2} mm total thickness while Whole Length keeps ${extrudeDist} mm total.`}
                />
              </>
            )}

            {preset === 'revolve' && (
              <>
                <SliderControl
                  label="Sweep Angle"
                  value={revolveAngle}
                  unit="°"
                  min={45}
                  max={360}
                  onChange={setRevolveAngle}
                />
                <SliderControl
                  label="Inner Bore Radius"
                  value={revolveBore}
                  unit="mm"
                  min={0}
                  max={45}
                  onChange={setRevolveBore}
                />
                <VivaNote
                  title="Exam Check"
                  body="Only sketch HALF of the symmetric cross-section on one side of the axis line. Leaving a gap from the axis creates an inner bore hole automatically."
                />
              </>
            )}

            {preset === 'fillet' && (
              <>
                <div className="flex items-center gap-1 p-1 bg-[#F0F2F5] rounded-md">
                  <button
                    type="button"
                    onClick={() => setEdgeMode('fillet')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded cursor-pointer ${
                      edgeMode === 'fillet'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#64748B]'
                    }`}
                  >
                    Fillet (Rounded)
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdgeMode('chamfer')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded cursor-pointer ${
                      edgeMode === 'chamfer'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#64748B]'
                    }`}
                  >
                    Chamfer (45° Bevel)
                  </button>
                </div>
                <SliderControl
                  label={edgeMode === 'fillet' ? 'Fillet Radius (R)' : 'Chamfer Distance (D)'}
                  value={edgeSize}
                  unit="mm"
                  min={4}
                  max={54}
                  onChange={setEdgeSize}
                />
                <VivaNote
                  title="Stress Concentration Insight"
                  body={
                    edgeMode === 'fillet'
                      ? 'Fillets eliminate sharp 90° notches, distributing bending stress smoothly and matching cylindrical CNC milling cutters.'
                      : 'Chamfers create a flat angled bevel ideal for deburring sharp edges and acting as a self-centering lead-in on mating shafts.'
                  }
                />
              </>
            )}

            {preset === 'shell' && (
              <>
                <SliderControl
                  label="Wall Thickness (t)"
                  value={wallThick}
                  unit="mm"
                  min={4}
                  max={30}
                  onChange={setWallThick}
                />
                <div className="flex items-center justify-between pt-2 border-t border-[#F0F2F5]">
                  <span className="text-sm text-[#334155]">Remove Top Face</span>
                  <div className="flex items-center gap-1 p-0.5 bg-[#F0F2F5] rounded-md">
                    <button
                      type="button"
                      onClick={() => setShellOpenTop(true)}
                      className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                        shellOpenTop
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#64748B]'
                      }`}
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => setShellOpenTop(false)}
                      className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                        !shellOpenTop
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#64748B]'
                      }`}
                    >
                      Sealed
                    </button>
                  </div>
                </div>
                <VivaNote
                  title="Order of Operations"
                  body="Apply outer body Fillets BEFORE Shell so interior corners automatically inherit concentric radii, keeping wall thickness uniform everywhere."
                />
              </>
            )}

            {preset === 'pattern' && (
              <>
                <div className="flex items-center gap-1 p-1 bg-[#F0F2F5] rounded-md">
                  <button
                    type="button"
                    onClick={() => setPatternMode('circular')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded cursor-pointer ${
                      patternMode === 'circular'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#64748B]'
                    }`}
                  >
                    Circular
                  </button>
                  <button
                    type="button"
                    onClick={() => setPatternMode('rectangular')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded cursor-pointer ${
                      patternMode === 'rectangular'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#64748B]'
                    }`}
                  >
                    Rectangular
                  </button>
                </div>
                <SliderControl
                  label={patternMode === 'circular' ? 'Hole Quantity' : 'Grid Count (per row)'}
                  value={patternCount}
                  unit=""
                  min={patternMode === 'circular' ? 3 : 2}
                  max={patternMode === 'circular' ? 16 : 6}
                  onChange={setPatternCount}
                />
                <SliderControl
                  label={patternMode === 'circular' ? 'Bolt Circle Radius (PCD/2)' : 'Spacing'}
                  value={patternRadius}
                  unit="mm"
                  min={56}
                  max={108}
                  onChange={setPatternRadius}
                />
                <VivaNote
                  title="Exam Tip"
                  body="Always set Object Type to Features when repeating a single cut hole on a flange, and prefer 3D Feature Patterns over complex Sketch Patterns."
                />
              </>
            )}

            {preset === 'joint' && (
              <>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(JOINT_INFO) as JointKind[]).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setJointKind(kind)}
                      className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors text-left cursor-pointer ${
                        jointKind === kind
                          ? 'bg-[#E8F0FF] border-[#0B5FFF] text-[#0B5FFF]'
                          : 'bg-white border-[#E2E6EC] text-[#334155] hover:bg-[#F7F8FA]'
                      }`}
                    >
                      {kind} · {JOINT_INFO[kind].dof} DOF
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[#64748B]">Motion Preview</span>
                  <button
                    type="button"
                    onClick={() => setJointPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F0F2F5] hover:bg-[#E2E6EC] text-[#0F172A] rounded-md cursor-pointer"
                  >
                    {jointPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> Play
                      </>
                    )}
                  </button>
                </div>

                <div className="text-xs space-y-1.5 pt-2 border-t border-[#E2E6EC]">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Translation</span>
                    <span className="font-mono text-[#0F172A]">{JOINT_INFO[jointKind].trans}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Rotation</span>
                    <span className="font-mono text-[#0F172A]">{JOINT_INFO[jointKind].rot}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748B] shrink-0">Example</span>
                    <span className="text-right text-[#334155]">{JOINT_INFO[jointKind].example}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderControl({
  label,
  value,
  unit,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  onChange: (val: number) => void;
}) {
  return (
    <label className="block space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-[#334155] font-medium">{label}</span>
        <span className="font-mono text-xs font-semibold text-[#0B5FFF] tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#0B5FFF] cursor-pointer"
      />
    </label>
  );
}

function VivaNote({ title, body }: { title: string; body: string }) {
  return (
    <div className="p-3.5 bg-[#F7F8FA] border border-[#E2E6EC] rounded-md space-y-1">
      <p className="text-xs font-semibold text-[#0F172A]">{title}</p>
      <p className="text-xs text-[#475569] leading-relaxed">{body}</p>
    </div>
  );
}

/* ========== LIVE TECHNICAL SVG DIAGRAMS ========== */

function ExtrudeSvg({
  distance,
  taper,
  symmetric,
}: {
  distance: number;
  taper: number;
  symmetric: boolean;
}) {
  const baseY = symmetric ? 175 : 235;
  const upH = symmetric ? distance * 0.95 : distance * 1.65;
  const downH = symmetric ? distance * 0.95 : 0;
  const topW = Math.max(24, 100 - Math.tan((taper * Math.PI) / 180) * upH * 0.75);
  const botW = symmetric ? topW : 100;
  const cx = 260;

  return (
    <svg viewBox="0 0 520 310" className="w-full max-w-[560px] h-auto">
      {/* Sketch Plane Baseline */}
      <line x1="70" y1={baseY} x2="450" y2={baseY} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="74" y={baseY - 8} fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
        Sketch Plane (XY)
      </text>

      {/* Extruded Solid Polygon */}
      {symmetric ? (
        <>
          <polygon
            points={`${cx - topW},${baseY - upH} ${cx + topW},${baseY - upH} ${cx + 100},${baseY} ${cx + botW},${baseY + downH} ${cx - botW},${baseY + downH} ${cx - 100},${baseY}`}
            fill="#E8F0FF"
            stroke="#0B5FFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1={cx - 100} y1={baseY} x2={cx + 100} y2={baseY} stroke="#0B5FFF" strokeWidth="1.5" strokeDasharray="4 4" />
        </>
      ) : (
        <polygon
          points={`${cx - topW},${baseY - upH} ${cx + topW},${baseY - upH} ${cx + 100},${baseY} ${cx - 100},${baseY}`}
          fill="#E8F0FF"
          stroke="#0B5FFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* Extrusion Dimension Callout */}
      <line x1={cx + 125} y1={baseY - upH} x2={cx + 125} y2={baseY + downH} stroke="#0F172A" strokeWidth="1.2" />
      <line x1={cx + 118} y1={baseY - upH} x2={cx + 132} y2={baseY - upH} stroke="#0F172A" strokeWidth="1.2" />
      <line x1={cx + 118} y1={baseY + downH} x2={cx + 132} y2={baseY + downH} stroke="#0F172A" strokeWidth="1.2" />
      <text
        x={cx + 136}
        y={baseY - upH / 2 + downH / 2 + 4}
        fontSize="12"
        fontWeight="600"
        fill="#0F172A"
        fontFamily="IBM Plex Mono, monospace"
      >
        {symmetric ? `${distance * 2} mm` : `${distance} mm`}
      </text>

      {/* Taper angle label */}
      <text x={cx - topW} y={baseY - upH - 12} fontSize="11" fill="#0B5FFF" fontFamily="IBM Plex Mono, monospace">
        Taper: {taper}°
      </text>

      {/* Up arrow */}
      <line x1={cx} y1={baseY - upH} x2={cx} y2={baseY - upH - 28} stroke="#0B5FFF" strokeWidth="2" />
      <polygon points={`${cx},${baseY - upH - 36} ${cx - 5},${baseY - upH - 25} ${cx + 5},${baseY - upH - 25}`} fill="#0B5FFF" />
    </svg>
  );
}

function RevolveSvg({ angle, bore }: { angle: number; bore: number }) {
  const cx = 260;
  const cy = 160;
  const outerR = 104;
  const innerR = Math.max(8, bore * 1.45);
  const rad = ((angle - 90) * Math.PI) / 180;
  const largeArc = angle > 180 ? 1 : 0;

  const ox = cx + outerR * Math.cos(rad);
  const oy = cy + outerR * Math.sin(rad);
  const ix = cx + innerR * Math.cos(rad);
  const iy = cy + innerR * Math.sin(rad);

  const ringPath =
    angle >= 360
      ? `M ${cx} ${cy - outerR} A ${outerR} ${outerR} 0 1 1 ${cx - 0.01} ${cy - outerR} Z M ${cx} ${cy - innerR} A ${innerR} ${innerR} 0 1 0 ${cx - 0.01} ${cy - innerR} Z`
      : `M ${cx} ${cy - outerR} A ${outerR} ${outerR} 0 ${largeArc} 1 ${ox} ${oy} L ${ix} ${iy} A ${innerR} ${innerR} 0 ${largeArc} 0 ${cx} ${cy - innerR} Z`;

  return (
    <svg viewBox="0 0 520 320" className="w-full max-w-[540px] h-auto">
      {/* Revolution Sweep */}
      <path d={ringPath} fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2" fillRule="evenodd" />

      {/* Center axis */}
      <line x1={cx} y1="26" x2={cx} y2="294" stroke="#B45309" strokeWidth="1.5" strokeDasharray="10 4 2 4" />
      <text x={cx + 8} y="38" fontSize="11" fill="#B45309" fontFamily="IBM Plex Mono, monospace">
        Axis (Centerline)
      </text>

      {/* Initial Sketch Half Profile */}
      <rect
        x={cx}
        y={cy - outerR}
        width="8"
        height={outerR - innerR}
        fill="#0B5FFF"
        rx="1"
      />
      <line x1="82" y1={cy - outerR + 30} x2={cx - 4} y2={cy - outerR + 30} stroke="#64748B" strokeWidth="1" />
      <text x="68" y={cy - outerR + 24} fontSize="11" fill="#334155" fontFamily="IBM Plex Mono, monospace">
        Half Profile
      </text>

      {/* Bore indicator */}
      <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
      <text x={cx + 12} y="286" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
        Sweep: {angle}° · Bore Ø{bore * 2} mm
      </text>
    </svg>
  );
}

function FilletChamferSvg({ mode, size }: { mode: 'fillet' | 'chamfer'; size: number }) {
  const s = size * 1.6;
  const x0 = 130;
  const y0 = 70;
  const w = 260;
  const h = 180;

  const path =
    mode === 'fillet'
      ? `M ${x0} ${y0 + h} L ${x0} ${y0 + s} Q ${x0} ${y0} ${x0 + s} ${y0} L ${x0 + w - s} ${y0} Q ${x0 + w} ${y0} ${x0 + w} ${y0 + s} L ${x0 + w} ${y0 + h} Z`
      : `M ${x0} ${y0 + h} L ${x0} ${y0 + s} L ${x0 + s} ${y0} L ${x0 + w - s} ${y0} L ${x0 + w} ${y0 + s} L ${x0 + w} ${y0 + h} Z`;

  return (
    <svg viewBox="0 0 520 310" className="w-full max-w-[540px] h-auto">
      {/* Original Sharp Corner Reference */}
      <rect
        x={x0}
        y={y0}
        width={w}
        height={h}
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      <path d={path} fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Callout */}
      {mode === 'fillet' ? (
        <>
          <circle cx={x0 + s} cy={y0 + s} r={s} fill="none" stroke="#B45309" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={x0 + s} y1={y0 + s} x2={x0 + s * 0.3} y2={y0 + s * 0.3} stroke="#B45309" strokeWidth="1.5" />
          <text x={x0 - 6} y={y0 - 14} fontSize="12" fontWeight="600" fill="#B45309" fontFamily="IBM Plex Mono, monospace">
            R {size} mm (Tangent Arc)
          </text>
        </>
      ) : (
        <>
          <text x={x0 - 6} y={y0 - 14} fontSize="12" fontWeight="600" fill="#B45309" fontFamily="IBM Plex Mono, monospace">
            {size} mm × 45° (Equal Distance)
          </text>
        </>
      )}

      <text x={x0 + w / 2} y={y0 + h + 28} textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
        Dashed line = Original sharp edge before {mode === 'fillet' ? 'Fillet' : 'Chamfer'}
      </text>
    </svg>
  );
}

function ShellSvg({ thickness, openTop }: { thickness: number; openTop: boolean }) {
  const x = 120;
  const y = 70;
  const w = 280;
  const h = 170;
  const t = thickness * 1.9;
  const r = 24;
  const innerR = Math.max(4, r - t * 0.65);

  return (
    <svg viewBox="0 0 520 310" className="w-full max-w-[540px] h-auto">
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#0B5FFF" strokeWidth="1.4" strokeOpacity="0.45" />
        </pattern>
      </defs>

      {/* Outer solid boundary */}
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#hatch)" stroke="#0B5FFF" strokeWidth="2.5" />

      {/* Hollow interior */}
      {openTop ? (
        <rect
          x={x + t}
          y={y - 4}
          width={w - t * 2}
          height={h - t + 4}
          rx={innerR}
          fill="#FFFFFF"
          stroke="#0B5FFF"
          strokeWidth="2"
        />
      ) : (
        <rect
          x={x + t}
          y={y + t}
          width={w - t * 2}
          height={h - t * 2}
          rx={innerR}
          fill="#FFFFFF"
          stroke="#0B5FFF"
          strokeWidth="2"
        />
      )}

      {/* Mask top gap cleanly for open shell */}
      {openTop && (
        <rect x={x + t + 1} y={y - 6} width={w - t * 2 - 2} height={12} fill="#FFFFFF" />
      )}

      {/* Wall thickness dimension */}
      <line x1={x} y1={y + h / 2} x2={x + t} y2={y + h / 2} stroke="#B45309" strokeWidth="2" />
      <text x={x - 10} y={y + h / 2 - 10} textAnchor="end" fontSize="11" fontWeight="600" fill="#B45309" fontFamily="IBM Plex Mono, monospace">
        t = {thickness} mm
      </text>

      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="12" fill="#475569" fontFamily="IBM Plex Mono, monospace">
        {openTop ? 'Hollow Open Cavity' : 'Sealed Internal Cavity'}
      </text>
      <text x={x + w / 2} y={y + h + 28} textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
        Section A–A · Uniform Concentric Wall Thickness
      </text>
    </svg>
  );
}

function PatternSvg({
  mode,
  count,
  radius,
}: {
  mode: 'circular' | 'rectangular';
  count: number;
  radius: number;
}) {
  const cx = 260;
  const cy = 158;

  if (mode === 'circular') {
    const angles = Array.from({ length: count }, (_, i) => (i * 2 * Math.PI) / count - Math.PI / 2);
    return (
      <svg viewBox="0 0 520 316" className="w-full max-w-[520px] h-auto">
        <circle cx={cx} cy={cy} r={radius + 26} fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={34} fill="#FFFFFF" stroke="#0B5FFF" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#B45309" strokeWidth="1.2" strokeDasharray="6 4" />

        {angles.map((a, idx) => {
          const hx = cx + radius * Math.cos(a);
          const hy = cy + radius * Math.sin(a);
          return (
            <circle
              key={idx}
              cx={hx}
              cy={hy}
              r={10}
              fill="#FFFFFF"
              stroke={idx === 0 ? '#B45309' : '#0B5FFF'}
              strokeWidth={idx === 0 ? 2.5 : 1.8}
            />
          );
        })}

        <text x={cx} y={304} textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">
          {count}× Holes · Pitch Circle Diameter (PCD): {radius * 2} mm · Seed highlighted amber
        </text>
      </svg>
    );
  }

  const cols = count;
  const rows = 2;
  const stepX = Math.min(62, (radius - 20) * 0.72);
  const startX = cx - ((cols - 1) * stepX) / 2;
  const startY = cy - 36;

  return (
    <svg viewBox="0 0 520 316" className="w-full max-w-[520px] h-auto">
      <rect
        x={startX - 34}
        y={startY - 36}
        width={(cols - 1) * stepX + 68}
        height={144}
        rx="10"
        fill="#E8F0FF"
        stroke="#0B5FFF"
        strokeWidth="2"
      />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={startX + c * stepX}
            cy={startY + r * 72}
            r={11}
            fill="#FFFFFF"
            stroke={r === 0 && c === 0 ? '#B45309' : '#0B5FFF'}
            strokeWidth={r === 0 && c === 0 ? 2.5 : 1.8}
          />
        ))
      )}
      <text x={cx} y={304} textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">
        {cols} × {rows} Grid ({cols * rows} Instances) · Seed highlighted amber
      </text>
    </svg>
  );
}

function JointSvg({ kind, phase }: { kind: JointKind; phase: number }) {
  const s = Math.sin(phase * Math.PI * 2);
  const c = Math.cos(phase * Math.PI * 2);
  const cx = 260;
  const cy = 158;

  return (
    <svg viewBox="0 0 520 316" className="w-full max-w-[520px] h-auto">
      {/* Grounded Base Plate */}
      <rect x="130" y="218" width="260" height="22" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
      <text x="260" y="262" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">
        Grounded Base Component (Fixed)
      </text>

      {kind === 'Rigid' && (
        <g>
          <rect x="200" y="138" width="120" height="80" rx="6" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
          <circle cx="260" cy="178" r="10" fill="#B45309" />
          <text x="260" y="114" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
            Locked: 0 DOF
          </text>
        </g>
      )}

      {kind === 'Revolute' && (
        <g transform={`translate(${cx}, 178) rotate(${s * 55})`}>
          <rect x="-18" y="-92" width="36" height="110" rx="18" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="9" fill="#B45309" />
        </g>
      )}

      {kind === 'Slider' && (
        <g>
          <line x1="150" y1="184" x2="370" y2="184" stroke="#64748B" strokeWidth="4" strokeDasharray="8 4" />
          <rect
            x={cx - 42 + s * 78}
            y="148"
            width="84"
            height="58"
            rx="6"
            fill="#E8F0FF"
            stroke="#0B5FFF"
            strokeWidth="2.5"
          />
          <circle cx={cx + s * 78} cy="177" r="7" fill="#B45309" />
        </g>
      )}

      {kind === 'Cylindrical' && (
        <g>
          <rect x="242" y="70" width="36" height="148" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          <g transform={`translate(${cx}, ${135 + s * 42})`}>
            <rect x="-56" y="-18" width="112" height="36" rx="12" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
            <ellipse cx={c * 24} cy="0" rx="6" ry="12" fill="#B45309" />
          </g>
        </g>
      )}

      {kind === 'Pin-Slot' && (
        <g>
          <rect x="148" y="160" width="224" height="36" rx="18" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <g transform={`translate(${cx + s * 72}, 178) rotate(${s * 42})`}>
            <rect x="-14" y="-82" width="28" height="96" rx="14" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="8" fill="#B45309" />
          </g>
        </g>
      )}

      {kind === 'Planar' && (
        <g>
          <rect x="150" y="74" width="220" height="130" rx="6" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="6 4" />
          <g transform={`translate(${cx + s * 52}, ${140 + c * 28}) rotate(${s * 35})`}>
            <rect x="-34" y="-22" width="68" height="44" rx="5" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="6" fill="#B45309" />
          </g>
        </g>
      )}

      {kind === 'Ball' && (
        <g>
          <circle cx={cx} cy={176} r="28" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <g transform={`translate(${cx}, 176) rotate(${s * 36})`}>
            <rect x="-9" y="-96" width="18" height="96" rx="9" fill="#E8F0FF" stroke="#0B5FFF" strokeWidth="2.5" />
            <circle cx="0" cy="-96" r="14" fill="#0B5FFF" />
          </g>
          <circle cx={cx} cy={176} r="14" fill="#B45309" />
        </g>
      )}

      <text x="260" y="36" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
        {kind} Joint · {JOINT_INFO[kind].dof} Degree{JOINT_INFO[kind].dof === 1 ? '' : 's'} of Freedom
      </text>
    </svg>
  );
}
