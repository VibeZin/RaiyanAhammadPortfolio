import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { Hammer, Cpu, Terminal, Play, Check, ChevronRight } from 'lucide-react';

export default function SkillsGrid() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Micro-interactivities for skills
  // 1. Python State
  const [pythonOutput, setPythonOutput] = useState<string>('>>> Run orbital_trajectory.py');
  const [isRunningPython, setIsRunningPython] = useState(false);

  // 2. C Programming state
  const [leds, setLeds] = useState<boolean[]>([true, false, true, true, false, true, false, false]);

  const runPythonSimulation = () => {
    setIsRunningPython(true);
    setPythonOutput('Calculating orbital vectors...');
    setTimeout(() => {
      setPythonOutput('Trajectory calculated!\nApogee: 142.5 km\nPerigee: 89.2 km\nDelta-V: 2.14 km/s');
      setIsRunningPython(false);
    }, 1200);
  };

  const toggleLed = (idx: number) => {
    const next = [...leds];
    next[idx] = !next[idx];
    setLeds(next);
  };

  return (
    <div id="skills-section" className="space-y-8">
      <div className="border-b border-[#EAE6DF] pb-4">
        <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Technical Expertise</span>
        <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">Drafting & Computing Engine</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS_DATA.map((skill) => {
          const isHovered = hoveredSkill === skill.id;

          return (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-[#C4A46A] relative overflow-hidden group min-h-[290px]"
            >
              {/* Decorative faint background category watermark */}
              <div className="absolute right-3 top-3 font-mono text-[9px] text-[#A6A4A0] uppercase opacity-40 select-none tracking-widest border border-[#EAE6DF] px-1.5 py-0.5 rounded bg-[#FAF9F5]">
                {skill.category}
              </div>

              <div>
                <span className="font-mono text-xs text-[#C4A46A] font-semibold">
                  0{SKILLS_DATA.indexOf(skill) + 1}.
                </span>
                <h4 className="font-serif text-xl text-[#1F2022] font-semibold mt-1">
                  {skill.name}
                </h4>
                <p className="text-xs text-[#6E7072] font-sans mt-2 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Dynamic Interactive Panel per Skill */}
              <div className="mt-6 pt-4 border-t border-[#EAE6DF]/70 h-[100px] flex items-center justify-center relative overflow-hidden bg-[#FAF9F5] rounded-lg border border-[#EAE6DF]">
                {/* 1. UAV Manufacturing Visualizer (Spinning Propeller) */}
                {skill.id === 'skill-uav' && (
                  <div className="flex flex-col items-center justify-center w-full h-full">
                    <svg width="100" height="60" className="overflow-visible">
                      {/* Motor Housing */}
                      <rect x="42" y="24" width="16" height="20" fill="#1F2022" rx="2" />
                      <circle cx="50" cy="24" r="5" fill="#C4A46A" />
                      
                      {/* Spinners */}
                      <g style={{
                        transformOrigin: '50px 24px',
                        animation: `spin ${isHovered ? '0.15s' : '1.2s'} linear infinite`
                      }}>
                        <line x1="15" y1="24" x2="85" y2="24" stroke="#1F2022" strokeWidth="2.5" />
                        <ellipse cx="15" cy="24" rx="6" ry="2" fill="#C4A46A" />
                        <ellipse cx="85" cy="24" rx="6" ry="2" fill="#C4A46A" />
                      </g>
                    </svg>
                    <span className="font-mono text-[8px] text-[#A6A4A0] absolute bottom-1 uppercase tracking-widest">
                      {isHovered ? 'PROP ROTOR VELOCITY: 9200 RPM' : 'HOVER TO SPIN PROPELLER'}
                    </span>
                    <style>{`
                      @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                      }
                    `}</style>
                  </div>
                )}

                {/* 2. Solidworks CAD Visualizer (3D Rotating Wireframe Cube) */}
                {skill.id === 'skill-solidworks' && (
                  <div className="flex flex-col items-center justify-center w-full h-full relative">
                    <svg width="100" height="70" className="overflow-visible">
                      <g style={{
                        transformOrigin: '50px 35px',
                        animation: 'spin3d 8s linear infinite'
                      }}>
                        {/* Front Face */}
                        <polygon points="35,20 65,20 65,50 35,50" fill="none" stroke="#C4A46A" strokeWidth="0.8" />
                        {/* Back Face */}
                        <polygon points="45,10 75,10 75,40 45,40" fill="none" stroke="#1F2022" strokeWidth="0.5" strokeDasharray="2,2" opacity="0.6" />
                        {/* Connecting lines */}
                        <line x1="35" y1="20" x2="45" y2="10" stroke="#1F2022" strokeWidth="0.8" />
                        <line x1="65" y1="20" x2="75" y2="10" stroke="#1F2022" strokeWidth="0.8" />
                        <line x1="65" y1="50" x2="75" y2="40" stroke="#1F2022" strokeWidth="0.8" />
                        <line x1="35" y1="50" x2="45" y2="40" stroke="#1F2022" strokeWidth="0.8" />
                        
                        {/* Axis node highlight */}
                        <circle cx="35" cy="20" r="3" fill="#C4A46A" />
                      </g>
                    </svg>
                    <span className="font-mono text-[8px] text-[#A6A4A0] absolute bottom-1 uppercase tracking-widest">
                      SOLID MODEL PARAMETRICS
                    </span>
                    <style>{`
                      @keyframes spin3d {
                        0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
                        100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
                      }
                    `}</style>
                  </div>
                )}

                {/* 3. Engineering Drawing Visualizer (Geometric blueprint lines) */}
                {skill.id === 'skill-drawing' && (
                  <div className="flex flex-col items-center justify-center w-full h-full relative p-2">
                    <svg width="120" height="60" className="opacity-75">
                      {/* Grid overlay */}
                      <line x1="10" y1="0" x2="10" y2="60" stroke="#EAE6DF" strokeWidth="0.5" />
                      <line x1="40" y1="0" x2="40" y2="60" stroke="#EAE6DF" strokeWidth="0.5" />
                      <line x1="70" y1="0" x2="70" y2="60" stroke="#EAE6DF" strokeWidth="0.5" />
                      <line x1="100" y1="0" x2="100" y2="60" stroke="#EAE6DF" strokeWidth="0.5" />
                      
                      {/* Draft projections */}
                      <circle cx="60" cy="30" r="18" fill="none" stroke="#C4A46A" strokeWidth="1" />
                      <rect x="25" y="15" width="70" height="30" fill="none" stroke="#1F2022" strokeWidth="0.8" />
                      <line x1="10" y1="15" x2="110" y2="15" stroke="#4A5D6E" strokeWidth="0.5" strokeDasharray="3,3" />
                      <line x1="10" y1="45" x2="110" y2="45" stroke="#4A5D6E" strokeWidth="0.5" strokeDasharray="3,3" />
                      <line x1="60" y1="5" x2="60" y2="55" stroke="#EF4444" strokeWidth="0.5" strokeDasharray="4,2" />
                    </svg>
                    <span className="font-mono text-[8px] text-[#A6A4A0] absolute bottom-1 uppercase tracking-widest">
                      ORTHOGRAPHIC LAYOUT PROJECTIONS
                    </span>
                  </div>
                )}

                {/* 4. Python Interactive Script Execution */}
                {skill.id === 'skill-python' && (
                  <div className="w-full h-full flex flex-col justify-between p-2 font-mono text-[8px]">
                    <div className="bg-[#1F2022] text-[#FDFCF7] p-1.5 rounded flex-grow text-left overflow-y-auto max-h-[75px] leading-tight">
                      <pre className="whitespace-pre-wrap">{pythonOutput}</pre>
                    </div>
                    <button
                      id="btn-run-python"
                      onClick={(e) => {
                        e.stopPropagation();
                        runPythonSimulation();
                      }}
                      disabled={isRunningPython}
                      className="absolute bottom-1 right-2 bg-[#C4A46A] hover:bg-[#B39359] text-[#FAF9F5] px-1.5 py-0.5 rounded text-[8px] uppercase font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Play size={6} fill="currentColor" /> Run Script
                    </button>
                  </div>
                )}

                {/* 5. C Programming Microcontroller IO pins */}
                {skill.id === 'skill-c' && (
                  <div className="w-full h-full flex flex-col items-center justify-center p-2">
                    <div className="flex gap-1.5">
                      {leds.map((led, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <button
                            id={`led-pin-${i}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLed(i);
                            }}
                            className={`w-3 h-3 rounded-full border transition-all ${
                              led 
                                ? 'bg-amber-400 border-amber-500 shadow-[0_0_6px_#f59e0b]' 
                                : 'bg-gray-200 border-gray-300'
                            }`}
                          />
                          <span className="font-mono text-[7px] text-[#A6A4A0] scale-90">P{i}</span>
                        </div>
                      ))}
                    </div>
                    <span className="font-mono text-[8px] text-[#A6A4A0] absolute bottom-1 uppercase tracking-widest mt-1">
                      REGISTERS: 0x{leds.map(l => l ? '1' : '0').join('')} (CLICK TO TOGGLE PINS)
                    </span>
                  </div>
                )}
              </div>

              {/* Progress bar and metrics */}
              <div className="space-y-1.5 mt-5">
                <div className="flex justify-between text-[11px] font-mono text-[#6E7072]">
                  <span>TECHNICAL MASTERY</span>
                  <span className="font-bold text-[#1F2022]">{skill.level}%</span>
                </div>
                <div className="w-full bg-[#EAE6DF] h-1.5 rounded overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="bg-[#C4A46A] h-full"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
