import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from './data';
import Header from './components/Header';
import CADViewer from './components/CADViewer';
import AerodynamicsSimulator from './components/AerodynamicsSimulator';
import SkillsGrid from './components/SkillsGrid';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import ContactSection from './components/ContactSection';
import ProjectShowcase from './components/ProjectShowcase';
import { Compass, ArrowRight, Shield, Anchor, Target, Award, Info, Cpu, ChevronDown } from 'lucide-react';

interface ConstellationStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export default function App() {
  const [currentTime, setCurrentTime] = useState<string>('');
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  // UTC or Local clock display for architectural feel
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Soft geometric constellation flight particle animation for Hero background
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const stars: ConstellationStar[] = [];
    const count = 35;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.5 + 0.8,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw faint technical mesh grid lines
      ctx.strokeStyle = '#F3EFE9';
      ctx.lineWidth = 0.5;
      const step = 60;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw floating nodes & flight connection lines
      stars.forEach((star, index) => {
        star.x += star.vx;
        star.y += star.vy;

        // Boundary wrap
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        ctx.fillStyle = '#C4A46A';
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles with thin grey vector lines
        for (let j = index + 1; j < stars.length; j++) {
          const target = stars[j];
          const dist = Math.hypot(star.x - target.x, star.y - target.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(196, 164, 106, ${0.15 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.45;
            ctx.beginPath();
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#1F2022] font-sans antialiased relative overflow-x-hidden selection:bg-[#C4A46A]/20 selection:text-[#1F2022]">
      {/* Delicate outer margins outline for structural elegance */}
      <div className="hidden xl:block fixed left-12 inset-y-0 w-[1px] bg-[#EAE6DF] z-30" />
      <div className="hidden xl:block fixed right-12 inset-y-0 w-[1px] bg-[#EAE6DF] z-30" />

      {/* Header / Nav */}
      <Header />

      {/* Primary Section container */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-20 space-y-24 lg:space-y-32">
        
        {/* Section 0: Majestic Hero Section */}
        <section id="hero" className="min-h-[580px] flex flex-col justify-center relative rounded-xl border border-[#EAE6DF] overflow-hidden bg-[#FAF9F5]/40 p-8 lg:p-16">
          <canvas ref={bgCanvasRef} className="absolute inset-0 z-0 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Intro Text */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1F2022] tracking-tight leading-none">
                  {PERSONAL_INFO.name}
                </h1>
              </div>

              <p className="font-serif text-2xl font-light text-[#4A5D6E] italic max-w-2xl leading-relaxed">
                "{PERSONAL_INFO.title}"
              </p>

              <p className="text-sm text-[#6E7072] font-sans max-w-xl leading-relaxed">
                {PERSONAL_INFO.bio} Currently specializing in balsa/carbon composite design and flight controller firmware scripts.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#cad-section"
                  className="bg-[#1F2022] hover:bg-[#C4A46A] text-[#FDFCF7] font-mono text-xs px-6 py-3.5 rounded-lg transition-all tracking-wider uppercase font-semibold flex items-center gap-2 shadow-sm"
                >
                  Inspect CAD Schematic <ArrowRight size={13} />
                </a>
                <a
                  href="#contact-section"
                  className="bg-transparent border border-[#EAE6DF] hover:border-[#C4A46A] text-[#1F2022] hover:bg-[#F3EFE9] font-mono text-xs px-6 py-3.5 rounded-lg transition-all tracking-wider uppercase font-semibold"
                >
                  Transmit Dossier
                </a>
              </div>
            </div>

            {/* Quick Specs Side Panel */}
            <div className="lg:col-span-4 bg-[#FDFCF7] border border-[#EAE6DF] rounded-xl p-6 space-y-6 shadow-sm">
              <div className="border-b border-[#EAE6DF] pb-3 flex justify-between items-center">
                <span className="font-mono text-[10px] text-[#A6A4A0] uppercase tracking-wider font-semibold">
                  SYSTEM STATUS METRICS
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="space-y-3">
                <motion.div
                  whileHover={{ x: 6, borderColor: '#C4A46A', backgroundColor: '#FAF9F5' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="p-3 border border-[#EAE6DF]/60 rounded-lg cursor-default"
                >
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-widest">Aviation Hub</span>
                  <span className="font-serif text-sm font-bold text-[#1F2022] block">BSMRAAU, Bangladesh</span>
                </motion.div>

                <motion.div
                  whileHover={{ x: 6, borderColor: '#C4A46A', backgroundColor: '#FAF9F5' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="p-3 border border-[#EAE6DF]/60 rounded-lg cursor-default"
                >
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-widest">Active R&D Teams</span>
                  <span className="font-serif text-sm font-bold text-[#1F2022] block">Rover 71, AAUB Design Build Fly</span>
                </motion.div>

                <motion.div
                  whileHover={{ x: 6, borderColor: '#C4A46A', backgroundColor: '#FAF9F5' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="p-3 border border-[#EAE6DF]/60 rounded-lg cursor-default"
                >
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-widest">System Coordinates</span>
                  <span className="font-mono text-xs text-[#C4A46A] block font-semibold">23.7806° N, 90.4193° E</span>
                </motion.div>

                <motion.div
                  whileHover={{ x: 6, borderColor: '#C4A46A', backgroundColor: '#FAF9F5' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="p-3 border border-[#EAE6DF]/60 rounded-lg cursor-default"
                >
                  <span className="font-mono text-[8px] text-[#6E7072] uppercase block tracking-widest">Chronos Register</span>
                  <span className="font-mono text-xs text-[#1F2022] font-bold block">{currentTime || '12:00:00'} UTC</span>
                </motion.div>
              </div>

              <div className="pt-3 border-t border-[#EAE6DF] text-[10px] font-mono text-[#A6A4A0] flex items-center gap-1.5 uppercase">
                <Shield size={11} className="text-[#C4A46A]" /> SECURE CONNECTION GRANTED
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center animate-bounce opacity-65">
            <span className="font-mono text-[8px] text-[#A6A4A0] uppercase tracking-widest block">Scroll to inspect</span>
            <ChevronDown size={14} className="mx-auto text-[#6E7072] mt-0.5" />
          </div>
        </section>

        {/* Section 1: CAD Structural Blueprint Viewer */}
        <section className="space-y-4">
          <CADViewer />
        </section>

        {/* Section 2: Aerodynamics Simulator */}
        <section className="space-y-4">
          <AerodynamicsSimulator />
        </section>

        {/* Section 2.5: UAV Project Showcase (Masonry Layout) */}
        <section className="space-y-4">
          <ProjectShowcase />
        </section>

        {/* Section 3: Technical Skills Engine */}
        <section className="space-y-4">
          <SkillsGrid />
        </section>

        {/* Section 4: Academic and Professional Timeline */}
        <section className="space-y-4">
          <Timeline />
        </section>

        {/* Section 5: Verified Credentials and Certificates */}
        <section className="space-y-4">
          <Certifications />
        </section>

        {/* Section 6: Contact & Inquiries Intake */}
        <section className="space-y-4">
          <ContactSection />
        </section>

      </main>

      {/* Elegant, Editorial Footer */}
      <footer className="border-t border-[#EAE6DF] bg-[#FAF9F5] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-[#1F2022] text-[#FDFCF7] rounded">
                <Compass size={12} />
              </div>
              <span className="font-serif text-sm font-bold text-[#1F2022]">
                Raiyan Ahammad Portfolio
              </span>
            </div>
            <span className="text-[10px] text-[#6E7072] font-mono mt-1">
              Designed and developed By{' '}
              <a
                href="https://shababahmedtzn.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C4A46A] hover:text-[#1F2022] transition-colors font-semibold"
              >
                Shabab Ahmed
              </a>
            </span>
          </div>

          <div className="font-mono text-[10px] text-[#A6A4A0] uppercase tracking-wider">
            &copy; {new Date().getFullYear()} RAIYAN AHAMMAD. PREPARED FOR HIGH-FIDELITY AUDITS.
          </div>

          <div className="font-mono text-[10px] text-[#6E7072] flex items-center gap-4">
            <span>FLIGHT REGISTER: 2025-X</span>
            <span>SYSTEM_ONLINE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
