import React from 'react';
import { SERVICES } from '../data';
import { motion } from 'motion/react';
import { Youtube, Film, Smartphone, Sparkles, ChevronRight, Check } from 'lucide-react';

interface ServicesProps {
  onServiceSelect: (serviceTitle: string) => void;
}

// Map string icon names to Lucide icons
const iconMap: Record<string, React.ComponentType<any>> = {
  Youtube,
  Film,
  Smartphone,
  Sparkles
};

export default function Services({ onServiceSelect }: ServicesProps) {
  return (
    <section id="services" className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
      {/* Light neon violet glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-purple-950/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-fuchsia-950/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
            SOLUTIONS FOR SUCCESS
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
            PRODUCTION SERVICE SPECS
          </h2>
          <div className="w-12 h-[2.5px] bg-purple-500 rounded-full mt-1" />
          <p className="font-sans text-xs md:text-sm text-zinc-500 max-w-md mt-2">
            Every file undergoes multiple visual passes, target-oriented sound designing, and professional colorist verification.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES.map((srv, idx) => {
            const IconComponent = iconMap[srv.iconName] || Film;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel hover:border-purple-500/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Visual hover border glow accent */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex flex-col gap-5 text-left">
                  {/* Top line with Icon and Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    {srv.badge && (
                      <span className="font-display text-[9px] font-bold uppercase tracking-wider bg-purple-950/40 text-purple-300 border border-purple-500/30 px-2.5 py-1 rounded">
                        {srv.badge}
                      </span>
                    )}
                  </div>

                  {/* Title and main descriptor */}
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-bold text-white tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-zinc-400 font-light mt-2 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  {/* Details highlights */}
                  <div className="border-t border-purple-100/5 pt-4">
                    <h4 className="font-display text-[10px] uppercase tracking-widest text-purple-400 font-bold mb-3">
                      Process Highlight
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {srv.details.map((dt, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                          <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                          <span className="font-sans font-light leading-none">{dt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Deliverables tags */}
                  <div className="border-t border-purple-100/5 pt-4">
                    <h4 className="font-display text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2.5">
                      Included Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {srv.deliverables.map((dl, dIdx) => (
                        <span
                          key={dIdx}
                          className="font-sans text-[10px] text-zinc-400 bg-white/5 border border-white/5 rounded-md px-2.5 py-1"
                        >
                          {dl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card footer CTA button */}
                <div className="pt-4">
                  <button
                    id={`service-cta-${srv.id}`}
                    onClick={() => onServiceSelect(srv.title)}
                    className="w-full py-3 rounded-xl border border-purple-500/20 text-xs font-display font-medium text-purple-300 bg-purple-950/10 hover:bg-purple-500 hover:text-black hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
                  >
                    Inquire About {srv.id === 'reels' ? 'Reels Pack' : srv.title.split(' ')[0]}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
