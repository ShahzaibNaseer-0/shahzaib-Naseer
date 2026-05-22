import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Download, Mail, Phone, MapPin, Linkedin, Briefcase, 
  GraduationCap, Award, Sliders, CheckCircle, ExternalLink, Printer 
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMock = () => {
    // Elegant fallback simulation - downloads resume details as a stylized text document
    const content = `
SHAHZAIB NASEER - PROFESSIONAL RESUME
Video Editor & Motion Graphics Artist
Contact: shahzaib@gmail.com | +92 300 123 4567 | Islamabad, Pakistan
LinkedIn: linkedin.com/in/shahzaib
Upwork: upwork.com/shahzaib

--- PROFESSIONAL SUMMARY ---
Results-driven Video Editor and Motion Graphics Artist with 4–5 years of experience crafting cinematic, high-retention content. Specialized in YouTube productions, Instagram Reels, brand commercials, and After Effects animations. Passionate about transforming raw footage into emotionally compelling visual stories that drive views, engagement, and brand growth.

--- PROFESSIONAL EXPERIENCE ---
1. Freelance Video Editor & Motion Graphics Artist (2020 - Present)
   Self-Employed - Remote / Pakistan
   - Delivered 100+ video projects across YouTube, Instagram, TikTok, and commercial platforms.
   - Produced cinematic brand films, product ads, and event highlights for 50+ clients.
   - Designed motion graphics packages including logo animations, lower thirds & title sequences.
   - Performed professional color grading using DaVinci Resolve for log-format footage.
   - Generated 5M+ combined views for YouTube and social media clients.

2. Junior Video Editor (2019 - 2020)
   Digital Agency - Islamabad, Pakistan
   - Edited promotional videos, social media reels, and corporate content for agency clients.
   - Assisted in motion graphics production and After Effects animation workflows.
   - Collaborated with creative directors to deliver client-approved content on tight deadlines.

--- EDUCATION & CERTIFICATIONS ---
* Bachelor of Science - Computer Science
  COMSATS University Islamabad (2016 - 2020)
* Adobe Certified Professional - Premiere Pro
  Adobe Inc. (2021)
* Motion Graphics Masterclass
  Udemy / Online (2020)

--- SERVICES OFFERED ---
- YouTube Editing (Full channel editing - intros, pacing, B-roll, captions)
- Reels & Shorts (Viral-optimized vertical content with trending transitions)
- Talk-head Commercial Ads (High-converting brand videos for digital media)
- Cinematic Trailers (Dramatic, Hollywood-style trailers with sound & color design)
- Motion Graphics (Logo animations, kinetic text, lower thirds)
- Professional Color Grading (Cinematic LUT creation & log grading)

--- CORE SOFTWARE SPECIFICATIONS ---
Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, Adobe Audition, Photoshop, Media Encoder
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shahzaib_Naseer_Resume.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="resume-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
          {/* Ambient Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-zoom-out"
          />

          {/* Interactive Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#090516] border border-purple-500/20 rounded-2xl md:rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-10 print:static print:max-h-none print:bg-white print:text-black print:border-none"
          >
            {/* Modal Header controls */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/10 bg-black/40 backdrop-blur-sm print:hidden">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />
                <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-widest">
                  SECURE VERIFICATION ARCHIVE
                </span>
              </div>
              
              {/* Quick Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-500/15 bg-purple-550/10 hover:bg-purple-500 hover:text-black hover:border-purple-500 text-xs text-purple-300 font-mono tracking-wide transition-all cursor-pointer"
                  title="Print Portfolio Resume"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">PRINT</span>
                </button>
                <button
                  onClick={handleDownloadMock}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-500/15 bg-purple-550/10 hover:bg-purple-500 hover:text-black hover:border-purple-500 text-xs text-purple-300 font-mono tracking-wide transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">DOWNLOAD CV</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Content Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-purple-900/30 print:p-0 print:overflow-visible">
              
              {/* Grid Layout Representing the CV Visual design */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 text-left">
                
                {/* LEFT RAIL: Contact details & Skills & Tech Stack */}
                <div className="lg:col-span-4 flex flex-col gap-8 lg:border-r lg:border-purple-500/10 lg:pr-8 pr-0">
                  
                  {/* Avatar & Header Segment */}
                  <div className="flex flex-col gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-650 to-fuchsia-650 flex items-center justify-center text-white font-black text-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                      SN
                    </div>
                    <div>
                      <h1 className="font-display text-2xl font-black text-white leading-tight uppercase tracking-tight">
                        Shahzaib Naseer
                      </h1>
                      <p className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider mt-1">
                        Video Editor & Motion Artist
                      </p>
                    </div>
                  </div>

                  {/* CONTACT SEGMENT */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2">
                      CONTACT
                    </h3>
                    <div className="flex flex-col gap-3 font-sans text-xs text-zinc-400">
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>Islamabad, Pakistan</span>
                      </div>
                      <a href="mailto:shahzaib@gmail.com" className="flex items-center gap-2.5 hover:text-purple-300 transition-colors">
                        <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>shahzaib@gmail.com</span>
                      </a>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>+92 300 123 4567</span>
                      </div>
                      <a href="https://linkedin.com/in/shahzaib" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 hover:text-purple-300 transition-colors">
                        <Linkedin className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>linkedin.com/in/shahzaib</span>
                      </a>
                      <div className="flex items-center gap-2.5">
                        <ExternalLink className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>upwork.com/shahzaib</span>
                      </div>
                    </div>
                  </div>

                  {/* SKILLS SEGMENT */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2">
                      CORE SKILLS
                    </h3>
                    <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold text-purple-300">
                      {[
                        'Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 
                        'Motion Graphics', 'Color Grading', 'Cinematic Editing', 
                        'YouTube Optimization', 'Reels / Shorts'
                      ].map((skill, index) => (
                        <span key={index} className="px-2.5 py-1 rounded bg-purple-950/20 border border-purple-500/20 uppercase tracking-wide">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SOFTWARE TOOLKIT */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2">
                      SOFTWARE
                    </h3>
                    <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-400">
                      {[
                        'Adobe Premiere Pro', 'Adobe After Effects', 
                        'DaVinci Resolve', 'Adobe Audition', 
                        'Photoshop', 'Media Encoder'
                      ].map((prog, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span>{prog}</span>
                          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* LANGUAGES */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2">
                      LANGUAGES
                    </h3>
                    <div className="flex flex-col gap-2 font-mono text-[10px]">
                      <div className="flex justify-between text-zinc-400">
                        <span>Urdu</span>
                        <span className="text-purple-400 font-bold">[Native]</span>
                      </div>
                      <div className="flex justify-between text-zinc-400">
                        <span>English</span>
                        <span className="text-purple-400 font-bold">[Professional]</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: Summary & Experience & Education */}
                <div className="lg:col-span-8 flex flex-col gap-8 md:gap-10">
                  
                  {/* PROFESSIONAL SUMMARY */}
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2 flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-purple-400" />
                      PROFESSIONAL SUMMARY
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-zinc-300 font-light leading-relaxed">
                      Results-driven Video Editor and Motion Graphics Artist with 4–5 years of experience crafting cinematic, high-retention content. Specialized in YouTube productions, Instagram Reels, brand commercials, and After Effects animations. Passionate about transforming raw footage into emotionally compelling visual stories that drive views, engagement, and brand growth.
                    </p>
                  </div>

                  {/* PROFESSIONAL EXPERIENCE */}
                  <div className="flex flex-col gap-6">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-purple-400" />
                      PROFESSIONAL EXPERIENCE
                    </h3>

                    <div className="flex flex-col gap-6 font-sans">
                      
                      {/* Job 1 */}
                      <div className="flex flex-col gap-2.5">
                        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline">
                          <h4 className="font-display text-sm font-bold text-white uppercase">
                            Freelance Video Editor & Motion Graphics Artist
                          </h4>
                          <span className="px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/10 text-[9px] font-mono text-purple-300 uppercase shrink-0">
                            2020 – PRESENT
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 tracking-wider">
                          Self-Employed — Remote / Pakistan
                        </div>
                        <ul className="flex flex-col gap-2 text-xs text-zinc-400 font-light pl-4 list-disc marker:text-purple-500">
                          <li>Delivered 100+ video projects across YouTube, Instagram, TikTok, and commercial platforms.</li>
                          <li>Produced cinematic brand films, product ads, and event highlights for 50+ clients.</li>
                          <li>Designed motion graphics packages including logo animations, lower thirds & title sequences.</li>
                          <li>Performed professional color grading using DaVinci Resolve for log-format footage.</li>
                          <li>Generated 5M+ combined views for YouTube and social media clients.</li>
                        </ul>
                      </div>

                      {/* Job 2 */}
                      <div className="flex flex-col gap-2.5 mt-2">
                        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline">
                          <h4 className="font-display text-sm font-bold text-white uppercase">
                            Junior Video Editor
                          </h4>
                          <span className="px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/10 text-[9px] font-mono text-purple-300 uppercase shrink-0">
                            2019 – 2020
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 tracking-wider">
                          Digital Agency — Islamabad, Pakistan
                        </div>
                        <ul className="flex flex-col gap-2 text-xs text-zinc-400 font-light pl-4 list-disc marker:text-purple-500">
                          <li>Edited promotional videos, social media reels, and corporate content for agency clients.</li>
                          <li>Assisted in motion graphics production and After Effects animation workflows.</li>
                          <li>Collaborated with creative directors to deliver client-approved content on tight deadlines.</li>
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* EDUCATION & CERTIFICATIONS */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest border-b border-purple-500/10 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-purple-400" />
                      EDUCATION & CERTIFICATIONS
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3.5 bg-purple-950/10 border border-purple-500/5 rounded-xl flex flex-col gap-1 text-xs">
                        <span className="font-display font-semibold text-white">Bachelor of Science — Computer Science</span>
                        <span className="font-mono text-[9px] text-zinc-500">COMSATS University Islamabad · 2016 – 2020</span>
                      </div>

                      <div className="p-3.5 bg-purple-950/10 border border-purple-500/5 rounded-xl flex flex-col gap-1 text-xs">
                        <span className="font-display font-semibold text-white">Adobe Certified Professional — Premiere Pro</span>
                        <span className="font-mono text-[9px] text-zinc-500">Adobe Inc. · 2021</span>
                      </div>

                      <div className="p-3.5 bg-purple-950/10 border border-purple-500/5 rounded-xl col-span-1 md:col-span-2 flex flex-col gap-1 text-xs">
                        <span className="font-display font-semibold text-white">Motion Graphics Masterclass</span>
                        <span className="font-mono text-[9px] text-zinc-500">Udemy / Online · 2020</span>
                      </div>
                    </div>
                  </div>

                  {/* SECURE BLOCKCHAIN ACCREDITATION CARD */}
                  <div className="p-4 rounded-xl border border-dashed border-purple-500/30 bg-purple-950/20 flex flex-col md:flex-row items-center gap-4 justify-between mt-2">
                    <div className="text-left font-sans">
                      <h4 className="font-display text-xs font-bold text-purple-400 uppercase tracking-widest">
                        Verify Authenticity
                      </h4>
                      <p className="font-sans text-[11px] text-zinc-400 mt-0.5 font-light">
                        Certified Adobe Premiere environment with verified Upwork/LinkedIn creative records. Available for immediate worldwide remote kickoff.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 font-mono text-[9px] font-bold rounded-full uppercase tracking-wider shrink-0">
                      <CheckCircle className="w-3.5 h-3.5" />
                      AVAILABLE
                    </div>
                  </div>

                </div>

              </div>
              
            </div>

            {/* Modal Footer coordinates */}
            <div className="px-6 py-4 border-t border-purple-500/10 bg-black/60 flex items-center justify-between text-zinc-500 text-[10px] uppercase font-mono tracking-widest print:hidden shrink-0">
              <span className="hidden sm:inline">Render: SECURE_CV_V4</span>
              <span>•</span>
              <span>AUTHORIZED DIGITAL SIGNATURE: S_NASEER</span>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
