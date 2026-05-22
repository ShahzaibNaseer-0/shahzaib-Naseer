import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Menu, X, ArrowUpRight, CheckCircle } from 'lucide-react';

// Import custom components
import Loader from './components/Loader';
import ParticlesBg from './components/ParticlesBg';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import ResumeModal from './components/Resume';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Custom cursor position state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isCursorSupported, setIsCursorSupported] = useState(false);

  // Mobile navigation overlay state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Resume view state
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // States to bridge between Pricing/Services triggers and Contact form
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState('');
  const [selectedPriceForInquiry, setSelectedPriceForInquiry] = useState('');

  // Floating notify state for micro conversions
  const [recentNotification, setRecentNotification] = useState<string | null>(null);

  useEffect(() => {
    // Check if device supports a fine pointer (mouse cursor)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsCursorSupported(mediaQuery.matches);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') !== null || 
        target.closest('a') !== null ||
        target.classList.contains('cursor-pointer');
      setIsHoveringClickable(!!isClickable);
    };

    if (mediaQuery.matches) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseover', handleMouseOver);
    }

    // Trigger notification popup simulation after some time
    const notifyTimeout = setTimeout(() => {
      setRecentNotification("Zack Walker locked in a retainer for 10 Reels!");
      setTimeout(() => setRecentNotification(null), 5000);
    }, 15000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      clearTimeout(notifyTimeout);
    };
  }, []);

  // Smooth scroll handler
  const handleScrollTo = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cross-section service/price trigger handler
  const handleSelectServiceInquiry = (serviceTitle: string, estimatedPrice?: string) => {
    setSelectedServiceForInquiry(serviceTitle);
    setSelectedPriceForInquiry(estimatedPrice || '');
    
    // Smooth scroll straight to contact form
    handleScrollTo('contact');
  };

  const clearPreselections = () => {
    setSelectedServiceForInquiry('');
    setSelectedPriceForInquiry('');
  };

  return (
    <div className="relative min-h-screen bg-[#03000a] text-zinc-100 font-sans selection:bg-purple-600 selection:text-black antialiased overflow-x-hidden">
      
      {/* Animated Loading Screen */}
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Custom Glowing Cursor for Desktop screens */}
          {isCursorSupported && (
            <div
              className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-purple-400 pointer-events-none z-50 transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
                isHoveringClickable ? 'scale-150 bg-purple-500/15' : 'scale-100'
              }`}
              style={{
                left: `${mousePosition.x}px`,
                top: `${mousePosition.y}px`,
              }}
            >
              {isHoveringClickable && <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />}
            </div>
          )}

          {/* Background particle grids */}
          <ParticlesBg />

          {/* Dynamic Floating Conversion Notification */}
          <AnimatePresence>
            {recentNotification && (
              <motion.div
                initial={{ opacity: 0, y: 50, x: -50 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-6 left-6 z-40 glass-panel border-purple-500/30 rounded-xl px-4 py-3 flex items-center gap-3.5 shadow-lg max-w-sm pointer-events-none"
              >
                <div className="w-6.5 h-6.5 rounded-full bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[10px] text-zinc-500 block uppercase leading-none font-bold">RECENT CONVERSION</span>
                  <span className="text-[11px] text-zinc-200 mt-0.5 block">{recentNotification}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fixed Glowing Navigation Header */}
          <nav className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-md border-b border-purple-500/10 select-none">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
              
              {/* Left: Branding Logo */}
              <div
                onClick={() => handleScrollTo('hero')}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-650 to-fuchsia-650 flex items-center justify-center text-white font-black hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <Film className="w-4 h-4 text-white" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-extrabold text-sm text-white tracking-widest leading-none">
                    SHAHZAIB
                  </span>
                  <span className="font-mono text-[9px] text-purple-400 font-bold uppercase tracking-wider leading-none mt-1">
                    VIDEO EDITOR
                  </span>
                </div>
              </div>

              {/* Middle: Desktop anchors */}
              <div className="hidden md:flex items-center gap-6 xl:gap-8 font-display text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                <button
                  onClick={() => handleScrollTo('about')}
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  About
                </button>
                <button
                  onClick={() => handleScrollTo('services')}
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Services
                </button>
                <button
                  onClick={() => handleScrollTo('portfolio')}
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Work
                </button>
                <button
                  onClick={() => handleScrollTo('pricing')}
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Pricing
                </button>
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Contact
                </button>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="hover:text-purple-400 transition-colors cursor-pointer text-purple-300 font-bold"
                >
                  CV / Resume
                </button>
              </div>

              {/* Right: Premium CTA */}
              <div className="hidden md:flex items-center">
                <button
                  id="navbar-book-call"
                  onClick={() => handleScrollTo('contact')}
                  className="px-5 py-2.5 rounded-full font-display font-semibold text-xs border border-purple-500/20 text-purple-300 bg-purple-950/20 hover:bg-purple-500 hover:text-black hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Book Render
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Mobile trigger header handles */}
              <div className="flex items-center md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-10 h-10 rounded-xl bg-purple-950/20 border border-purple-500/10 text-zinc-305 flex items-center justify-center cursor-pointer"
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>

            </div>
          </nav>

          {/* Mobile Overlay slide panel navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.4 }}
                className="fixed inset-y-0 right-0 z-30 w-full max-w-xs bg-black/95 backdrop-blur-xl border-l border-purple-500/10 p-8 flex flex-col gap-10 select-none text-left justify-center shadow-2xl"
              >
                <div className="flex flex-col gap-6 font-display text-lg font-bold tracking-tight uppercase text-zinc-300">
                  <button
                    onClick={() => handleScrollTo('about')}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    About
                  </button>
                  <button
                    onClick={() => handleScrollTo('services')}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    Services
                  </button>
                  <button
                    onClick={() => handleScrollTo('portfolio')}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    Portfolio
                  </button>
                  <button
                    onClick={() => handleScrollTo('pricing')}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    Pricing
                  </button>
                  <button
                    onClick={() => handleScrollTo('contact')}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    Contact
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsResumeOpen(true);
                    }}
                    className="hover:text-purple-400 transition-colors text-left text-purple-300 font-semibold"
                  >
                    CV / Resume
                  </button>
                </div>

                <div className="border-t border-purple-100/5 pt-8">
                  <button
                    onClick={() => handleScrollTo('contact')}
                    className="w-full py-4 rounded-xl font-display font-semibold text-xs text-black bg-white hover:bg-purple-100 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Book Render Inquiries
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Page Sections Stack */}
          <main>
            {/* Hero Screen */}
            <Hero
              onExploreClick={() => handleScrollTo('portfolio')}
              onContactClick={() => handleScrollTo('pricing')}
              onViewResumeClick={() => setIsResumeOpen(true)}
            />

            {/* About Workshop (including color slider) */}
            <About />

            {/* Editing Services spec grids */}
            <Services onServiceSelect={(title) => handleSelectServiceInquiry(title)} />

            {/* Selected Masterpieces Gallery with Watching details modal */}
            <Portfolio />

            {/* Client feedback section */}
            <Testimonials />

            {/* Fixed pricing tiers and pricing quote calculator slider */}
            <Pricing onPricingSelect={(tierName, priceEst) => handleSelectServiceInquiry(tierName, priceEst)} />

            {/* Main Interactive Contact briefing sheet */}
            <Contact
              preselectedService={selectedServiceForInquiry}
              preselectedPrice={selectedPriceForInquiry}
              onClearPreselections={clearPreselections}
            />
          </main>

          {/* Fully interactive CV / Resume archive reader */}
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

          {/* Unified Cinematic Footer coordinates */}
          <footer className="bg-black border-t border-zinc-950 py-12 px-6 text-center select-none text-zinc-600 font-sans text-xs">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-center gap-6">
              
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
                <span className="font-display font-semibold text-xs text-white uppercase tracking-widest">
                  SHAHZAIB NASEER / PRODUCTION © 2026
                </span>
              </div>

              <div className="flex items-center gap-4 text-[11px] font-mono">
                <span>RENDER TIME: 0.1s</span>
                <span>•</span>
                <span>ENCODE: PRORES 422 HQ</span>
                <span>•</span>
                <span>SYSTEM STATUS: STABLE</span>
              </div>

              <span>Designed with luxurious, high-contrast aesthetics. All rights reserved.</span>

            </div>
          </footer>

        </motion.div>
      )}

    </div>
  );
}
