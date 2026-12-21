export type WorkspaceId =
  | 'core'
  | 'sketch'
  | 'constraints'
  | 'solid-create'
  | 'solid-modify'
  | 'construction'
  | 'assemble'
  | 'inspect'
  | 'surface'
  | 'form'
  | 'sheet-metal'
  | 'mesh'
  | 'drawing'
  | 'render-anim-sim-cam';

export interface WorkspaceMeta {
  id: WorkspaceId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface VivaQA {
  question: string;
  answer: string;
}

export interface FusionFeature {
  id: string;
  name: string;
  workspace: WorkspaceId;
  menuPath: string;
  shortcut?: string;
  highYield: boolean;
  difficulty: 'Core' | 'Intermediate' | 'Advanced';
  summary: string;
  definition: string;
  keyOptions: string[];
  workflow: string[];
  vivaQA: VivaQA[];
  commonMistake: string;
  labPreset?: 'extrude' | 'revolve' | 'fillet' | 'shell' | 'pattern' | 'joint';
}

export interface ShortcutItem {
  key: string;
  command: string;
  context: string;
  category: 'Navigation' | 'Sketch' | 'Solid & Modify' | 'Assembly & Inspect' | 'General';
}

export interface ComparisonItem {
  id: string;
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: {
    criterion: string;
    left: string;
    right: string;
  }[];
  examinerTip: string;
}

export interface FileFormatItem {
  extension: string;
  name: string;
  type: 'Native' | 'Neutral 3D' | 'Mesh' | '2D Vector' | 'Documentation';
  purpose: string;
}

export interface QuizQuestion {
  id: string;
  workspace: WorkspaceId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const WORKSPACES: WorkspaceMeta[] = [
  {
    id: 'core',
    label: 'Interface & Core Concepts',
    shortLabel: 'Core UI',
    description: 'Browser tree, parametric timeline, components, bodies, origin planes, and user parameters.',
  },
  {
    id: 'sketch',
    label: 'Sketch (2D Drafting)',
    shortLabel: 'Sketch',
    description: 'Lines, arcs, splines, polygons, patterns, trimming, offsets, projections, and dimensions.',
  },
  {
    id: 'constraints',
    label: 'Sketch Constraints',
    shortLabel: 'Constraints',
    description: 'All 12 geometric constraints that lock degrees of freedom and maintain design intent.',
  },
  {
    id: 'solid-create',
    label: 'Solid — Create',
    shortLabel: 'Solid Create',
    description: 'Extrude, Revolve, Sweep, Loft, Hole, Thread, Rib, Web, Emboss, Pattern, and primitives.',
  },
  {
    id: 'solid-modify',
    label: 'Solid — Modify',
    shortLabel: 'Solid Modify',
    description: 'Press Pull, Fillet, Chamfer, Shell, Draft, Combine, Split Body, Move/Copy, and Materials.',
  },
  {
    id: 'construction',
    label: 'Construction Geometry',
    shortLabel: 'Construct',
    description: 'Reference planes, axes, and points used to build features at arbitrary angles or locations.',
  },
  {
    id: 'assemble',
    label: 'Assemble & Joints',
    shortLabel: 'Assemble',
    description: 'Components, all 7 joint types, As-Built Joints, Motion Links, Motion Studies, and Contact Sets.',
  },
  {
    id: 'inspect',
    label: 'Inspect & Analysis',
    shortLabel: 'Inspect',
    description: 'Measure, Interference, Section Analysis, Zebra, Curvature, Draft Analysis, and Mass Properties.',
  },
  {
    id: 'surface',
    label: 'Surface Workspace',
    shortLabel: 'Surface',
    description: 'Zero-thickness open geometry tools: Patch, Ruled, Stitch, Unstitch, Trim, Extend, and Offset.',
  },
  {
    id: 'form',
    label: 'Form (T-Splines)',
    shortLabel: 'Form',
    description: 'Organic freeform subdivision sculpting, Edit Form, Bridge, Crease, Symmetry, and B-Rep conversion.',
  },
  {
    id: 'sheet-metal',
    label: 'Sheet Metal',
    shortLabel: 'Sheet Metal',
    description: 'Flange, Bend, K-Factor rules, Unfold/Refold, Flat Pattern, Relief Cuts, and DXF export.',
  },
  {
    id: 'mesh',
    label: 'Mesh Workspace',
    shortLabel: 'Mesh',
    description: 'STL/OBJ/3MF import, Face Groups, Prismatic conversion, Remesh, Reduce, Repair, and Plane Cut.',
  },
  {
    id: 'drawing',
    label: '2D Engineering Drawing',
    shortLabel: 'Drawing',
    description: 'Orthographic projection, Section & Detail views, GD&T, Dimensions, BOM Parts List, and Title Block.',
  },
  {
    id: 'render-anim-sim-cam',
    label: 'Render, Animation, Simulation & CAM',
    shortLabel: 'Render / Sim / CAM',
    description: 'Photorealistic rendering, exploded animations, FEA stress studies, CNC toolpaths, and G-code.',
  },
];

export const ASSETS = {
  hero: '/src/assets/images/hero_fusion_cad_1797816196348.jpg',
  solidSketch: '/src/assets/images/workspace_solid_sketch_1797816194886.jpg',
  surfaceForm: '/src/assets/images/workspace_surface_form_1797816191993.jpg',
  assemblyJoints: '/src/assets/images/workspace_assembly_joints_1797816195167.jpg',
  drawingCam: '/src/assets/images/workspace_drawing_cam_1797816195833.jpg',
};
