import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ExternalLink, Sliders, Volume2, Sparkles, MessageCircle, Eye, Calendar, User, Film } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'youtube', label: 'YouTube Masterclass' },
  { id: 'cinematic', label: 'Cinematic Promos' },
  { id: 'reels', label: 'Reels / Shorts' },
  { id: 'motion-graphics', label: 'Motion Graphics' }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Timeline Layer Explorer state - showing how standard foley or overlays accumulate
  const [soloLayer, setSoloLayer] = useState<string | null>(null);
  const [activeLayers, setActiveLayers] = useState<string[]>(['aroll', 'broll', 'sfx', 'foley', 'lut', 'subtitles']);

  const toggleLayer = (layerId: string) => {
    if (activeLayers.includes(layerId)) {
      setActiveLayers(activeLayers.filter((l) => l !== layerId));
    } else {
      setActiveLayers([...activeLayers, layerId]);
    }
  };

  const setSolo = (layerId: string) => {
    if (soloLayer === layerId) {
      setSoloLayer(null);
      setActiveLayers(['aroll', 'broll', 'sfx', 'foley', 'lut', 'subtitles']);
    } else {
      setSoloLayer(layerId);
      setActiveLayers([layerId]);
    }
  };

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[350px].h-[350px] bg-fuchsia-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
            SELECTED MASTERPIECES
          </h2>
          <div className="w-12 h-[2.5px] bg-purple-500 rounded-full mt-1" />
          <p className="font-sans text-xs md:text-sm text-zinc-500 max-w-md mt-2">
            Click on any cinematic tile to watch the video edit, inspect statistics, and review track deliverables.
          </p>
        </div>

        {/* Category Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-4 border-b border-purple-100/5 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-4 py-2.5 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'text-black bg-white shadow-[0_0_15px_rgba(255,255,255,0.15)]'
                  : 'text-zinc-400 border border-zinc-900 hover:border-purple-500/30 hover:text-purple-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Blocks Grid */}
        <motion.div
          id="portfolio-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                onClick={() => setSelectedProject(proj)}
                className="group relative cursor-pointer glass-panel border-purple-500/10 hover:border-purple-500/30 rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
              >
                {/* Visual Thumbnail cover */}
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-75 group-hover:opacity-60"
                  />
                  
                  {/* Neon vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020006] via-[#020006]/35 to-transparent" />
                  
                  {/* Live CTR metrics banner if exists */}
                  {proj.stats && (
                    <div className="absolute top-3 left-3 bg-purple-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-purple-500/25 flex items-center gap-1.5 shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                      <span className="font-mono text-[9px] text-purple-300 font-bold uppercase">
                        {proj.stats.label}: {proj.stats.value}
                      </span>
                    </div>
                  )}

                  {/* Play icon scale animation */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/50 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)] group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </div>
                  </div>

                  <span className="absolute bottom-3 right-3 font-mono text-[10px] bg-black/70 px-2 py-0.5 rounded text-zinc-300 border border-zinc-800">
                    {proj.length}
                  </span>
                </div>

                {/* Cover Details footer */}
                <div className="p-5 flex flex-col justify-between flex-1 text-left">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[9px] text-purple-400 font-bold uppercase tracking-widest">
                      {proj.category.toUpperCase().replace('-', ' ')}
                    </span>
                    <h3 className="font-display text-base font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-sans text-xs text-zinc-500 font-light line-clamp-2 leading-relaxed mt-1">
                      {proj.description}
                    </p>
                  </div>

                  {/* Badges/Tags list */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {proj.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[9px] text-zinc-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* NLE Timeline Exploration Sandbox */}
        <div className="mt-16 glass-panel rounded-2xl p-6 md:p-8 border border-purple-500/15 text-left bg-[#050110]/50 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative">
          
          <div className="absolute top-0 right-10 -translate-y-1/2 bg-purple-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-500/25 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-purple-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span className="font-display text-[9px] text-purple-300 font-bold tracking-wider uppercase">TIMELINE SOLOS LABS</span>
          </div>

          <div className="max-w-xl flex flex-col gap-1.5">
            <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              Interactive Multi-Track Editor Simulation
            </h3>
            <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed">
              High-end video edits aren't made with just standard cuts. They are layered masterworks. Toggle the channels below to see what sound blocks, graphics, and grading chemistry Shahzaib blends to form a final cinema-quality video cut.
            </p>
          </div>

          {/* Interactive Tracks Editor Pane */}
          <div className="mt-8 flex flex-col gap-3">
            
            {/* Visualizer output bar monitor */}
            <div className="bg-black/80 rounded-xl p-4 border border-zinc-950 flex flex-col gap-3 relative">
              <span className="absolute top-2.5 right-4 font-mono text-[9px] text-zinc-600">MASTER AUDIO MONITOR</span>
              <div className="flex items-end justify-between h-8 px-1">
                {[...Array(30)].map((_, i) => {
                  // If layer toggled off, show flat line
                  const isMuted = activeLayers.length === 0;
                  const amp = isMuted ? 5 : Math.random() * 85 + 15;
                  return (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${
                        activeLayers.includes('lut') ? 'bg-purple-500' : 'bg-zinc-600'
                      }`}
                      style={{
                        height: `${amp}%`,
                        opacity: activeLayers.length > 0 ? 0.8 : 0.2
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Simulated Tracks List */}
            <div className="flex flex-col gap-2 font-mono text-xs text-white">
              
              {/* Layer 1: V2 - Color LUT */}
              <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                activeLayers.includes('lut')
                   ? 'bg-purple-900/10 border-purple-500/30 text-purple-200'
                   : 'bg-zinc-950/30 border-zinc-900 text-zinc-500'
              }`}>
                <div className="flex items-center gap-3">
                  <Sliders className={`w-4 h-4 ${activeLayers.includes('lut') ? 'text-purple-400' : 'text-zinc-650'}`} />
                  <div>
                    <span className="font-bold text-[10px] text-zinc-600 uppercase mr-2">[TRACK V3]</span>
                    <span className="font-sans font-medium text-xs">LUT Color Calibration Session</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLayer('lut')}
                    className="px-2.5 py-1 text-[10px] bg-black/60 border border-white/5 hover:border-white/20 rounded cursor-pointer"
                  >
                    {activeLayers.includes('lut') ? 'Mute' : 'Enable'}
                  </button>
                  <button
                    onClick={() => setSolo('lut')}
                    className={`px-2 py-1 text-[10px] rounded cursor-pointer ${soloLayer === 'lut' ? 'bg-purple-500 text-black' : 'bg-purple-950/40 border border-purple-500/20 text-purple-300'}`}
                  >
                    Solo
                  </button>
                </div>
              </div>

              {/* Layer 2: V1 - After Effects & Subtitles */}
              <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                activeLayers.includes('subtitles')
                   ? 'bg-purple-900/10 border-purple-500/30 text-purple-200'
                   : 'bg-zinc-950/30 border-zinc-900 text-zinc-500'
              }`}>
                <div className="flex items-center gap-3">
                  <Sparkles className={`w-4 h-4 ${activeLayers.includes('subtitles') ? 'text-fuchsia-400' : 'text-zinc-650'}`} />
                  <div>
                    <span className="font-bold text-[10px] text-zinc-600 uppercase mr-2">[TRACK V2]</span>
                    <span className="font-sans font-medium text-xs">Kinetic Dynamic Captions & Gfx Overlays</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLayer('subtitles')}
                    className="px-2.5 py-1 text-[10px] bg-black/60 border border-white/5 hover:border-white/20 rounded cursor-pointer"
                  >
                    {activeLayers.includes('subtitles') ? 'Mute' : 'Enable'}
                  </button>
                  <button
                    onClick={() => setSolo('subtitles')}
                    className={`px-2 py-1 text-[10px] rounded cursor-pointer ${soloLayer === 'subtitles' ? 'bg-purple-500 text-black' : 'bg-purple-950/40 border border-purple-500/20 text-purple-300'}`}
                  >
                    Solo
                  </button>
                </div>
              </div>

              {/* Layer 3: A1 - SFX Swooshes & Rises */}
              <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                activeLayers.includes('sfx')
                   ? 'bg-purple-900/10 border-purple-500/30 text-purple-200'
                   : 'bg-zinc-950/30 border-zinc-900 text-zinc-500'
              }`}>
                <div className="flex items-center gap-3">
                  <Volume2 className={`w-4 h-4 ${activeLayers.includes('sfx') ? 'text-cyan-400' : 'text-zinc-650'}`} />
                  <div>
                    <span className="font-bold text-[10px] text-zinc-600 uppercase mr-2">[TRACK A2]</span>
                    <span className="font-sans font-medium text-xs">Sound Effects Soundscapes (Swooshes, Cues, Risers)</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLayer('sfx')}
                    className="px-2.5 py-1 text-[10px] bg-black/60 border border-white/5 hover:border-white/20 rounded cursor-pointer"
                  >
                    {activeLayers.includes('sfx') ? 'Mute' : 'Enable'}
                  </button>
                  <button
                    onClick={() => setSolo('sfx')}
                    className={`px-2 py-1 text-[10px] rounded cursor-pointer ${soloLayer === 'sfx' ? 'bg-purple-500 text-black' : 'bg-purple-950/40 border border-purple-500/20 text-purple-300'}`}
                  >
                    Solo
                  </button>
                </div>
              </div>

              {/* Layer 4: A2 - Ambient Foley Drums */}
              <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                activeLayers.includes('foley')
                   ? 'bg-purple-900/10 border-purple-500/30 text-purple-200'
                   : 'bg-zinc-950/30 border-zinc-900 text-zinc-500'
              }`}>
                <div className="flex items-center gap-3">
                  <Volume2 className={`w-4 h-4 ${activeLayers.includes('foley') ? 'text-teal-400' : 'text-zinc-650'}`} />
                  <div>
                    <span className="font-bold text-[10px] text-zinc-600 uppercase mr-2">[TRACK A1]</span>
                    <span className="font-sans font-medium text-xs">Foley Audio (Sub-bass, Environmental Layerings)</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLayer('foley')}
                    className="px-2.5 py-1 text-[10px] bg-black/60 border border-white/5 hover:border-white/20 rounded cursor-pointer"
                  >
                    {activeLayers.includes('foley') ? 'Mute' : 'Enable'}
                  </button>
                  <button
                    onClick={() => setSolo('foley')}
                    className={`px-2 py-1 text-[10px] rounded cursor-pointer ${soloLayer === 'foley' ? 'bg-purple-500 text-black' : 'bg-purple-950/40 border border-purple-500/20 text-purple-300'}`}
                  >
                    Solo
                  </button>
                </div>
              </div>

            </div>

            {/* Clear all solor */}
            <div className="flex justify-end mt-2">
              <button
                onClick={() => {
                  setSoloLayer(null);
                  setActiveLayers(['lut', 'subtitles', 'sfx', 'foley']);
                }}
                className="font-mono text-[9px] text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                [ RESET TIMELINE MAP ]
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Cinematic Details Media Player Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="portfolio-player-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03000a]/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="w-full max-w-4xl bg-[#0a0516] border border-purple-550/20 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.25)] flex flex-col"
            >
              
              {/* Modal Header bar */}
              <div className="flex items-center justify-between p-4 border-b border-purple-50/10">
                <div className="flex items-center gap-2.5">
                  <Film className="w-4 h-4 text-purple-400" />
                  <span className="font-display font-semibold text-xs text-purple-300 uppercase tracking-widest">{selectedProject.client} Spec Showcase</span>
                </div>
                <button
                  id="close-portfolio-modal"
                  onClick={() => setSelectedProject(null)}
                  className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Video Player Box */}
              <div className="relative aspect-video w-full bg-black leading-none border-b border-purple-50/5">
                <iframe
                  title={selectedProject.title}
                  src={`${selectedProject.videoUrl}?autoplay=1&mute=0`}
                  className="absolute inset-0 w-full h-full border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Modal Details text and side metrics */}
              <div className="p-6 md:p-8 flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-8 max-h-[25vh] md:max-h-none overflow-y-auto text-left">
                
                {/* Text column */}
                <div className="md:col-span-8 flex flex-col gap-4">
                  <div>
                    <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                      {selectedProject.category.toUpperCase().replace('-', ' ')}
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-bold text-white tracking-tight mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <p className="font-sans text-xs md:text-sm text-zinc-400 font-light leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {selectedProject.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[9px] text-zinc-400 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sidebar Metrics column */}
                <div className="md:col-span-4 glass-panel border-purple-550/10 rounded-xl p-4 flex flex-col gap-4 text-xs font-sans font-light">
                  <h4 className="font-display text-[10px] uppercase tracking-wider text-purple-300 font-bold mb-1">Project Metadata</h4>
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-zinc-500 border-b border-white/5 pb-2">
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Client</span>
                      <strong className="text-zinc-200 font-medium">{selectedProject.client}</strong>
                    </div>

                    <div className="flex items-center justify-between text-zinc-500 border-b border-white/5 pb-2">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Handover Year</span>
                      <strong className="text-zinc-200 font-medium">{selectedProject.year}</strong>
                    </div>

                    <div className="flex items-center justify-between text-zinc-500 border-b border-white/5 pb-2">
                      <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> Total Duration</span>
                      <strong className="text-zinc-200 font-medium">{selectedProject.length}</strong>
                    </div>

                    {selectedProject.stats && (
                      <div className="flex items-center justify-between text-zinc-500">
                        <span className="flex items-center gap-1.5 text-purple-400 font-semibold"><Sparkles className="w-3.5 h-3.5" /> {selectedProject.stats.label}</span>
                        <strong className="text-purple-300 font-bold">{selectedProject.stats.value}</strong>
                      </div>
                    )}
                  </div>
                </div>

              </div>
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
