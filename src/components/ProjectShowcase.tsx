import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { Compass, Cpu, Layers, ExternalLink, Sliders, Layers3 } from 'lucide-react';

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['all', 'Autonomous Airframe', 'Fixed-Wing UAV', 'Robotic Ground Systems', 'Computational Science'];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  return (
    <div id="projects-section" className="space-y-8">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EAE6DF] pb-4">
        <div>
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Aerospace Logbook</span>
          <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">UAV & Autonomous Blueprints</h3>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 font-mono text-[10px] tracking-wider rounded transition-all uppercase ${
                activeCategory === cat
                  ? 'bg-[#1F2022] text-[#FDFCF7]'
                  : 'bg-transparent text-[#6E7072] border border-[#EAE6DF] hover:bg-[#F3EFE9]'
              }`}
            >
              {cat === 'all' ? 'All Projections' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Layout Grid */}
      <div className="columns-1 md:columns-2 gap-6 space-y-6 [column-fill:_balance] before:box-inherit after:box-inherit">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={`project-card-${project.id}`}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              whileHover={{
                scale: 1.025,
                borderColor: '#C4A46A',
                boxShadow: '0 20px 35px -15px rgba(196, 164, 106, 0.25), 0 10px 15px -10px rgba(196, 164, 106, 0.15)'
              }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                scale: { type: 'spring', stiffness: 400, damping: 25 },
                borderColor: { duration: 0.35, ease: 'easeOut' },
                boxShadow: { duration: 0.35, ease: 'easeOut' }
              }}
              onClick={() => setSelectedProject(project)}
              className="break-inside-avoid bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl overflow-hidden group cursor-pointer relative flex flex-col mb-6"
            >
              {/* Image Frame with hover blend modes */}
              <div className={`relative w-full overflow-hidden ${project.aspectClass || 'aspect-video'} bg-[#EAE6DF]/30`}>
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Visual grid blueprint accent overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#EFEBE4_1px,transparent_1px),linear-gradient(to_bottom,#EFEBE4_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 group-hover:opacity-10 transition-opacity pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2022]/40 via-transparent to-transparent opacity-40" />

                {/* Left Floating Category Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="font-mono text-[9px] bg-[#FDFCF7]/90 text-[#1F2022] border border-[#EAE6DF] px-2.5 py-1 rounded shadow-sm font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                {/* Right Floating Quick Metric */}
                <div className="absolute top-4 right-4 bg-[#1F2022] text-[#FDFCF7] border border-[#1F2022] font-mono text-[9px] px-2 py-1 rounded shadow-sm font-semibold">
                  {project.specs[0]?.value}
                </div>
              </div>

              {/* Text & Content Block */}
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-[#C4A46A] tracking-[0.15em] uppercase font-bold">
                    CAD PROJECT SHEETS // RA-0{idx + 1}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-[#1F2022] group-hover:text-[#C4A46A] transition-colors leading-snug">
                    {project.title}
                  </h4>
                </div>

                <p className="text-xs text-[#6E7072] font-sans leading-relaxed">
                  {project.description}
                </p>

                {/* Inline technical specs grid */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#EAE6DF]/70">
                  {project.specs.slice(0, 4).map((spec, sIdx) => (
                    <div key={sIdx} className="bg-[#FAF9F5] border border-[#EAE6DF]/50 p-2 rounded text-left">
                      <span className="font-mono text-[8px] text-[#A6A4A0] uppercase block tracking-wider">
                        {spec.label}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[#1F2022]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tags block */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-mono bg-[#1F2022]/5 text-[#6E7072] px-2 py-0.5 rounded border border-[#EAE6DF]/40"
                    >
                      #{tag.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* High-End Technical Blueprints Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-[#1F2022]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FDFCF7] border-2 border-[#C4A46A] rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col relative"
            >
              {/* Close Button top corner */}
              <button
                id="close-modal-btn"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-55 bg-[#1F2022] text-[#FDFCF7] rounded-full w-8 h-8 flex items-center justify-center font-mono text-xs hover:bg-[#C4A46A] transition-colors"
              >
                &times;
              </button>

              {/* Modal Image Area */}
              <div className="relative h-[250px] bg-[#EAE6DF]/40 overflow-hidden">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#EFEBE4_1px,transparent_1px),linear-gradient(to_bottom,#EFEBE4_1px,transparent_1px)] bg-[size:25px_25px] opacity-35" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCF7] via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-6">
                  <span className="font-mono text-[9px] bg-[#C4A46A] text-[#FAF9F5] px-2.5 py-1 rounded tracking-wider uppercase font-semibold">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1F2022] mt-1 leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content specs & schematics */}
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-[#C4A46A] tracking-[0.25em] block uppercase font-bold">
                    DETAILED ENGINEERING SPECIFICATIONS
                  </span>
                  <p className="text-xs text-[#6E7072] font-sans leading-relaxed">
                    {selectedProject.description} This blueprint constitutes standard research prototypes drafted during AAUB workshops. Full structural simulations were checked for laminar airfoil boundary layer airflow vectors inside Solidworks.
                  </p>
                </div>

                {/* Interactive Technical Parameter values */}
                <div className="grid grid-cols-2 gap-4 bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg p-4">
                  {selectedProject.specs.map((spec, idx) => (
                    <div key={idx} className="border-b border-[#EAE6DF]/70 pb-2 last:border-b-0 flex justify-between items-center text-xs">
                      <span className="font-mono text-[9px] text-[#6E7072] uppercase tracking-wider">
                        {spec.label}
                      </span>
                      <span className="font-mono font-bold text-[#1F2022]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono bg-[#C4A46A]/10 text-[#C4A46A] px-2.5 py-1 rounded border border-[#C4A46A]/20"
                    >
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>

                {/* Call to Action Inside modal */}
                <div className="flex items-center justify-between pt-4 border-t border-[#EAE6DF]">
                  <div className="flex items-center gap-2">
                    <Compass size={14} className="text-[#C4A46A] animate-spin" />
                    <span className="font-mono text-[9px] text-[#A6A4A0] uppercase">CAD_SHEET_RA-2025</span>
                  </div>
                  <button
                    id="modal-specs-close-btn"
                    onClick={() => setSelectedProject(null)}
                    className="bg-[#1F2022] hover:bg-[#C4A46A] text-[#FDFCF7] font-mono text-[10px] uppercase font-bold tracking-wider px-4 py-2 rounded transition-colors"
                  >
                    Close Sheet Assembly
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
