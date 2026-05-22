import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Film, Sparkles, Cpu, FileText } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
  onViewResumeClick: () => void;
}

const FOOTAGE_CLIPS = [
  {
    id: 'first-impression',
    title: 'First Impression Reel',
    file: 'sequence_timeline_v4_edit.prproj',
    lut: 'SL-LUT-04 [Social Pacing]',
    time: '00:01:24:12',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-video-editor-adjusting-color-parameters-42021-large.mp4',
    trackName: 'Red_Desert_SocialGrade_V1.lut',
    textOverlay: '200 MILLION FANS ON SOCIAL MEDIA',
    particleColor: 'from-purple-500 to-fuchsia-500',
    isActiveLabel: 'V1 - MASTER TIMELINE',
  },
  {
    id: 'sports-action',
    title: 'Sports High-Impact Hook',
    file: 'cristiano_epic_grading.prproj',
    lut: 'SL-LUT-09 [High Contrast Speed]',
    time: '00:00:44:02',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-kicking-a-ball-in-the-stadium-14470-large.mp4',
    trackName: 'Sports_HighContr_Friction.ae',
    textOverlay: '550 MILLION INFLUENTIAL REACH',
    particleColor: 'from-blue-500 to-indigo-500',
    isActiveLabel: 'V2 - SPEED RAMP HOOK',
  },
  {
    id: 'music-stage',
    title: 'MJ Tribute Foley Cut',
    file: 'mj_concert_spotlight.prproj',
    lut: 'SL-LUT-12 [Spotlight Gold]',
    time: '00:03:10:20',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-crowd-at-a-music-festival-dancing-under-lights-43187-large.mp4',
    trackName: 'Music_Visualizers_Bass.wav',
    textOverlay: 'LEGENDARY MOTION TIMINGS',
    particleColor: 'from-amber-400 to-orange-500',
    isActiveLabel: 'A1 - IMPACT AND FOLEY BEATS',
  }
];

export default function Hero({ onExploreClick, onContactClick, onViewResumeClick }: HeroProps) {
  const [activeClipIdx, setActiveClipIdx] = useState(0);
  const activeClip = FOOTAGE_CLIPS[activeClipIdx];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden select-none bg-[#050505]">
      {/* Heavy Glowing Lights background */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-fuchsia-600/10 blur-[130px] pointer-events-none" />
      
      {/* Background Visual Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8 text-left">
          
          {/* Editor Label Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />
            <span className="font-mono text-xs font-semibold tracking-[0.25em] text-purple-400 uppercase">
              Premium Video Editor & Colorist
            </span>
          </motion.div>

          {/* Core Brand Title */}
          <div className="flex flex-col gap-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[0.9] tracking-tighter mb-4"
            >
              SCULPTING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-300 to-purple-400">MOTION</span> <br />
              FROM CHAOS.
            </motion.h1>
          </div>

          {/* Subheading / Value Prop */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="font-sans text-sm md:text-base text-gray-400 max-w-lg leading-relaxed font-light"
          >
            Hi, I'm <strong className="text-white font-medium">Shahzaib Naseer</strong>. Transform raw footage into high-end cinematic experiences. Specialized in high-retention YouTube editing, luxury commercials, and immersive motion graphics for global brands.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              id="hero-primary-cta"
              onClick={onExploreClick}
              className="bg-white text-black px-8 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              Watch Reel
            </button>
            
            {/* View Resume CTA */}
            <button
              id="hero-resume-cta"
              onClick={onViewResumeClick}
              className="bg-purple-500/10 border border-purple-500/30 text-purple-300 px-8 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-purple-500 hover:text-black hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all cursor-pointer flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              Interactive CV
            </button>

            <button
              id="hero-secondary-cta"
              onClick={onContactClick}
              className="backdrop-blur-md bg-white/5 border border-white/10 text-white px-8 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
            >
              Portfolio
            </button>
          </motion.div>

          {/* Trust Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 1 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-900 max-w-md"
          >
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold text-white">5+ Years</span>
              <span className="font-sans text-xs text-zinc-500 uppercase tracking-wider">Experience</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold text-white">150M+</span>
              <span className="font-sans text-xs text-zinc-500 uppercase tracking-wider">Total Views</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold text-white">99%</span>
              <span className="font-sans text-xs text-zinc-500 uppercase tracking-wider">Retention CTR</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Interactive NLE Workspace Mockup */}
        <div id="hero-timeline-display" className="lg:col-span-5 relative w-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full glass-panel rounded-2xl overflow-hidden border border-purple-500/20 p-4 shadow-[0_20px_50px_rgba(168,85,247,0.15)] relative"
          >
            
            {/* Mock Header Controls */}
            <div className="flex items-center justify-between border-b border-purple-50/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-650/65" />
                <span className="w-3 h-3 rounded-full bg-yellow-650/65" />
                <span className="w-3 h-3 rounded-full bg-green-655/65" />
                <span className="font-mono text-[9px] text-zinc-500 uppercase ml-2 select-none truncate max-w-[150px] md:max-w-none">
                  {activeClip.file}
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-950/30 border border-purple-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-mono text-[8px] text-purple-400 font-bold uppercase tracking-widest">NLE LIVE MONITOR</span>
              </div>
            </div>

            {/* Simulated Live Canvas Player with real looping video clips representing first impressions */}
            <div className="relative aspect-video w-full rounded-xl bg-black overflow-hidden border border-zinc-900 group">
              <video
                key={activeClip.id}
                src={activeClip.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Dynamic Overlay Text representing the high retention clips */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeClip.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4 }}
                    className="text-center"
                  >
                    <span className="block text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-purple-400 font-mono font-bold mb-1">
                      SHAHZAIB NASEER EDIT
                    </span>
                    <h4 className="text-base sm:text-lg md:text-xl font-black text-white leading-none tracking-tight uppercase select-none drop-shadow-[0_2px_12px_rgba(168,85,247,0.7)]">
                      {activeClip.textOverlay}
                    </h4>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Overlay HUD telemetry */}
              <div className="absolute inset-0 p-3 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-center bg-black/50 backdrop-blur-sm px-2 py-1 rounded w-fit border border-white/5">
                  <span className="font-mono text-[9px] text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    {activeClip.lut}
                  </span>
                </div>
                
                <div className="flex justify-between items-end">
                  <span className="font-mono text-[9px] text-zinc-400 bg-black/60 px-2 py-0.5 rounded border border-white/5">
                    {activeClip.time}
                  </span>
                  <div className="flex gap-1.5">
                    <Film className="w-3.5 h-3.5 text-purple-400" />
                    <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                    <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Video Tracks & Playhead simulator (Interactive! clicking them changes the active video reel footage) */}
            <div className="mt-4 pt-4 border-t border-purple-100/10 flex flex-col gap-2.5">
              
              {/* Audio visual bars */}
              <div className="flex items-end justify-between h-8 px-1">
                {[...Array(24)].map((_, i) => (
                  <div
                    key={i}
                    className="w-[3px] bg-purple-500/70 rounded-full"
                    style={{
                      height: `${Math.max(15, Math.sin(i * 0.4) * 40 + Math.random() * 30 + 35)}%`,
                      opacity: i % 2 === 0 ? 0.9 : 0.6
                    }}
                  />
                ))}
              </div>

              {/* Time track indicators */}
              <div className="flex justify-between text-[8px] font-mono text-zinc-500 px-1 border-b border-zinc-900 pb-1">
                <span>00:00:00</span>
                <span>00:01:00</span>
                <span>00:02:00</span>
                <span>00:03:00</span>
              </div>

              {/* Interactive Timeline Tracks layers (Switching them directly alters the current active video clip) */}
              <div className="flex flex-col gap-2 font-mono text-[8px] text-zinc-400 pb-1">
                {FOOTAGE_CLIPS.map((clip, idx) => (
                  <div 
                    key={clip.id} 
                    onClick={() => setActiveClipIdx(idx)}
                    className={`flex items-center gap-2 cursor-pointer p-1 rounded-lg border transition-all ${
                      activeClipIdx === idx 
                        ? 'bg-purple-950/40 border-purple-500/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]' 
                        : 'bg-transparent border-transparent hover:bg-white/5'
                    }`}
                  >
                    <span className="w-4 text-zinc-650 font-bold font-mono">
                      {idx === 0 ? 'V1' : idx === 1 ? 'V2' : 'A1'}
                    </span>
                    <div className="flex-1 h-5 bg-black/40 border border-white/5 rounded px-2 flex items-center justify-between text-zinc-300 overflow-hidden relative">
                      <span className="truncate">{clip.title}</span>
                      <span className="font-mono text-[7px] text-zinc-400 uppercase">{clip.isActiveLabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </motion.div>
        </div>

      </div>

      {/* Elegant scroll down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-50">
        <span className="font-display text-[9px] uppercase tracking-[0.25em] text-zinc-400">SCROLL DOWN</span>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-purple-500 via-purple-500/40 to-transparent animate-pulse" />
      </div>

    </section>
  );
}
