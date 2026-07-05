import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent } from 'react';
import { motion } from 'motion/react';
import { Rotate3d, Layers, Cpu, Compass, Info, ShieldCheck } from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  label?: string;
  category?: string;
}

interface Connection {
  from: number;
  to: number;
  color?: string;
  dashed?: boolean;
}

export default function CADViewer() {
  const [viewMode, setViewMode] = useState<'wireframe' | 'solid' | 'exploded'>('wireframe');
  const [yaw, setYaw] = useState<number>(-35);
  const [pitch, setPitch] = useState<number>(-20);
  const [activePart, setActivePart] = useState<string>('all');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [propellerAngle, setPropellerAngle] = useState<number>(0);

  // Spin the propellers continuously in CAD mode
  useEffect(() => {
    let animationId: number;
    const animate = () => {
      setPropellerAngle((prev) => (prev + 12) % 360);
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Slowly rotate when not dragging
  useEffect(() => {
    if (!isDragging) {
      const interval = setInterval(() => {
        setYaw((prev) => (prev + 0.2) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging]);

  // Define 3D model of a UAV (Quad-Rotor Hybrid)
  // Coordinates around (0,0,0) center of gravity
  const getModelData = (): { vertices: Point3D[]; lines: Connection[] } => {
    // Offset values based on viewMode
    const exp = viewMode === 'exploded' ? 1.6 : 1.0;

    const vertices: Point3D[] = [
      // Central Fuselage Avionics Hub (Vertices 0-7)
      { x: -30, y: -20, z: -15 * exp, category: 'core', label: 'Avionics Avionics Core' },
      { x: 30, y: -20, z: -15 * exp, category: 'core' },
      { x: 30, y: 20, z: -15 * exp, category: 'core' },
      { x: -30, y: 20, z: -15 * exp, category: 'core' },
      { x: -30, y: -20, z: 15 * exp, category: 'core' },
      { x: 30, y: -20, z: 15 * exp, category: 'core' },
      { x: 30, y: 20, z: 15 * exp, category: 'core' },
      { x: -30, y: 20, z: 15 * exp, category: 'core' },

      // Front Camera Sensor Mount (Vertices 8-9)
      { x: 45 * exp, y: -8, z: 0, category: 'sensor', label: 'Payload Camera & Gimbal' },
      { x: 45 * exp, y: 8, z: 0, category: 'sensor' },

      // Carbon Fiber Structural Arms (Vertices 10-17)
      // Arm 1 (Front Right)
      { x: 20, y: 15, z: 0, category: 'frame' },
      { x: 95 * exp, y: 75 * exp, z: 5, category: 'frame', label: 'Propulsion Arm (FR)' },
      // Arm 2 (Front Left)
      { x: 20, y: -15, z: 0, category: 'frame' },
      { x: 95 * exp, y: -75 * exp, z: 5, category: 'frame', label: 'Propulsion Arm (FL)' },
      // Arm 3 (Back Left)
      { x: -20, y: -15, z: 0, category: 'frame' },
      { x: -95 * exp, y: -75 * exp, z: 5, category: 'frame', label: 'Propulsion Arm (BL)' },
      // Arm 4 (Back Right)
      { x: -20, y: 15, z: 0, category: 'frame' },
      { x: -95 * exp, y: 75 * exp, z: 5, category: 'frame', label: 'Propulsion Arm (BR)' },

      // Rotor Motors (Vertices 18-21)
      { x: 95 * exp, y: 75 * exp, z: 18 * exp, category: 'motor', label: 'Motor 1 (FR)' },
      { x: 95 * exp, y: -75 * exp, z: 18 * exp, category: 'motor', label: 'Motor 2 (FL)' },
      { x: -95 * exp, y: -75 * exp, z: 18 * exp, category: 'motor', label: 'Motor 3 (BL)' },
      { x: -95 * exp, y: 75 * exp, z: 18 * exp, category: 'motor', label: 'Motor 4 (BR)' },

      // Landing Gear / Skids (Vertices 22-25)
      { x: -25, y: -18, z: -35 * exp, category: 'skid', label: 'Carbon Fiber Skid (L)' },
      { x: 25, y: -18, z: -35 * exp, category: 'skid' },
      { x: -25, y: 18, z: -35 * exp, category: 'skid', label: 'Carbon Fiber Skid (R)' },
      { x: 25, y: 18, z: -35 * exp, category: 'skid' },
    ];

    // Propeller dynamic blades
    const radProp = propellerAngle * Math.PI / 180;
    const propLength = 32;

    const motorIndices = [18, 19, 20, 21];
    const baseLen = vertices.length;

    motorIndices.forEach((motorIdx, i) => {
      const motor = vertices[motorIdx];
      // Propeller Blade Left Tip
      const dir = i % 2 === 0 ? 1 : -1;
      const dx = Math.cos(radProp * dir) * propLength;
      const dy = Math.sin(radProp * dir) * propLength;
      vertices.push({
        x: motor.x + dx,
        y: motor.y + dy,
        z: motor.z + 2,
        category: 'propeller',
        label: `Rotor Blade ${i + 1}`,
      });
      // Propeller Blade Right Tip
      vertices.push({
        x: motor.x - dx,
        y: motor.y - dy,
        z: motor.z + 2,
        category: 'propeller',
      });
    });

    const lines: Connection[] = [
      // Fuselage Box bottom ring
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0 },
      // Fuselage Box top ring
      { from: 4, to: 5 }, { from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 4 },
      // Fuselage Box vertical pillars
      { from: 0, to: 4 }, { from: 1, to: 5 }, { from: 2, to: 6 }, { from: 3, to: 7 },

      // Sensor Payload mount
      { from: 1, to: 8 }, { from: 2, to: 9 }, { from: 8, to: 9 },

      // Arms to central chassis
      { from: 10, to: 11 }, { from: 12, to: 13 }, { from: 14, to: 15 }, { from: 16, to: 17 },

      // Motor connections on arm tips
      { from: 11, to: 18 }, { from: 13, to: 19 }, { from: 15, to: 20 }, { from: 17, to: 21 },

      // Skid landing runners
      { from: 22, to: 23 }, { from: 24, to: 25 },
      // Skid supports
      { from: 0, to: 22 }, { from: 1, to: 23 }, { from: 3, to: 24 }, { from: 2, to: 25 },
    ];

    // Propeller rotor lines
    for (let i = 0; i < 4; i++) {
      const idx = baseLen + i * 2;
      lines.push({ from: idx, to: idx + 1, color: '#C4A46A' });
      lines.push({ from: motorIndices[i], to: idx, color: '#EAE6DF', dashed: true });
    }

    return { vertices, lines };
  };

  const project = (point: Point3D) => {
    // Rotation calculations in 3D
    const cosY = Math.cos((yaw * Math.PI) / 180);
    const sinY = Math.sin((yaw * Math.PI) / 180);
    const cosP = Math.cos((pitch * Math.PI) / 180);
    const sinP = Math.sin((pitch * Math.PI) / 180);

    // Yaw rotation around Z axis
    let x1 = point.x * cosY - point.y * sinY;
    let y1 = point.x * sinY + point.y * cosY;
    let z1 = point.z;

    // Pitch rotation around X axis
    let x2 = x1;
    let y2 = y1 * cosP - z1 * sinP;
    let z2 = y1 * sinP + z1 * cosP;

    // Orthographic projection scale
    const scale = 1.35;
    const screenX = 180 + x2 * scale;
    const screenY = 160 - y2 * scale; // invert Y for screen space

    return { x: screenX, y: screenY, z: z2 };
  };

  const handleMouseDown = (e: ReactMouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: ReactMouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setYaw((prev) => (prev + dx * 0.5) % 360);
    setPitch((prev) => Math.max(-80, Math.min(10, prev - dy * 0.5)));
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const { vertices, lines } = getModelData();
  const projectedPoints = vertices.map((v) => ({
    ...project(v),
    category: v.category,
    label: v.label,
  }));

  const partsMeta = [
    { id: 'all', title: 'Full UAV System Assembly', weight: '1420g', material: 'Toray T700 Carbon Fiber & Aerobalsa' },
    { id: 'core', title: 'Avionics Control Core', weight: '220g', material: 'Carbon composite case, STM32 MCU, RTOS' },
    { id: 'frame', title: 'Symmetrical Quad Arms', weight: '340g', material: '16mm 3K Carbon Fiber Twill tubes' },
    { id: 'motor', title: 'Brushless Outrunner Motors', weight: '410g', material: 'Aviation Aluminum, Neodymium Magnets' },
    { id: 'propeller', title: 'Aero Propeller Assembly', weight: '65g', material: 'Glass-reinforced nylon / Carbon matrix' },
    { id: 'skid', title: 'Absorptive Landing Skids', weight: '140g', material: 'Spring-tempered aerospace alloy and TPU' },
  ];

  const currentMeta = partsMeta.find((p) => p.id === activePart) || partsMeta[0];

  return (
    <div id="cad-section" className="bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl p-6 lg:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">CAD Workspace</span>
          <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">UAV Mechanical Drafting</h3>
          <p className="text-[#6E7072] text-sm font-sans mt-1">
            Interactive Solidworks-styled wireframe schematic. Drag in space to rotate coordinates.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['wireframe', 'solid', 'exploded'] as const).map((mode) => (
            <button
              key={mode}
              id={`cad-btn-${mode}`}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 font-mono text-xs rounded transition-all tracking-wider ${
                viewMode === mode
                  ? 'bg-[#1F2022] text-[#FDFCF7]'
                  : 'bg-transparent text-[#6E7072] border border-[#EAE6DF] hover:bg-[#F3EFE9]'
              }`}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* The 3D Rendering Area */}
        <div className="lg:col-span-7 bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg overflow-hidden relative min-h-[380px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing shadow-inner">
          {/* Engineering blueprint background elements */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#EFEBE4_1px,transparent_1px),linear-gradient(to_bottom,#EFEBE4_1px,transparent_1px)] bg-[size:40px_40px] opacity-60" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#EFEBE4_1px,transparent_1px),linear-gradient(to_bottom,#EFEBE4_1px,transparent_1px)] bg-[size:8px_8px] opacity-35" />
          
          {/* Technical drafting metadata margins */}
          <div className="absolute top-3 left-4 font-mono text-[9px] text-[#A6A4A0] flex gap-4 uppercase tracking-wider">
            <span>MODEL: RA-25X ADVANCED</span>
            <span>SCALE: 1:12.5</span>
          </div>
          <div className="absolute bottom-3 left-4 font-mono text-[9px] text-[#A6A4A0] flex flex-col gap-1">
            <span>YAW: {Math.round(yaw)}°</span>
            <span>PITCH: {Math.round(pitch)}°</span>
          </div>
          <div className="absolute bottom-3 right-4 font-mono text-[9px] text-[#A6A4A0] uppercase">
            <span>DRAFT: AUTONOMOUS UAV</span>
          </div>

          <div
            ref={containerRef}
            className="relative w-[360px] h-[320px] z-10 flex items-center justify-center"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <svg width="360" height="320" className="overflow-visible pointer-events-none">
              {/* Draw Axis Indicator in bottom corner */}
              <g transform="translate(45, 275)" opacity="0.6">
                <circle r="2" fill="#1F2022" />
                {/* Z Axis */}
                <line x1="0" y1="0" x2="0" y2="-20" stroke="#EF4444" strokeWidth="1.5" />
                <text x="3" y="-18" className="font-mono text-[8px] fill-[#EF4444]">Z</text>
                {/* X & Y relative indicator */}
                <line x1="0" y1="0" x2="16" y2="8" stroke="#3B82F6" strokeWidth="1.5" />
                <text x="18" y="11" className="font-mono text-[8px] fill-[#3B82F6]">X</text>
                <line x1="0" y1="0" x2="-14" y2="10" stroke="#10B981" strokeWidth="1.5" />
                <text x="-22" y="12" className="font-mono text-[8px] fill-[#10B981]">Y</text>
              </g>

              {/* Draw connections/lines */}
              {lines.map((line, idx) => {
                const fromP = projectedPoints[line.from];
                const toP = projectedPoints[line.to];
                if (!fromP || !toP) return null;

                // Highlight status
                const isFromActive = activePart === 'all' || fromP.category === activePart;
                const isToActive = activePart === 'all' || toP.category === activePart;
                const isHighlighted = isFromActive && isToActive;

                let strokeColor = line.color || '#1F2022';
                if (!isHighlighted) strokeColor = '#E2DDD5';
                else if (activePart !== 'all') strokeColor = '#C4A46A';

                const strokeWidth = isHighlighted ? (activePart !== 'all' ? 2 : 1.2) : 0.6;

                return (
                  <line
                    key={idx}
                    x1={fromP.x}
                    y1={fromP.y}
                    x2={toP.x}
                    y2={toP.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={line.dashed ? '3,3' : undefined}
                    opacity={isHighlighted ? 0.95 : 0.45}
                  />
                );
              })}

              {/* Draw node vertices (only main labeled ones or category relevant) */}
              {projectedPoints.map((p, idx) => {
                const isMainNode = p.label !== undefined;
                const isActive = activePart === 'all' || p.category === activePart;
                
                if (!isActive && !isMainNode) return null;

                const nodeColor = isActive 
                  ? (p.category === 'propeller' ? '#C4A46A' : '#1F2022') 
                  : '#CBC5BB';
                
                const radius = isMainNode ? (isActive ? 3.5 : 2.5) : (isActive ? 1.5 : 1);

                return (
                  <g key={idx}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={radius}
                      fill={nodeColor}
                      opacity={isActive ? 1 : 0.5}
                    />
                    {/* Draw part labels floating on hover/active */}
                    {isMainNode && p.label && activePart === p.category && (
                      <g className="transition-all duration-300">
                        <line
                          x1={p.x}
                          y1={p.y}
                          x2={p.x + 35}
                          y2={p.y - 25}
                          stroke="#C4A46A"
                          strokeWidth="0.8"
                        />
                        <rect
                          x={p.x + 35}
                          y={p.y - 38}
                          width={p.label.length * 5.2 + 10}
                          height="16"
                          fill="#FAF9F5"
                          stroke="#C4A46A"
                          strokeWidth="0.8"
                          rx="2"
                        />
                        <text
                          x={p.x + 40}
                          y={p.y - 27}
                          className="font-mono text-[8px] font-medium fill-[#1F2022] tracking-wide uppercase"
                        >
                          {p.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="absolute right-4 bottom-4 bg-[#FDFCF7]/90 px-3 py-1.5 border border-[#EAE6DF] rounded text-[10px] font-mono text-[#6E7072] flex items-center gap-1.5 backdrop-blur-sm shadow-sm">
            <Rotate3d size={11} className="text-[#C4A46A]" />
            <span>DRAG SCREEN TO ROTATE CAD MODEL</span>
          </div>
        </div>

        {/* Part Inspection controls & specifications */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-[#1F2022] font-semibold tracking-wide border-b border-[#EAE6DF] pb-2 flex items-center gap-2">
              <Layers size={16} className="text-[#C4A46A]" /> Structural Component Inspector
            </h4>

            <div className="grid grid-cols-2 gap-2">
              {partsMeta.map((p) => (
                <button
                  key={p.id}
                  id={`part-tab-${p.id}`}
                  onClick={() => setActivePart(p.id)}
                  className={`p-2.5 text-left rounded border transition-all flex flex-col ${
                    activePart === p.id
                      ? 'bg-[#FAF9F5] border-[#C4A46A] shadow-sm'
                      : 'bg-transparent border-[#EAE6DF] hover:bg-[#FAF9F5]/50'
                  }`}
                >
                  <span className="font-mono text-[9px] text-[#A6A4A0] uppercase tracking-wider">
                    {p.id === 'all' ? 'System' : `SPEC_ID: ${p.id.toUpperCase()}`}
                  </span>
                  <span className="font-serif text-xs font-semibold text-[#1F2022] mt-0.5 leading-tight">
                    {p.title.split(' ')[0]} {p.title.split(' ').slice(1).join(' ')}
                  </span>
                </button>
              ))}
            </div>

            <motion.div
              key={activePart}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-4 space-y-3 shadow-inner"
            >
              <div className="flex justify-between items-center">
                <span className="font-serif font-medium text-sm text-[#1F2022]">
                  {currentMeta.title}
                </span>
                <span className="bg-[#1F2022]/5 text-[#C4A46A] font-mono text-[10px] px-2 py-0.5 rounded border border-[#EAE6DF]/40 font-medium">
                  READY FOR BUILD
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1 border-t border-[#EAE6DF]/70">
                <div>
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-wider">Target Weight</span>
                  <span className="font-mono text-xs font-semibold text-[#1F2022]">{currentMeta.weight}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-wider">Material Grade</span>
                  <span className="font-mono text-xs font-semibold text-[#1F2022]">{currentMeta.material}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-wider mb-1">Engineering Notes</span>
                <p className="text-[11px] text-[#6E7072] font-sans leading-relaxed">
                  {activePart === 'all' && 'Fully optimized quad-copter assembly developed inside Solidworks. Features symmetrical carbon-fiber layout for balance, heavy payload distribution, and lightweight aerobalsa reinforcing skins.'}
                  {activePart === 'core' && 'Holds Flight Controller, microcomputer, custom power distribution, and telemetry. Enclosed in a custom carbon case to shield electromagnetism from ESCs.'}
                  {activePart === 'frame' && 'Stiff, vibration-absorbative weave carbon arms. Engineered via FEA structural analysis to avoid harmonic resonance with propeller frequency.'}
                  {activePart === 'motor' && 'Premium brushless high-torque motors selected for high-altitude lift curves, with customized aluminum base mounts for cooling airflow.'}
                  {activePart === 'propeller' && 'High-aspect-ratio optimized prop blades. Features low-drag airfoil designs to maximize aerodynamic coefficient and flight duration.'}
                  {activePart === 'skid' && 'Tapered elastic carbon structures that isolate shocks. Angles outward to provide maximum landing footprint, preventing roll-overs.'}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#EAE6DF] flex gap-3 items-center">
            <div className="p-2 bg-[#C4A46A]/10 rounded border border-[#C4A46A]/20">
              <Compass size={16} className="text-[#C4A46A]" />
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#A6A4A0] tracking-wider uppercase font-semibold">CAD Integration</p>
              <p className="text-xs text-[#6E7072] font-sans">
                Models prepared for 3D printing & CNC carbon routers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
