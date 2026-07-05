import { motion } from 'motion/react';
import { EXPERIENCES_DATA, EDUCATION_DATA } from '../data';
import { Briefcase, GraduationCap, MapPin, Calendar, Compass, Cpu, Wrench } from 'lucide-react';

export default function Timeline() {
  return (
    <div id="timeline-section" className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
      {/* 1. Engineering Experience Section */}
      <div className="space-y-8">
        <div className="border-b border-[#EAE6DF] pb-4">
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Field Engineering</span>
          <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">Applied Contributions</h3>
        </div>

        <div className="relative pl-6 border-l border-[#EAE6DF] space-y-12">
          {EXPERIENCES_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              id={`exp-block-${exp.id}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Golden Bullet Bullet */}
              <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-[#FAF9F5] border-2 border-[#C4A46A] group-hover:bg-[#C4A46A] transition-colors" />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif text-xl font-bold text-[#1F2022] group-hover:text-[#C4A46A] transition-colors leading-snug">
                    {exp.role}
                  </span>
                  <div className="flex items-center gap-1.5 bg-[#FAF9F5] px-2.5 py-1 border border-[#EAE6DF] rounded text-xs font-mono text-[#6E7072]">
                    <Calendar size={12} className="text-[#C4A46A]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6E7072] font-mono uppercase tracking-wider">
                  <span className="font-semibold text-[#1F2022]">{exp.organization}</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-[#C4A46A]" /> {exp.location}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-[#6E7072] font-sans pt-2 leading-relaxed">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-[#C4A46A] mt-1.5 shrink-0 block w-1 h-1 rounded-full bg-[#C4A46A]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Sub-Badges for specific engineering methodologies */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {exp.highlights.map((highlight, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[10px] font-mono bg-[#1F2022]/5 text-[#4A5D6E] px-2.5 py-0.5 rounded-full border border-[#EAE6DF]/60"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. Education Section */}
      <div className="space-y-8">
        <div className="border-b border-[#EAE6DF] pb-4">
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Academic Foundation</span>
          <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">Education Credentials</h3>
        </div>

        <div className="relative pl-6 border-l border-[#EAE6DF] space-y-12">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.id}
              id={`edu-block-${edu.id}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Bullet */}
              <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-[#FAF9F5] border-2 border-[#1F2022] group-hover:border-[#C4A46A] group-hover:bg-[#C4A46A] transition-all" />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif text-xl font-bold text-[#1F2022] leading-snug">
                    {edu.degree}
                  </span>
                  <div className="flex items-center gap-1.5 bg-[#FAF9F5] px-2.5 py-1 border border-[#EAE6DF] rounded text-xs font-mono text-[#6E7072]">
                    <Calendar size={12} className="text-[#C4A46A]" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <div className="text-xs text-[#1F2022] font-mono uppercase tracking-wider font-semibold">
                  {edu.institution}
                </div>

                {edu.department && (
                  <p className="text-xs text-[#C4A46A] font-mono uppercase tracking-widest font-semibold pt-1">
                    {edu.department}
                  </p>
                )}

                {edu.highlights && (
                  <ul className="space-y-1.5 text-xs text-[#6E7072] font-sans pt-2 leading-relaxed">
                    {edu.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-[#1F2022] mt-1.5 shrink-0 block w-1 h-1 rounded-full bg-[#1F2022]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
