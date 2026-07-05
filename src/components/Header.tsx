import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data';
import { Compass, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'CAD Schema', href: '#cad-section' },
    { label: 'Wind Tunnel', href: '#aerodynamics-section' },
    { label: 'UAV Blueprints', href: '#projects-section' },
    { label: 'Technical Core', href: '#skills-section' },
    { label: 'Timeline', href: '#timeline-section' },
    { label: 'Inquiries', href: '#contact-section' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#FDFCF7]/90 backdrop-blur-md border-b border-[#EAE6DF] py-4 shadow-sm' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand/Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="p-1.5 bg-[#1F2022] text-[#FDFCF7] rounded group-hover:bg-[#C4A46A] transition-colors">
            <Compass size={16} className="group-hover:rotate-45 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-md font-bold tracking-tight text-[#1F2022]">
              {PERSONAL_INFO.name}
            </span>
            <span className="font-mono text-[8px] text-[#A6A4A0] tracking-widest uppercase">
              Aerospace Engineering
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-xs text-[#6E7072] hover:text-[#1F2022] tracking-wider transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#C4A46A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              {item.label.toUpperCase()}
            </a>
          ))}

          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs bg-[#1F2022] text-[#FDFCF7] px-4 py-2 rounded hover:bg-[#C4A46A] transition-all tracking-wider uppercase font-semibold"
          >
            LinkedIn <ArrowUpRight size={12} />
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1 text-[#1F2022]"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[65px] inset-x-0 bg-[#FDFCF7] border-b border-[#EAE6DF] px-6 py-6 space-y-4 shadow-lg z-40">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm text-[#6E7072] hover:text-[#1F2022] py-1 border-b border-[#EAE6DF]/40"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center font-mono text-xs bg-[#1F2022] text-[#FDFCF7] py-3 rounded-lg"
            >
              LINKEDIN OUTLET
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
