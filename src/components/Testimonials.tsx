import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
      {/* Background decoration glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-purple-900/5 blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto flex flex-col gap-12 text-center relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
            VERIFIED FEEDBACK
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
            CREATOR TESTIMONIALS
          </h2>
          <div className="w-12 h-[2.5px] bg-purple-500 rounded-full mt-1" />
        </div>

        {/* Carousel Container */}
        <div className="relative glass-panel rounded-3xl p-8 md:p-14 border border-purple-500/15 max-w-4xl mx-auto text-left flex flex-col gap-6 md:gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          
          <div className="absolute top-6 right-8 text-purple-950/40 pointer-events-none select-none">
            <Quote className="w-16 h-16 md:w-28 md:h-28 text-purple-500/15" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-6 relative z-10"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-purple-400">
                {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-purple-400" />
                ))}
              </div>

              {/* Quote Quote text */}
              <blockquote className="font-display text-lg md:text-2xl font-light text-zinc-100 italic leading-relaxed md:leading-relaxed">
                {TESTIMONIALS[currentIndex].quote}
              </blockquote>

              {/* Auther info */}
              <div className="flex items-center gap-4 border-t border-purple-100/5 pt-6 mt-2">
                <div className="w-12 h-12 rounded-xl bg-purple-900/20 border border-purple-500/35 flex items-center justify-center font-display font-black text-purple-200 shadow-inner">
                  {TESTIMONIALS[currentIndex].author.charAt(0)}{TESTIMONIALS[currentIndex].author.split(' ')[1]?.charAt(0) || ''}
                </div>
                <div>
                  <cite className="not-italic font-display text-sm md:text-base font-bold text-white block">
                    {TESTIMONIALS[currentIndex].author}
                  </cite>
                  <span className="font-sans text-xs text-zinc-500 uppercase tracking-wider block mt-0.5">
                    {TESTIMONIALS[currentIndex].role} — <strong className="text-purple-400 font-medium">{TESTIMONIALS[currentIndex].company}</strong>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider controls */}
          <div className="flex items-center justify-between mt-4">
            {/* Pagination Bullet Indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-6 bg-purple-500' : 'w-2 bg-zinc-800'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slider Action Handles */}
            <div className="flex items-center gap-2.5">
              <button
                id="testimonial-prev-btn"
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-xl bg-purple-950/10 border border-purple-500/10 text-zinc-400 hover:text-white hover:border-purple-500/30 flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="testimonial-next-btn"
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-xl bg-purple-950/10 border border-purple-500/10 text-zinc-400 hover:text-white hover:border-purple-500/30 flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
