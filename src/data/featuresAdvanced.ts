import { FusionFeature } from './types';

export const FEATURES_ADVANCED: FusionFeature[] = [
  // ===== SURFACE WORKSPACE =====
  {
    id: 'surface-core-tools',
    name: 'Surface Modeling (Patch, Stitch, Trim, Offset, Ruled)',
    workspace: 'surface',
    menuPath: 'Surface > Create / Modify',
    highYield: true,
    difficulty: 'Intermediate',
    summary: 'Zero-thickness open sheet geometry used for complex Class-A skins, repair, and mold parting surfaces.',
    definition: 'Surface tools create infinitesimally thin shells (orange/gold inside face, gray outside face) rather than solid volumes. Multiple stitched surfaces that enclose a fully watertight volume automatically turn into a Solid body.',
    keyOptions: ['Patch (Cap open loops with G0/G1/G2 continuity)', 'Ruled (Straight angled extension)', 'Surface Extrude / Revolve / Sweep / Loft', 'Trim / Untrim / Extend', 'Offset Surface', 'Stitch (Joins edges into solid if watertight)', 'Unstitch / Reverse Normal / Merge'],
    workflow: [
      'Create open boundaries using Surface Loft, Sweep, or Patch.',
      'Use Modify > Trim to cut away excess intersecting regions.',
      'Run Modify > Stitch with a tight tolerance—once fully enclosed, the icon turns from an orange Surface body to a solid gray Body.',
    ],
    vivaQA: [
      {
        question: 'How do you convert a set of closed zero-thickness Surface bodies into a Solid body?',
        answer: 'Use Surface > Modify > Stitch to join all bounding edges with watertight tolerance. Fusion automatically solidifies the enclosed volume into a B-Rep Solid.',
      },
      {
        question: 'Why does one side of a Surface body appear yellow/orange while the other looks silver/gray?',
        answer: 'The colors indicate surface normal direction (gray = front/outside, orange/gold = back/inside). Use Reverse Normal if needed.',
      },
    ],
    commonMistake: 'Leaving a microscopic edge gap during Stitch, which produces an open surface instead of a solid body.',
  },

  // ===== FORM (T-SPLINES) =====
  {
    id: 'form-tsplines',
    name: 'Form Workspace (T-Splines Freeform Sculpting)',
    workspace: 'form',
    menuPath: 'Solid > Create > Create Form',
    highYield: true,
    difficulty: 'Intermediate',
    summary: 'Subdivision sculpting environment for organic consumer products, helmets, handles, and bike frames.',
    definition: 'Create Form enters a non-parametric T-Spline environment where you push, pull, rotate, and scale faces, edges, and vertices smoothly like clay. Exiting via Finish Form converts the organic cage into a watertight B-Rep solid usable with standard Solid tools.',
    keyOptions: ['Edit Form (Alt-drag to extrude new faces)', 'Primitives: Box, Cylinder, Quadball, Plane, Torus', 'Insert Edge / Subdivide', 'Crease / Uncrease (Sharp ridges)', 'Bridge (Connect two open rings)', 'Weld Vertices', 'Mirror Internal Symmetry', 'Box Display (Alt+1) vs Smooth Display (Alt+3)'],
    workflow: [
      'Click Create Form and insert a simple primitive (Quadball or Box) with minimal faces.',
      'Use Mirror Internal symmetry so organic edits stay balanced.',
      'Select Modify > Edit Form and drag manipulator handles (hold Alt while dragging to add geometry). Click Finish Form to convert to Solid.',
    ],
    vivaQA: [
      {
        question: 'What is the hotkey combination to toggle between Box View and Smooth View while sculpting T-Splines?',
        answer: 'Alt+1 shows Box Display (reveals self-intersections/star points), Alt+2 shows Control Frame Display, and Alt+3 shows Smooth Display (Ctrl+1/2/3 on macOS).',
      },
      {
        question: 'What happens when you hold Alt while dragging a face in Edit Form?',
        answer: 'It extrudes/adds a brand-new ring of faces smoothly instead of just stretching the existing face.',
      },
    ],
    commonMistake: 'Creating too many faces early on, making smooth organic curvature nearly impossible to control.',
  },

  // ===== SHEET METAL =====
  {
    id: 'sheet-metal-core',
    name: 'Sheet Metal (Flange, Rules, K-Factor, Flat Pattern)',
    workspace: 'sheet-metal',
    menuPath: 'Sheet Metal > Create / Modify',
    highYield: true,
    difficulty: 'Intermediate',
    summary: 'Constant-thickness folded metal enclosures with automatic bend allowance and flat laser-cut DXF export.',
    definition: 'Sheet Metal enforces uniform material thickness governed by Sheet Metal Rules (thickness, bend radius, K-factor, relief shape). Flanges fold edges automatically, Unfold flattens bends temporarily for adding holes across bends, and Create Flat Pattern exports the 1:1 unfolded blank as DXF for laser cutting.',
    keyOptions: ['Flange (Base, Edge, Contour)', 'Bend (Fold along sketch line)', 'Sheet Metal Rules (Thickness, Bend Radius, K-Factor)', 'Corner & Bend Relief Cuts', 'Unfold / Refold (Add features across bend lines)', 'Create Flat Pattern', 'Export DXF for Laser/Plasma Cutting'],
    workflow: [
      'Set Sheet Metal Rules first (e.g., Steel 1.5 mm, K-Factor 0.44).',
      'Create a Base Flange from a flat sketch, then add Edge Flanges along boundary edges.',
      'Use Unfold to cut holes crossing bend lines, then Refold.',
      'Generate Create Flat Pattern and export DXF for CNC laser fabrication.',
    ],
    vivaQA: [
      {
        question: 'What is K-Factor in Sheet Metal bending?',
        answer: 'K-Factor is the ratio of the neutral axis location (measured from the inside bend surface) to the total sheet thickness (t/T, typically 0.33 to 0.50). It accurately predicts how much the metal stretches during bending.',
      },
      {
        question: 'Why use Unfold + Refold instead of editing inside the Flat Pattern?',
        answer: 'Features created inside Flat Pattern only exist in the flattened export and do not fold back onto the 3D bent model. Unfold/Refold applies cuts properly to both bent and flat states.',
      },
    ],
    commonMistake: 'Modeling a bent bracket using plain Extrude/Shell instead of Sheet Metal, losing automatic bend allowance and flat DXF generation.',
  },

  // ===== MESH =====
  {
    id: 'mesh-workspace',
    name: 'Mesh Workspace (STL/OBJ/3MF Edit & Convert)',
    workspace: 'mesh',
    menuPath: 'Mesh > Create / Prepare / Modify',
    highYield: false,
    difficulty: 'Intermediate',
    summary: 'Imports, repairs, simplifies, and converts faceted triangle meshes into editable parametric solids.',
    definition: 'Mesh models (from 3D scanners or STL downloads) consist of triangulated facets instead of smooth B-Rep math. Fusion lets you generate face groups, close holes, reduce triangle count, cut sections, and convert meshes back into solid bodies.',
    keyOptions: ['Insert Mesh (STL/OBJ/3MF)', 'Generate Face Groups', 'Convert Mesh (Faceted / Prismatic / Organic)', 'Repair (Close Holes / Stitch / Rebuild)', 'Remesh & Reduce', 'Plane Cut', 'Direct Edit'],
    workflow: [
      'Import STL via Insert > Insert Mesh and check scale units carefully.',
      'Run Prepare > Generate Face Groups so planar/cylindrical regions are identified cleanly.',
      'Choose Modify > Convert Mesh > Prismatic to recover crisp analytical CAD faces (requires licensed Prismatic option or Faceted fallback).',
    ],
    vivaQA: [
      {
        question: 'What is the fundamental difference between a Mesh Body (STL) and a Solid B-Rep Body?',
        answer: 'A Mesh approximates geometry using flat triangular facets with no true analytical curves. A Solid B-Rep stores exact mathematical surfaces (planes, cylinders, NURBS) with infinite curve resolution.',
      },
    ],
    commonMistake: 'Importing an STL created in inches as millimeters, making the part 25.4× too small.',
  },

  // ===== 2D ENGINEERING DRAWING =====
  {
    id: 'drawing-views',
    name: 'Drawing Views (Base, Projected, Section, Detail, Auxiliary)',
    workspace: 'drawing',
    menuPath: 'Design Dropdown > Drawing > From Design',
    highYield: true,
    difficulty: 'Core',
    summary: 'Creates standard orthographic production blueprints from 3D models with First/Third Angle standards.',
    definition: 'The Drawing workspace generates linked 2D technical sheets (ISO A3/A4 or ASME). Any edit made to the 3D design shows an update alert and refreshes views and dimensions automatically.',
    keyOptions: ['Base View (Orientation, Scale, Style: Hidden Edges)', 'Projected View (Top, Front, Side, Isometric)', 'Section View (Full / Half / Offset / Aligned with hatching)', 'Detail View (Magnified circular callout)', 'Auxiliary View (True shape of inclined face)', 'Broken View (Shortens long uniform shafts)'],
    workflow: [
      'Save the 3D model, then click Design > Drawing > From Design.',
      'Choose ISO (First Angle) or ASME (Third Angle), sheet size (A3/A4), and place Base View.',
      'Project Top/Side/Isometric views, then add Section View through holes to clarify internal walls.',
    ],
    vivaQA: [
      {
        question: 'What is the main difference between First Angle (ISO) and Third Angle (ASME) projection?',
        answer: 'In First Angle (standard in India/Europe), the object sits between the observer and plane—so Top View sits BELOW Front View and Left View sits on the RIGHT. In Third Angle (US), Top View sits ABOVE Front View and Left View sits on the LEFT.',
      },
      {
        question: 'When should you create a Section View vs a Detail View?',
        answer: 'Use a Section View to slice through the part revealing hidden internal bores, walls, and threads clearly with cross-hatching. Use a Detail View to magnify a tiny intricate feature (like a thread undercut or groove) at a larger scale.',
      },
    ],
    commonMistake: 'Placing a First Angle symbol in the title block while arranging projected views in Third Angle layout.',
  },
  {
    id: 'drawing-annotations-bom',
    name: 'Dimensions, GD&T, Center Marks, BOM & Title Block',
    workspace: 'drawing',
    menuPath: 'Drawing > Dimensions / Geometry / Tables',
    highYield: true,
    difficulty: 'Core',
    summary: 'Complete drafting annotations: dimensions, tolerances, GD&T symbols, parts lists, balloons, and exports.',
    definition: 'Completes an engineering blueprint for fabrication. Includes smart linear/angular/radius/diameter dimensions, hole & thread notes, GD&T Feature Control Frames, automatic Parts List (BOM) linked to assembly components, Balloons, and customizable Title Blocks.',
    keyOptions: ['Dimension (D) — Linear, Aligned, Angular, Radial, Diameter, Ordinate', 'Center Mark & Centerline (Symmetry axes)', 'Hole & Thread Note', 'Text Leader & Surface Texture Symbol', 'Datum Identifier & GD&T Feature Control Frame', 'Parts List (BOM) & Balloon Auto-numbering', 'Title Block & Revision Block', 'Export PDF / DWG / DXF / CSV'],
    workflow: [
      'Place Center Marks on every hole and Centerlines on every cylindrical view first.',
      'Add overall, locating, and size dimensions without repeating redundant values.',
      'For assemblies, insert Tables > Parts List (BOM) and Balloons, then Export > PDF.',
    ],
    vivaQA: [
      {
        question: 'What is the difference between a Center Mark and a Centerline in 2D Drawings?',
        answer: 'A Center Mark places a crosshair (+) at the center of a circle/arc (front face of a hole). A Centerline places a long-short dashed axis line along the side view of a cylinder or between two parallel symmetric lines.',
      },
      {
        question: 'What information belongs inside an engineering Drawing Title Block?',
        answer: 'Part/Assembly Name, Drawing Number, Material, Projection Angle Symbol, Scale, Units, Revision, Tolerance standard, Author/Checker names, and Date.',
      },
    ],
    commonMistake: 'Over-dimensioning the drawing with duplicate dimensions across front and top views, violating standard drafting rules.',
  },

  // ===== RENDER, ANIMATION, SIMULATION & CAM =====
  {
    id: 'workspace-render',
    name: 'Render Workspace',
    workspace: 'render-anim-sim-cam',
    menuPath: 'Design Dropdown > Render',
    highYield: false,
    difficulty: 'Core',
    summary: 'Produces photorealistic images using physically based lighting, appearances, decals, and ray tracing.',
    definition: 'Render uses HDR environments, material reflectivity, depth-of-field cameras, and local or cloud ray tracing to generate catalog-ready product visuals. Decals place flat PNG/JPG logos or control panel graphics accurately onto curved faces.',
    keyOptions: ['Setup > Appearance (A)', 'Scene Settings (HDRI Environment, Exposure, Ground Reflections)', 'Decal (Place Logo/Label)', 'Texture Map Controls', 'In-Canvas Render (Local Live Preview)', 'Render (Cloud / Local Final Output)'],
    workflow: [
      'Assign realistic materials and apply product logos via Decal.',
      'Adjust Scene Settings for soft shadows and natural studio lighting.',
      'Use In-Canvas Render to preview before exporting a final high-res PNG.',
    ],
    vivaQA: [
      {
        question: 'Which tool is used to stick a brand logo image onto a curved product surface?',
        answer: 'Decal (found under Insert > Decal in both Design and Render workspaces).',
      },
    ],
    commonMistake: 'Rendering sharp raw CAD edges with zero tiny chamfers/fillets—real parts catch realistic specular highlights on beveled edges.',
  },
  {
    id: 'workspace-animation',
    name: 'Animation Workspace (Exploded Views)',
    workspace: 'render-anim-sim-cam',
    menuPath: 'Design Dropdown > Animation',
    highYield: true,
    difficulty: 'Core',
    summary: 'Creates exploded assembly sequences, trail lines, camera pans, and video walkthroughs for drawings.',
    definition: 'Animation separates assembled components cleanly along disassembly vectors using a keyframe Storyboard without altering real 3D assembly positions. Exploded Storyboards drop directly into 2D Drawings for assembly manuals.',
    keyOptions: ['Storyboard Timeline', 'Transform Components (Move/Rotate)', 'Auto Explode (One Level / All Levels)', 'Trail Lines (Exploded axis guides)', 'View / Camera Keyframes', 'Restore Home', 'Publish Video (AVI / MP4)'],
    workflow: [
      'Switch to Animation workspace and click Transform Components (M).',
      'Drag fasteners, covers, and gears outward along disassembly axes with Trail Lines enabled.',
      'Link the Storyboard into a 2D Drawing Base View to create a professional exploded assembly sheet with Balloons.',
    ],
    vivaQA: [
      {
        question: 'Does moving components apart in the Animation workspace break the Joints back in the Design workspace?',
        answer: 'No. Animation transforms are completely isolated visual keyframes for exploded views and video publishing—the Design assembly stays properly jointed.',
      },
    ],
    commonMistake: 'Trying to delete Joints in the Design workspace just to make an exploded view drawing.',
  },
  {
    id: 'workspace-simulation',
    name: 'Simulation Workspace (FEA)',
    workspace: 'render-anim-sim-cam',
    menuPath: 'Design Dropdown > Simulation',
    highYield: true,
    difficulty: 'Advanced',
    summary: 'Finite Element Analysis (FEA) to predict stress, deformation, vibration modes, heat flow, and Factor of Safety.',
    definition: 'Simulation subdivides the 3D model into a finite tetrahedral mesh to calculate physics numerically before physical prototyping. Static Stress evaluates structural load yield safety using Von Mises stress and Factor of Safety (FOS).',
    keyOptions: ['Static Stress', 'Modal Frequencies (Resonance)', 'Thermal & Thermal Stress', 'Structural Buckling', 'Event Simulation / Shape Optimization', 'Constraints (Fixed, Pin, Frictionless)', 'Loads (Force, Pressure, Moment, Gravity)', 'Safety Factor / Von Mises Stress / Displacement Plots'],
    workflow: [
      'Assign accurate Physical Materials.',
      'Fix mounting holes using Constraints (Fixed / Pin), then apply realistic Force or Pressure Loads.',
      'Run Pre-Check (must show green checkmark), generate Mesh, click Solve, and inspect Factor of Safety (target > 1.5–2.0 for safe mechanical designs).',
    ],
    vivaQA: [
      {
        question: 'What is Factor of Safety (FOS) in a Static Stress simulation?',
        answer: 'FOS = Material Yield Strength / Maximum Applied Von Mises Stress. FOS < 1.0 indicates permanent yielding or failure; FOS ≥ 1.5–2.0 is typical safe engineering practice.',
      },
      {
        question: 'Name the four mandatory setup steps before solving a Static Stress FEA study.',
        answer: '1) Assign Physical Material, 2) Apply Structural Constraints (supports), 3) Apply External Loads, and 4) Define Contacts (if multi-body) and Mesh.',
      },
    ],
    commonMistake: 'Forgetting to apply a Fixed constraint, causing an "unconstrained rigid body" solve error.',
  },
  {
    id: 'workspace-manufacture-cam',
    name: 'Manufacture Workspace (CAM / CNC Toolpaths)',
    workspace: 'render-anim-sim-cam',
    menuPath: 'Design Dropdown > Manufacture',
    highYield: true,
    difficulty: 'Advanced',
    summary: 'Generates CNC milling, turning, laser cutting, and additive toolpaths and exports machine G-code.',
    definition: 'Manufacture translates digital CAD geometry into physical machining instructions. You configure stock dimensions and Work Coordinate System (WCS), assign cutting tools and strategies (Adaptive Clearing, Contour, Facing, Drilling), verify visually with Simulation, and Post-Process into G-code.',
    keyOptions: ['Setup (Stock Size + WCS Origin)', '2D Face / 2D Adaptive Clearing / 2D Pocket / 2D Contour', 'Drilling / Tapping / Boring', '3D Adaptive / Parallel / Scallop', 'Tool Library (End Mill, Ball Nose, Drill)', 'Simulate Toolpath (Collision Check)', 'Post Process (Export .nc / G-code for GRBL, Fanuc, Haas)'],
    workflow: [
      'Create a Setup defining exact raw stock size and Work Coordinate System (WCS) origin.',
      'Add operations in order: Face → Adaptive Roughing → Contour Finishing → Drilling.',
      'Run Simulate to check for tool crashes/gouges, then click Post Process to export G-code.',
    ],
    vivaQA: [
      {
        question: 'What does WCS stand for in Fusion 360 Manufacture (CAM)?',
        answer: 'Work Coordinate System—it tells the CNC machine exactly where X=0, Y=0, Z=0 sits on the physical raw stock block.',
      },
      {
        question: 'What is the advantage of 2D Adaptive Clearing over traditional Pocket clearing?',
        answer: 'Adaptive Clearing maintains a constant tool engagement angle (avoiding sharp full-width corner spikes), allowing deeper cuts, faster material removal, and longer tool life.',
      },
    ],
    commonMistake: 'Setting Z-axis up incorrectly during CAM Setup, causing G-code coordinates to crash or machine upside down.',
  },
];
