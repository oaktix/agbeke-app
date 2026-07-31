'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, CheckCircle2, Heart, ArrowRight } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene3Installation({ onNext }: SceneProps) {
  const steps = [0, 15, 43, 79, 100];
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  // Smoothly step through progress 0 -> 15 -> 43 -> 79 -> 100
  useEffect(() => {
    if (stepIndex < steps.length - 1) {
      const timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 1000); // 1s interval per progress step for better pacing
      return () => clearTimeout(timer);
    } else if (stepIndex === steps.length - 1 && !isComplete) {
      setIsComplete(true);

      // Trigger confetti burst
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fb7185', '#ffffff'],
      });

      // Automatic transition after 2.5 seconds
      const autoNextTimer = setTimeout(() => {
        onNextRef.current();
      }, 2500);

      return () => clearTimeout(autoNextTimer);
    }
  }, [stepIndex, isComplete, steps.length]);

  const currentPercent = steps[stepIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm glass-panel p-6 sm:p-8 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
          {isComplete ? (
            <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-bounce" />
          ) : (
            <Download className="w-8 h-8 text-pink-400 animate-pulse" />
          )}
        </div>

        <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-[11px] font-mono uppercase tracking-widest border border-pink-500/20">
          System Package
        </span>

        <h2 className="text-2xl font-bold text-white tracking-tight mt-3 mb-6">
          Install Love.exe
        </h2>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center text-xs font-mono text-pink-200/80">
            <span>{isComplete ? 'Installation Complete' : 'Extracting packages...'}</span>
            <span className="font-bold text-pink-400">{currentPercent}%</span>
          </div>

          <div className="w-full h-3.5 bg-slate-900/80 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-pink-300 rounded-full"
              animate={{ width: `${currentPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </div>
        </div>

        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-2xl bg-pink-500/15 border border-pink-500/40 text-pink-200 flex items-center justify-center gap-2 font-bold text-base glow-pink">
              <span>Installation Successful ❤️</span>
            </div>

            {/* Manual continue button fallback */}
            <button
              onClick={() => onNextRef.current()}
              className="w-full py-3.5 px-6 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
