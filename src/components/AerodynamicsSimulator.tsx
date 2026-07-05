import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wind, Activity, AlertTriangle, HelpCircle, CheckCircle } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  speed: number;
  color: string;
  size: number;
  offsetY: number;
}

export default function AerodynamicsSimulator() {
  const [aoa, setAoa] = useState<number>(6); // Angle of Attack in degrees (-10 to 24)
  const [camber, setCamber] = useState<number>(4); // Camber rating (0 to 8)
  const [windSpeed, setWindSpeed] = useState<number>(45); // m/s
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Calculate aerodynamics coefficients based on real-world formulas
  const rad = (aoa * Math.PI) / 180;
  
  // Thin airfoil theory approximation: Cl = 2 * pi * (alpha + 2 * camber_pct)
  const clBase = 2 * Math.PI * (rad + (camber / 100) * 0.4);
  // Introduce stall behavior at > 16 degrees
  const isStalled = aoa > 15;
  const cl = isStalled 
    ? Math.max(0.2, clBase * Math.exp(-(aoa - 15) * 0.15)) 
    : clBase;

  // Cd = Cd0 + Cl^2 / (pi * AR * e)
  const cd0 = 0.015;
  const cd = cd0 + (cl * cl) / (Math.PI * 6 * 0.85);

  // Lift-to-Drag ratio
  const lOverD = cd > 0 ? cl / cd : 0;

  // Initialize wind tunnel particles
  useEffect(() => {
    const particles: Particle[] = [];
    const count = 65;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 450,
        y: Math.random() * 240,
        speed: (Math.random() * 0.5 + 0.8) * 3,
        color: '#9BB5C9',
        size: Math.random() * 1.5 + 1,
        offsetY: Math.random() * 20 - 10,
      });
    }
    particlesRef.current = particles;
  }, []);

  // Frame animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Background
      ctx.strokeStyle = '#F2EDE4';
      ctx.lineWidth = 0.5;
      const gridSize = 20;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Airfoil parameters
      const cx = canvas.width / 2; // Center X
      const cy = canvas.height / 2; // Center Y
      const chord = 140; // Wing length

      // Airfoil rotation translation matrix
      const rotatePoint = (px: number, py: number, angleDegrees: number) => {
        const theta = (angleDegrees * Math.PI) / 180;
        const dx = px - cx;
        const dy = py - cy;
        return {
          x: cx + dx * Math.cos(theta) - dy * Math.sin(theta),
          y: cy + dx * Math.sin(theta) + dy * Math.cos(theta),
        };
      };

      // Generate airfoil profile vertices
      const nacaVertices: { x: number; y: number }[] = [];
      const steps = 30;
      const thickness = 18; // Wing thickness

      for (let i = 0; i <= steps; i++) {
        const xPct = i / steps; // 0 to 1
        const xCoord = cx - chord / 2 + xPct * chord;

        // Symmetric thickness NACA teardrop shape
        const yThick = thickness * (
          0.2969 * Math.sqrt(xPct) -
          0.1260 * xPct -
          0.3516 * xPct * xPct +
          0.2843 * Math.pow(xPct, 3) -
          0.1015 * Math.pow(xPct, 4)
        );

        // Camber bending curve
        const yCamber = camber * 3.5 * Math.sin(Math.PI * xPct);

        nacaVertices.push({ x: xCoord, y: cy - yThick + yCamber });
      }

      for (let i = steps; i >= 0; i--) {
        const xPct = i / steps;
        const xCoord = cx - chord / 2 + xPct * chord;
        const yThick = thickness * (
          0.2969 * Math.sqrt(xPct) -
          0.1260 * xPct -
          0.3516 * xPct * xPct +
          0.2843 * Math.pow(xPct, 3) -
          0.1015 * Math.pow(xPct, 4)
        );
        const yCamber = camber * 3.5 * Math.sin(Math.PI * xPct);

        nacaVertices.push({ x: xCoord, y: cy + yThick + yCamber });
      }

      // Rotate all airfoil vertices based on Angle of Attack
      const rotatedVertices = nacaVertices.map(v => rotatePoint(v.x, v.y, aoa));

      // Draw Pressure Field Glow (visualize Lift generation)
      // Upper suction area is low pressure (gold/amber color), bottom compression is high pressure (blue/slate)
      const gradient = ctx.createLinearGradient(
        cx - 20, cy - 60,
        cx + 10, cy + 60
      );
      if (cl > 0) {
        gradient.addColorStop(0, 'rgba(196, 164, 106, 0.12)'); // Upper low pressure
        gradient.addColorStop(0.5, 'rgba(253, 252, 247, 0)');
        gradient.addColorStop(1, 'rgba(74, 93, 110, 0.08)');  // Lower high pressure
      } else {
        gradient.addColorStop(0, 'rgba(74, 93, 110, 0.08)');
        gradient.addColorStop(0.5, 'rgba(253, 252, 247, 0)');
        gradient.addColorStop(1, 'rgba(196, 164, 106, 0.12)');
      }

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 100, 0, Math.PI * 2);
      ctx.fill();

      // Draw Lift and Drag Force Vectors
      const forceScale = 60;
      const clForce = cl * forceScale;
      const cdForce = cd * forceScale * 4;

      // Center of pressure (roughly 1/4 chord)
      const cop = rotatePoint(cx - chord / 4, cy, aoa);

      // Lift Vector (perpendicular to incoming wind, i.e., straight up)
      ctx.beginPath();
      ctx.strokeStyle = '#C4A46A';
      ctx.lineWidth = 2.5;
      ctx.moveTo(cop.x, cop.y);
      ctx.lineTo(cop.x, cop.y - clForce);
      ctx.stroke();

      // Lift Arrow Head
      ctx.fillStyle = '#C4A46A';
      ctx.beginPath();
      ctx.moveTo(cop.x - 4, cop.y - clForce);
      ctx.lineTo(cop.x + 4, cop.y - clForce);
      ctx.lineTo(cop.x, cop.y - clForce - (cl > 0 ? 6 : -6));
      ctx.fill();

      // Drag Vector (parallel to incoming wind, i.e., straight right)
      ctx.beginPath();
      ctx.strokeStyle = '#E05A47';
      ctx.lineWidth = 1.8;
      ctx.moveTo(cop.x, cop.y);
      ctx.lineTo(cop.x + cdForce, cop.y);
      ctx.stroke();

      // Drag Arrow Head
      ctx.fillStyle = '#E05A47';
      ctx.beginPath();
      ctx.moveTo(cop.x + cdForce, cop.y - 4);
      ctx.lineTo(cop.x + cdForce, cop.y + 4);
      ctx.lineTo(cop.x + cdForce + 6, cop.y);
      ctx.fill();

      // Label force vectors
      ctx.font = '9px monospace';
      ctx.fillStyle = '#C4A46A';
      ctx.fillText(`LIFT (Cl = ${cl.toFixed(2)})`, cop.x - 35, cop.y - clForce - 10);
      ctx.fillStyle = '#E05A47';
      ctx.fillText(`DRAG`, cop.x + cdForce + 10, cop.y + 3);

      // Move and draw airflow particles
      const particles = particlesRef.current;
      particles.forEach((p) => {
        // Move particle rightwards
        p.x += p.speed * (windSpeed / 30);

        // Wrap around boundary
        if (p.x > canvas.width + 10) {
          p.x = -10;
          p.y = Math.random() * canvas.height;
        }

        // Apply streamline deflection based on airfoil geometry
        // Calculate horizontal offset from chord center
        const dx = p.x - cx;
        const dy = p.y - cy;
        const distToCenter = Math.sqrt(dx * dx + dy * dy);

        let deflectedY = p.y;

        // Only deflect if particle is within wing horizontal zone
        if (p.x > cx - chord - 20 && p.x < cx + chord + 60) {
          // Streamline deflection mathematical proxy
          const influence = Math.max(0, 1 - distToCenter / 130);
          
          // Deflection factor scales with angle of attack and camber
          const aoaDeflection = (aoa * 1.5) * influence;
          const camberDeflection = (camber * 2) * influence;

          if (isStalled && p.x > cx) {
            // Under Stall conditions (> 15 deg), upper airflow separates and becomes turbulent
            if (p.y < cy) {
              // Turbulent wiggly motion
              deflectedY += Math.sin(p.x * 0.15 + Date.now() * 0.02) * (aoa * 0.4) * influence;
              p.color = '#E05A47'; // Color red to show turbulence
            } else {
              deflectedY += (aoaDeflection * 0.4) + camberDeflection;
              p.color = '#9BB5C9';
            }
          } else {
            // Laminar deflection
            // Particles going above bend up, particles going below bend down
            const pathSplitting = p.y < cy ? -22 : 15;
            deflectedY += (pathSplitting * 0.3 + aoaDeflection * 0.4 + camberDeflection) * influence;
            p.color = '#9BB5C9';
          }
        }

        // Draw particle
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, deflectedY, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Airfoil Solid Shape
      ctx.fillStyle = '#FAF9F5';
      ctx.strokeStyle = isStalled ? '#E05A47' : '#1F2022';
      ctx.lineWidth = 1.8;
      ctx.beginPath();

      if (rotatedVertices.length > 0) {
        ctx.moveTo(rotatedVertices[0].x, rotatedVertices[0].y);
        for (let i = 1; i < rotatedVertices.length; i++) {
          ctx.lineTo(rotatedVertices[i].x, rotatedVertices[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Draw chord line dashed
      if (rotatedVertices.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = '#A6A4A0';
        ctx.lineWidth = 0.5;
        ctx.setLineDash([4, 4]);
        ctx.moveTo(rotatedVertices[0].x, rotatedVertices[0].y);
        // Trailing edge
        const trailing = rotatedVertices[Math.floor(rotatedVertices.length / 2)];
        ctx.lineTo(trailing.x, trailing.y);
        ctx.stroke();
        ctx.setLineDash([]); // clear dash
      }

      // Draw stall alert indicator inside canvas
      if (isStalled) {
        ctx.fillStyle = 'rgba(224, 90, 71, 0.08)';
        ctx.fillRect(15, 15, 120, 32);
        ctx.strokeStyle = 'rgba(224, 90, 71, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(15, 15, 120, 32);
        
        ctx.font = 'bold 9px sans-serif';
        ctx.fillStyle = '#E05A47';
        ctx.fillText('STALL WARNING', 25, 28);
        ctx.font = '8px monospace';
        ctx.fillText('FLOW SEPARATION', 25, 40);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [aoa, camber, windSpeed, cl, cd, isStalled]);

  return (
    <div id="aerodynamics-section" className="bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl p-6 lg:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Aerospace R&D</span>
          <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">Virtual Wind Tunnel</h3>
          <p className="text-[#6E7072] text-sm font-sans mt-1">
            Compute lift and drag coefficients in real-time under high-speed laminar airflow conditions.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#FAF9F5] px-3 py-1.5 border border-[#EAE6DF] rounded-lg">
          <Wind size={15} className="text-[#C4A46A] animate-pulse" />
          <span className="font-mono text-xs text-[#1F2022]">NACA-0012 Profile Solver</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Interactive Controls */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="font-serif text-md text-[#1F2022] font-semibold tracking-wide border-b border-[#EAE6DF] pb-2 flex items-center gap-2">
              <Activity size={15} className="text-[#C4A46A]" /> Aerodynamic Variables
            </h4>

            {/* Slider 1: Angle of Attack */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#6E7072] uppercase tracking-wider">Angle of Attack (AoA)</span>
                <span className={`font-semibold ${isStalled ? 'text-[#E05A47]' : 'text-[#1F2022]'}`}>
                  {aoa > 0 ? `+${aoa}` : aoa}°
                </span>
              </div>
              <input
                id="aoa-slider"
                type="range"
                min="-10"
                max="24"
                value={aoa}
                onChange={(e) => setAoa(parseInt(e.target.value))}
                className="w-full accent-[#C4A46A] cursor-ew-resize bg-[#EAE6DF] h-1 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[9px] text-[#A6A4A0] font-mono">
                <span>-10° CRUISE</span>
                <span>0° LEVEL</span>
                <span>+15° MAX LIFT</span>
                <span>+24° STALL</span>
              </div>
            </div>

            {/* Slider 2: Wing Camber */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#6E7072] uppercase tracking-wider">Airfoil Camber (Curvature)</span>
                <span className="font-semibold text-[#1F2022]">
                  {camber}% chord
                </span>
              </div>
              <input
                id="camber-slider"
                type="range"
                min="0"
                max="8"
                value={camber}
                onChange={(e) => setCamber(parseInt(e.target.value))}
                className="w-full accent-[#C4A46A] cursor-ew-resize bg-[#EAE6DF] h-1 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[9px] text-[#A6A4A0] font-mono">
                <span>0% (Symmetric)</span>
                <span>4% (Semi-Symmetric)</span>
                <span>8% (High Lift)</span>
              </div>
            </div>

            {/* Slider 3: Air Velocity */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#6E7072] uppercase tracking-wider">Tunnel Wind Speed</span>
                <span className="font-semibold text-[#1F2022]">
                  {windSpeed} m/s
                </span>
              </div>
              <input
                id="windspeed-slider"
                type="range"
                min="15"
                max="75"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseInt(e.target.value))}
                className="w-full accent-[#C4A46A] cursor-ew-resize bg-[#EAE6DF] h-1 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[9px] text-[#A6A4A0] font-mono">
                <span>15 m/s</span>
                <span>45 m/s STANDARD</span>
                <span>75 m/s CRITICAL</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-4 space-y-3 shadow-inner text-xs font-sans">
            <div className="flex items-start gap-2.5">
              {isStalled ? (
                <div className="p-1 bg-[#E05A47]/10 text-[#E05A47] rounded border border-[#E05A47]/20 mt-0.5">
                  <AlertTriangle size={13} />
                </div>
              ) : (
                <div className="p-1 bg-green-50 text-green-700 rounded border border-green-200 mt-0.5">
                  <CheckCircle size={13} />
                </div>
              )}
              <div>
                <span className="font-semibold block text-[#1F2022] mb-0.5">
                  {isStalled ? 'Flow Separation & Stall' : 'Sustained Laminar Flow'}
                </span>
                <p className="text-[#6E7072] text-[11px] leading-relaxed">
                  {isStalled 
                    ? 'At angles above 15°, high suction pressure causes boundary layer flow separation. Lift declines rapidly, drag rises exponentially.'
                    : 'Air streamlines follow the airfoil geometry smoothly, generating substantial lift pressure on the upper camber surface.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Canvas Wind Tunnel */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="border border-[#EAE6DF] rounded-lg overflow-hidden bg-[#FAF9F5] h-[240px] relative shadow-inner">
            <canvas
              ref={canvasRef}
              width="500"
              height="240"
              className="w-full h-full block bg-transparent"
            />
          </div>

          {/* Real-time Telemetry Metrics Board */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-3 text-center shadow-sm">
              <span className="font-mono text-[9px] text-[#6E7072] uppercase tracking-wider block">Lift Coeff (Cl)</span>
              <span className={`font-mono text-lg font-bold block mt-1 ${isStalled ? 'text-[#E05A47]' : 'text-[#C4A46A]'}`}>
                {cl.toFixed(3)}
              </span>
            </div>
            <div className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-3 text-center shadow-sm">
              <span className="font-mono text-[9px] text-[#6E7072] uppercase tracking-wider block">Drag Coeff (Cd)</span>
              <span className="font-mono text-lg font-bold text-[#1F2022] block mt-1">
                {cd.toFixed(4)}
              </span>
            </div>
            <div className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-3 text-center shadow-sm">
              <span className="font-mono text-[9px] text-[#6E7072] uppercase tracking-wider block">L / D Efficiency</span>
              <span className="font-mono text-lg font-bold text-[#4A5D6E] block mt-1">
                {lOverD.toFixed(1)}
              </span>
            </div>
            <div className="bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-3 text-center shadow-sm">
              <span className="font-mono text-[9px] text-[#6E7072] uppercase tracking-wider block">Dynamic Lift</span>
              <span className="font-mono text-lg font-bold text-[#1F2022] block mt-1">
                {Math.max(0, Math.round(1.225 * cl * (windSpeed * windSpeed) * 0.15 * 0.5))} N
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
