import { motion } from 'motion/react';
import { CERTIFICATIONS_DATA } from '../data';
import { Award, ShieldCheck, Compass, Code, GraduationCap } from 'lucide-react';

export default function Certifications() {
  return (
    <div id="certifications-section" className="space-y-8">
      <div className="border-b border-[#EAE6DF] pb-4">
        <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Accreditation</span>
        <h3 className="font-serif text-3xl text-[#1F2022] mt-1 font-medium">Verified Credentials & Accolades</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS_DATA.map((cert, idx) => (
          <motion.div
            key={cert.id}
            id={`cert-card-${cert.id}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl p-6 hover:shadow-md hover:border-[#C4A46A] transition-all duration-300 flex flex-col justify-between group min-h-[220px]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                {/* Visual Category badge */}
                {cert.type === 'award' && (
                  <div className="p-2 bg-[#C4A46A]/10 text-[#C4A46A] rounded border border-[#C4A46A]/20">
                    <Award size={15} />
                  </div>
                )}
                {cert.type === 'license' && (
                  <div className="p-2 bg-[#4A5D6E]/10 text-[#4A5D6E] rounded border border-[#4A5D6E]/20">
                    <GraduationCap size={15} />
                  </div>
                )}
                {cert.type === 'challenge' && (
                  <div className="p-2 bg-[#1F2022]/5 text-[#1F2022] rounded border border-[#EAE6DF]">
                    <Compass size={15} className="group-hover:rotate-12 transition-transform" />
                  </div>
                )}
                <span className="font-mono text-xs text-[#A6A4A0] font-semibold">{cert.year}</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-serif text-md font-bold text-[#1F2022] leading-tight group-hover:text-[#C4A46A] transition-colors">
                  {cert.title}
                </h4>
                <p className="font-mono text-[10px] text-[#C4A46A] tracking-wider uppercase">
                  {cert.issuer}
                </p>
              </div>

              <p className="text-xs text-[#6E7072] font-sans leading-relaxed pt-1">
                {cert.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EAE6DF]/70 flex items-center justify-between text-[10px] font-mono text-[#A6A4A0] uppercase tracking-wider">
              <span>status: verified</span>
              <span className="flex items-center gap-1 text-[#4A5D6E] font-semibold">
                <ShieldCheck size={11} className="text-green-600" /> SECURE_ID
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
