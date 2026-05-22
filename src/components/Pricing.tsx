import { useState } from 'react';
import { PRICING_TIERS } from '../data';
import { motion } from 'motion/react';
import { Check, Info, Sliders, ChevronRight } from 'lucide-react';

interface PricingProps {
  onPricingSelect: (packageName: string, estimatedPrice?: string) => void;
}

export default function Pricing({ onPricingSelect }: PricingProps) {
  // Calculator states
  const [videoType, setVideoType] = useState<'reels' | 'youtube' | 'cinematic'>('youtube');
  const [rawDuration, setRawDuration] = useState(30); // in minutes
  const [outputDuration, setOutputDuration] = useState(10); // in minutes
  const [includeSoundDesign, setIncludeSoundDesign] = useState(true);
  const [includeColorGrading, setIncludeColorGrading] = useState(true);
  const [includeSubtitles, setIncludeSubtitles] = useState(false);

  // Quote algorithm
  const calculateBespokeQuote = () => {
    let base = 0;
    if (videoType === 'reels') {
      base = 3 + outputDuration * 0.15;
    } else if (videoType === 'youtube') {
      base = 15 + outputDuration * 1.5;
    } else {
      base = 30 + outputDuration * 6;
    }
    
    // Add raw footage complexity multiplier
    const complexityFee = Math.max(0, (rawDuration - (videoType === 'reels' ? outputDuration : outputDuration * 2)) * 0.15);
    base += complexityFee;

    if (includeSoundDesign) base += videoType === 'cinematic' ? 12 : 4;
    if (includeColorGrading) base += videoType === 'cinematic' ? 15 : 6;
    if (includeSubtitles) base += videoType === 'reels' ? 5 : 3;

    return Math.round(base);
  };

  const estimatedQuote = calculateBespokeQuote();

  return (
    <section id="pricing" className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
      {/* Background visual neon cues */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-purple-950/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] bg-fuchsia-950/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
            CLEAR TERMS
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white font-black">
            INVESTMENT & PRICING
          </h2>
          <div className="w-12 h-[2.5px] bg-purple-500 rounded-full mt-1" />
          <p className="font-sans text-xs md:text-sm text-zinc-500 max-w-sm mt-2">
            Professional transparent options or fully customizable calculations suited to your creative pipeline.
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 transition-all duration-300 relative group text-left ${
                tier.popular
                  ? 'border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.15)] bg-[#0d071e]/60'
                  : 'border-purple-500/10 hover:border-purple-400/30'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-purple-600 text-black font-display text-[9px] font-extrabold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full shadow-lg">
                  Most Requested Tier
                </span>
              )}

              <div className="flex flex-col gap-4">
                {/* Name */}
                <div>
                  <h3 className="font-display text-lg font-bold text-white tracking-tight uppercase">
                    {tier.name}
                  </h3>
                  <p className="font-sans text-xs text-zinc-500 font-light mt-1.5 min-h-[40px] leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Price tag */}
                <div className="flex items-baseline gap-1 py-1 border-y border-purple-100/5">
                  <span className="font-display text-3xl md:text-4xl font-extrabold text-white">
                    {tier.price}
                  </span>
                  <span className="font-sans text-xs text-zinc-500 font-light lowercase">
                    / {tier.period}
                  </span>
                </div>

                {/* Features Checklist */}
                <div className="flex flex-col gap-3 pt-2">
                  <ul className="flex flex-col gap-2.5">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <span className="font-sans font-light leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="pt-4">
                <button
                  id={`pricing-select-${tier.id}`}
                  onClick={() => onPricingSelect(tier.name)}
                  className={`w-full py-3 rounded-xl font-display font-semibold text-xs transition-all duration-300 cursor-pointer ${
                    tier.popular
                      ? 'bg-purple-600 text-black hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                      : 'bg-white/5 border border-zinc-900 text-white hover:border-purple-500/50 hover:bg-purple-950/25'
                  }`}
                >
                  Book package inquiry
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Project Quote Planner */}
        <div id="quote-planner" className="mt-12 glass-panel rounded-2xl p-6 md:p-10 border border-purple-500/15 text-left relative overflow-hidden bg-[#070114]/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="absolute top-0 right-10 -translate-y-1/2 bg-purple-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-500/25 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="font-display text-[9px] text-purple-300 font-bold tracking-wider uppercase">DYNAMIC ESTIMATOR R2</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left side: Inputs Sliders */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  Bespoke Interactive Calculator
                </h3>
                <p className="font-sans text-xs text-zinc-400 font-light mt-1.5 leading-relaxed">
                  Need a custom retainer or specific timeline elements? Dial in your footage profile to instantly preview an adaptive creative estimation.
                </p>
              </div>

              {/* Select Video Type */}
              <div className="flex flex-col gap-2">
                <label className="font-display text-[10px] uppercase tracking-wider text-purple-400 font-bold">Project Architecture</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      setVideoType('reels');
                      setRawDuration(5);
                      setOutputDuration(1);
                    }}
                    className={`py-2 px-1 rounded-lg font-display text-xs font-semibold uppercase text-center cursor-pointer transition-all ${
                      videoType === 'reels' ? 'bg-purple-950/40 border border-purple-500/40 text-purple-200' : 'bg-transparent border border-zinc-900 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Short-Form / Reels
                  </button>
                  <button
                    onClick={() => {
                      setVideoType('youtube');
                      setRawDuration(30);
                      setOutputDuration(10);
                    }}
                    className={`py-2 px-1 rounded-lg font-display text-xs font-semibold uppercase text-center cursor-pointer transition-all ${
                      videoType === 'youtube' ? 'bg-purple-950/40 border border-purple-500/40 text-purple-200' : 'bg-transparent border border-zinc-900 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    YouTube Narrative
                  </button>
                  <button
                    onClick={() => {
                      setVideoType('cinematic');
                      setRawDuration(45);
                      setOutputDuration(3);
                    }}
                    className={`py-2 px-1 rounded-lg font-display text-xs font-semibold uppercase text-center cursor-pointer transition-all ${
                      videoType === 'cinematic' ? 'bg-purple-950/40 border border-purple-500/40 text-purple-200' : 'bg-transparent border border-zinc-900 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Commercial/Ad
                  </button>
                </div>
              </div>

              {/* Sliders Container */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Slider 1: Raw Footage Minute */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-display text-[10px] uppercase tracking-wider text-zinc-400">Raw Footage Length</span>
                    <strong className="font-mono text-white text-xs">{rawDuration} mins</strong>
                  </div>
                  <input
                    type="range"
                    min={videoType === 'reels' ? 1 : 10}
                    max={videoType === 'reels' ? 15 : 120}
                    value={rawDuration}
                    onChange={(e) => setRawDuration(Number(e.target.value))}
                    className="w-full accent-purple-500 bg-zinc-900 h-1 rounded cursor-pointer"
                  />
                  <span className="font-sans text-[10px] text-zinc-600">Total size of supplied source clips</span>
                </div>

                {/* Slider 2: Output Duration */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-display text-[10px] uppercase tracking-wider text-zinc-400">Final Edit Duration</span>
                    <strong className="font-mono text-white text-xs">
                      {videoType === 'reels' ? `${outputDuration} secs` : `${outputDuration} mins`}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={videoType === 'reels' ? 15 : 1}
                    max={videoType === 'reels' ? 60 : 30}
                    value={outputDuration}
                    onChange={(e) => setOutputDuration(Number(e.target.value))}
                    className="w-full accent-purple-500 bg-zinc-900 h-1 rounded cursor-pointer"
                  />
                  <span className="font-sans text-[10px] text-zinc-600">Est. duration of final exported file</span>
                </div>

              </div>

              {/* Toggles checkboxes */}
              <div className="flex flex-wrap gap-4 pt-2">
                
                {/* Toggle sound design */}
                <label className="flex items-center gap-2.5 bg-black/40 border border-zinc-900 rounded-xl px-4 py-3 cursor-pointer hover:border-purple-500/25 select-none transition-all">
                  <input
                    type="checkbox"
                    checked={includeSoundDesign}
                    onChange={(e) => setIncludeSoundDesign(e.target.checked)}
                    className="accent-purple-500 h-4 w-4 rounded cursor-pointer"
                  />
                  <div className="text-left">
                    <span className="font-display font-semibold text-xs text-zinc-200 uppercase block">Foley Sound Design</span>
                    <span className="font-sans text-[10px] text-zinc-500">Swooshes, background mix, SFX rises</span>
                  </div>
                </label>

                {/* Toggle Color grade */}
                <label className="flex items-center gap-2.5 bg-black/40 border border-zinc-900 rounded-xl px-4 py-3 cursor-pointer hover:border-purple-500/25 select-none transition-all">
                  <input
                    type="checkbox"
                    checked={includeColorGrading}
                    onChange={(e) => setIncludeColorGrading(e.target.checked)}
                    className="accent-purple-500 h-4 w-4 rounded cursor-pointer"
                  />
                  <div className="text-left">
                    <span className="font-display font-semibold text-xs text-zinc-200 uppercase block">Advanced Grading LUT</span>
                    <span className="font-sans text-[10px] text-zinc-500">Flat LOG-to-Rec709 matching keyframes</span>
                  </div>
                </label>

                {/* Toggle Subtitles */}
                <label className="flex items-center gap-2.5 bg-black/40 border border-zinc-900 rounded-xl px-4 py-3 cursor-pointer hover:border-purple-500/25 select-none transition-all">
                  <input
                    type="checkbox"
                    checked={includeSubtitles}
                    onChange={(e) => setIncludeSubtitles(e.target.checked)}
                    className="accent-purple-500 h-4 w-4 rounded cursor-pointer"
                  />
                  <div className="text-left">
                    <span className="font-display font-semibold text-xs text-zinc-200 uppercase block">Kinetic Subtitles</span>
                    <span className="font-sans text-[10px] text-zinc-500">High-retention captions + emoji overlays</span>
                  </div>
                </label>

              </div>

            </div>

            {/* Right side: Estimated price output */}
            <div className="lg:col-span-5 w-full flex flex-col gap-6 bg-purple-950/10 border border-purple-500/20 p-6 md:p-8 rounded-2xl relative text-center items-center justify-center">
              
              <div className="flex flex-col items-center">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-purple-400 font-bold">ESTIMATED VALUATION</span>
                <div className="mt-2 font-display text-5xl md:text-6xl font-black text-white tracking-tight flex items-baseline justify-center">
                  ${estimatedQuote}
                  <span className="font-sans text-xs text-zinc-500 font-light ml-2 uppercase">Starter Est</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 font-sans text-[11px] text-zinc-400 font-light">
                <p className="flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5 text-green-400 shrink-0" /> Rec709 correction included
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5 text-green-400 shrink-0" /> Handoff source XML sequences
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5 text-green-400 shrink-0" /> Includes 2 rounds of creative revisions
                </p>
              </div>

              <button
                id="lock-bespoke-quote-btn"
                onClick={() => onPricingSelect(`Bespoke Custom (${videoType})`, `$${estimatedQuote}`)}
                className="w-full py-4 rounded-xl font-display font-semibold text-xs text-black bg-white hover:bg-purple-100 shadow-[0_4px_25px_rgba(255,255,255,0.1)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Inquire & Lock this Quote
                <ChevronRight className="w-4 h-4 ml-0.5" />
              </button>

              <div className="flex items-center gap-1.5 justify-center text-zinc-600 text-[10px]">
                <Info className="w-3.5 h-3.5" />
                <span>Subject to final creative brief specs.</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
