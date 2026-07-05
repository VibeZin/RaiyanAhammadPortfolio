import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Mail, Linkedin, Facebook, Instagram, Send, CheckCircle, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    topic: 'UAV Project',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate high-end backend relay
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        organization: '',
        topic: 'UAV Project',
        message: ''
      });
    }, 1500);
  };

  const topics = [
    'UAV Design & Manufacturing',
    'CAD Modeling (Solidworks)',
    'Robotic Rover Autonomy',
    'Research Collaboration',
    'Academic Inquiry'
  ];

  return (
    <div id="contact-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left Column: Social Outlets & Metadata */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <span className="font-mono text-xs text-[#C4A46A] tracking-[0.2em] uppercase font-semibold">Communicate</span>
          <h3 className="font-serif text-4xl text-[#1F2022] mt-1 font-medium">Establish a Connection</h3>
          <p className="text-[#6E7072] text-sm font-sans mt-3 leading-relaxed">
            Interested in aerospace systems, mechanical drafting, or autonomous rover software? Reach out through the official intake form, or establish contact via social channels.
          </p>
        </div>

        {/* Dynamic Social Cards */}
        <div className="space-y-4">
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[#FCFBF9] border border-[#EAE6DF] hover:border-[#C4A46A] rounded-xl hover:shadow-sm transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#1F2022]/5 text-[#1F2022] rounded group-hover:bg-[#C4A46A] group-hover:text-[#FDFCF7] transition-all">
                <Linkedin size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-sm font-bold text-[#1F2022]">LinkedIn Network</span>
                <span className="font-mono text-[9px] text-[#A6A4A0] uppercase tracking-wider">raiyan-ahammad-7012a2354</span>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#A6A4A0] group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={PERSONAL_INFO.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[#FCFBF9] border border-[#EAE6DF] hover:border-[#C4A46A] rounded-xl hover:shadow-sm transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#1F2022]/5 text-[#1F2022] rounded group-hover:bg-[#C4A46A] group-hover:text-[#FDFCF7] transition-all">
                <Facebook size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-sm font-bold text-[#1F2022]">Facebook Outlet</span>
                <span className="font-mono text-[9px] text-[#A6A4A0] uppercase tracking-wider">Aero Profile</span>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#A6A4A0] group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={PERSONAL_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[#FCFBF9] border border-[#EAE6DF] hover:border-[#C4A46A] rounded-xl hover:shadow-sm transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#1F2022]/5 text-[#1F2022] rounded group-hover:bg-[#C4A46A] group-hover:text-[#FDFCF7] transition-all">
                <Instagram size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-sm font-bold text-[#1F2022]">Instagram Ledger</span>
                <span className="font-mono text-[9px] text-[#A6A4A0] uppercase tracking-wider">raiyan_ahammad</span>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#A6A4A0] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Verification coordinates footer block */}
        <div className="p-4 bg-[#FAF9F5] border border-[#EAE6DF] rounded-lg space-y-1.5 text-[10px] font-mono text-[#A6A4A0]">
          <div className="flex justify-between uppercase">
            <span>OFFICE LOCATOR:</span>
            <span className="text-[#1F2022]">DHAKA, BANGLADESH</span>
          </div>
          <div className="flex justify-between uppercase">
            <span>ENVELOPE RELAY:</span>
            <span className="text-[#C4A46A] lowercase font-semibold">{PERSONAL_INFO.email}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Intake Inquiry Form */}
      <div className="lg:col-span-7 bg-[#FCFBF9] border border-[#EAE6DF] rounded-xl p-6 lg:p-8 shadow-sm">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-4"
          >
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-200">
              <CheckCircle size={24} />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-serif text-2xl text-[#1F2022] font-semibold">Transmission Successful</h4>
              <p className="text-xs text-[#6E7072] font-sans max-w-sm mx-auto">
                Thank you. Your aerospace/systems design query has been logged inside our ledger. Raiyan will relay a response shortly.
              </p>
            </div>
            <button
              id="reset-form-btn"
              onClick={() => setStatus('idle')}
              className="mt-6 font-mono text-xs text-[#C4A46A] hover:text-[#1F2022] border-b border-[#C4A46A] hover:border-[#1F2022] pb-0.5 transition-colors font-semibold uppercase"
            >
              relay another dossier
            </button>
          </motion.div>
        ) : (
          <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name-input" className="block font-mono text-[10px] text-[#6E7072] uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  id="name-input"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Dr. Alistair Vance"
                  className="w-full bg-[#FAF9F5] border border-[#EAE6DF] focus:border-[#C4A46A] rounded-lg px-4 py-2.5 text-xs text-[#1F2022] outline-none transition-all font-sans"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email-input" className="block font-mono text-[10px] text-[#6E7072] uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  id="email-input"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. vance@aerospace-labs.org"
                  className="w-full bg-[#FAF9F5] border border-[#EAE6DF] focus:border-[#C4A46A] rounded-lg px-4 py-2.5 text-xs text-[#1F2022] outline-none transition-all font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Organization */}
              <div className="space-y-1.5">
                <label htmlFor="org-input" className="block font-mono text-[10px] text-[#6E7072] uppercase tracking-wider">
                  Affiliation / Agency
                </label>
                <input
                  id="org-input"
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="e.g. Skyward Propulsion Group"
                  className="w-full bg-[#FAF9F5] border border-[#EAE6DF] focus:border-[#C4A46A] rounded-lg px-4 py-2.5 text-xs text-[#1F2022] outline-none transition-all font-sans"
                />
              </div>

              {/* Topic Select */}
              <div className="space-y-1.5">
                <label htmlFor="topic-input" className="block font-mono text-[10px] text-[#6E7072] uppercase tracking-wider">
                  Subject Blueprint
                </label>
                <select
                  id="topic-input"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-[#FAF9F5] border border-[#EAE6DF] focus:border-[#C4A46A] rounded-lg px-4 py-2.5 text-xs text-[#1F2022] outline-none transition-all font-sans cursor-pointer"
                >
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label htmlFor="msg-input" className="block font-mono text-[10px] text-[#6E7072] uppercase tracking-wider">
                Specification dossier / project details
              </label>
              <textarea
                id="msg-input"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Draft your query, manufacturing specifications, or collaboration outlines here..."
                className="w-full bg-[#FAF9F5] border border-[#EAE6DF] focus:border-[#C4A46A] rounded-lg px-4 py-3 text-xs text-[#1F2022] outline-none transition-all font-sans resize-none"
              />
            </div>

            <button
              id="submit-form-btn"
              type="submit"
              disabled={status === 'sending'}
              className="w-full font-mono text-xs bg-[#1F2022] hover:bg-[#C4A46A] text-[#FDFCF7] py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest font-semibold cursor-pointer shadow-sm active:translate-y-0.5"
            >
              {status === 'sending' ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-[#FDFCF7]" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Broadcasting Dossier...</span>
                </>
              ) : (
                <>
                  <Send size={12} />
                  <span>Transmit Inquiry Schema</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
