import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Sparkles, Sliders, Volume2 } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const CINEMATIC_QUOTES = [
  "“The art of editing is the art of manipulating time and emotion.”",
  "“Editing is where the movie is made.” — Philip Kaufman",
  "“A video is a blank canvas. Sound design and grading give it life.”"
];

const STEPS = [
  { text: "Importing Raw Flat LOG footage...", icon: Film },
  { text: "Mapping color space to REC 709...", icon: Sliders },
  { text: "Layering ambient sub-basses and foley sync...", icon: Volume2 },
  { text: "Adding dynamic subtitle typography & overlays...", icon: Sparkles }
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Select a random quote
    setQuote(CINEMATIC_QUOTES[Math.floor(Math.random() * CINEMATIC_QUOTES.length)]);

    // Simulate progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 450);
          return 100;
        }
        
        // Dynamic increments
        const step = Math.random() * 8 + 3;
        const nextProgress = Math.min(100, Math.round(prev + step));
        
        // Map progress to steps
        const stepNum = Math.floor((nextProgress / 100) * STEPS.length);
        if (stepNum > currentStepIndex && stepNum < STEPS.length) {
          setCurrentStepIndex(stepNum);
        }
        
        return nextProgress;
      });
    }, 85);

    return () => clearInterval(timer);
  }, [currentStepIndex, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="loading-screen"
        className="fixed inset-0 bg-[#03000a] z-50 flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden"
        exit={{ 
          y: '-100%',
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
        }}
      >
        {/* Subtle background glowing orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none" />

        {/* Top: Branding label */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
            <span className="font-display font-medium text-xs tracking-[0.2em] text-purple-400 uppercase">
              Shahzaib Naseer / Production
            </span>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            RENDER ENGINE V4.1
          </span>
        </div>

        {/* Middle: Atmospheric quote & heavy counter */}
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <Film className="w-10 h-10 text-purple-400 animate-spin" style={{ animationDuration: '6s' }} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-lg md:text-xl text-zinc-300 italic font-light tracking-wide leading-relaxed px-4"
          >
            {quote}
          </motion.p>

          <div className="font-display text-7xl md:text-9xl font-bold tracking-tight text-gradient opacity-95 flex items-baseline">
            {progress}
            <span className="text-xl md:text-2xl text-purple-500 font-light ml-2">%</span>
          </div>
        </div>

        {/* Bottom: Progress Bar and technical details */}
        <div className="max-w-xl w-full mx-auto flex flex-col gap-4">
          {/* Animated active step */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStepIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 justify-center text-sm font-jakarta font-medium text-purple-300"
            >
              {(() => {
                const CurrentIcon = STEPS[Math.min(currentStepIndex, STEPS.length - 1)].icon;
                return <CurrentIcon className="w-4 h-4 text-purple-400 animate-bounce" />;
              })()}
              <span>{STEPS[Math.min(currentStepIndex, STEPS.length - 1)].text}</span>
            </motion.div>
          </AnimatePresence>

          {/* Progress bar glass lane */}
          <div className="w-full h-[3px] bg-zinc-900 rounded-full overflow-hidden relative border border-zinc-800/10">
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-purple-600 via-purple-400 to-fuchsia-400 shadow-[0_0_15px_rgba(168,85,247,0.7)]"
              style={{ width: `${progress}%` }}
              layoutId="loadBar"
            />
          </div>

          <div className="flex justify-between items-center text-[10px] text-zinc-600 font-mono uppercase tracking-wider px-1">
            <span>Encoding Sequence</span>
            <span>Est: Time Remaining ~0.4s</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
