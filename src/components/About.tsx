import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sliders, Award, ShieldCheck, Zap, Layers, Play } from 'lucide-react';

interface Skill {
  name: string;
  category: string;
  level: number; // 0 to 100
}

const SKILLS: Skill[] = [
  { name: 'Color Grading & Match Color', category: 'DaVinci Resolve', level: 98 },
  { name: 'Retention Narrative Cutting', category: 'Premiere Pro', level: 95 },
  { name: 'After Effects & Motion Design', category: 'After Effects', level: 92 },
  { name: 'Immersive Foley & Sound Design', category: 'Audition / Premiere', level: 88 },
  { name: 'Keyframe Speed Ramping', category: 'All Software', level: 94 },
  { name: 'VFX Cleanups & Tracking', category: 'After Effects', level: 85 }
];

export default function About() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    if ('touches' in e) {
      document.addEventListener('touchmove', handleTouchMove, { passive: true });
      document.addEventListener('touchend', handleTouchEnd);
    } else {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  };

  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
      {/* Background glowing violet orb */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
            THE CRAFTSMANSHIP
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
            WHO IS SHAHZAIB NASEER?
          </h2>
          <div className="w-12 h-[2.5px] bg-purple-500 rounded-full mt-1" />
        </div>

        {/* Bio & Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Bio text column */}
          <div className="flex flex-col gap-6 text-left">
            <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              Directing Attention. Manipulating Emotion.
            </h3>
            
            <p className="font-sans text-sm md:text-base text-zinc-400 font-light leading-relaxed">
              With over 5 years of active production experience in NLE environments, I help brands and creators design memorable audio-visual journeys. I specialize in the psychological science of retention: crafting hooks, mapping flawless pacing, creating 3D kinetic captions, and delivering immersive, cinematic 3D tracking titles.
            </p>
            <p className="font-sans text-sm md:text-base text-zinc-400 font-light leading-relaxed">
              Based state-side in digital collaborative networks, I have optimized workflows to support global teams with same-day responses, absolute asset security, and reliable backup timelines.
            </p>

            {/* Core Values / Features badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 bg-purple-950/10 border border-purple-500/10 rounded-xl p-3.5 hover:border-purple-500/25 transition-all">
                <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-xs font-semibold text-white uppercase tracking-wider">Flawless Color Match</h4>
                  <p className="font-sans text-[11px] text-zinc-500 mt-1">LOG footage matching across heterogeneous lenses.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-fuchsia-950/10 border border-fuchsia-500/10 rounded-xl p-3.5 hover:border-fuchsia-500/25 transition-all">
                <Zap className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-xs font-semibold text-white uppercase tracking-wider">Dynamic Retention Hook</h4>
                  <p className="font-sans text-[11px] text-zinc-500 mt-1">Hook formulas optimized with fast pattern disruptions.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Radar / Bars Column */}
          <div className="glass-panel rounded-2xl p-6 md:p-8 border border-purple-500/15 flex flex-col gap-6 text-left">
            <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Core Editing Specs
            </h3>

            <div className="flex flex-col gap-5">
              {SKILLS.map((skill, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <span className="font-display text-xs md:text-sm font-semibold text-zinc-200">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-purple-400 font-bold">
                      {skill.level}%
                    </span>
                  </div>
                  
                  {/* Outer bar channel */}
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-[0_0_8px_rgba(168,85,247,0.5)] rounded-full"
                    />
                  </div>
                  <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest leading-none">
                    ENGINE: {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Color Grading Interactive Slider Section */}
        <div className="mt-8 flex flex-col gap-6 items-center">
          <div className="text-center flex flex-col items-center gap-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-purple-400">INTERACTIVE LABS</span>
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">
              LOG TO RECONSTRUCTED COLOR GRADE
            </h3>
            <p className="font-sans text-xs text-zinc-500 max-w-md">
              Drag the sliding playhead back and forth to inspect RAW LOG camera data versus graded Rec.709 color chemistry.
            </p>
          </div>

          <div
            id="color-grading-showcase"
            ref={containerRef}
            className="relative w-full aspect-[21/9] sm:aspect-[16/7] md:aspect-[21/9] max-w-4xl bg-[#0f0b1a] rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-purple-500/10 cursor-ew-resize select-none"
            onMouseMove={(e) => isDragging.current && handleMove(e.clientX)}
            onMouseDown={startDrag}
            onTouchStart={startDrag}
          >
            {/* Before state (Base image - desaturated RAW look) */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200"
                alt="RAW Camera Flat Log Look"
                className="w-full h-full object-cover saturate-[0.1] contrast-[0.7] brightness-[1.05]"
              />
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-md border border-zinc-800 pointer-events-none">
                <span className="font-mono text-[10px] text-zinc-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                  RAW CAMERA LOG (UNGRADED)
                </span>
              </div>
            </div>

            {/* After state (Clipped image - rich graded look) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-full h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || '100vw' }}>
                <img
                  src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200"
                  alt="Graded Cinematic Rec.709 Look"
                  className="w-full h-full object-cover saturate-[1.3] sepia-[0.1] contrast-[1.1] hue-rotate-[5deg]"
                />
                <div className="absolute top-4 right-4 bg-purple-950/70 backdrop-blur-md px-3 py-1.5 rounded-md border border-purple-500/30">
                  <span className="font-mono text-[10px] text-purple-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                    CINEMATIC GRADE (REC 709)
                  </span>
                </div>
              </div>
            </div>

            {/* Diagonal overlay to split them nicely */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-purple-400 shadow-[0_0_10px_#a855f7]"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Trigger Handle Icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-black font-mono text-[10px] flex items-center justify-center font-bold shadow-[0_0_15px_rgba(168,85,247,0.8)] border border-purple-400 pointer-events-none">
                ‹›
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
