'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldAlert, Heart, ChevronRight, Search } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

type Phase = 'scanning' | 'scan_complete' | 'revealed';

export default function Scene1SystemAlert({ onNext }: SceneProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>('scanning');

  // Smooth progress bar to 100%
  useEffect(() => {
    if (phase !== 'scanning') return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setPhase('scan_complete');
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [phase]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm sm:max-w-md md:max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-red-500/20 shadow-2xl relative overflow-hidden"
      >
        {/* Glow accents */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shadow-inner">
          {phase === 'revealed' ? (
            <Heart className="w-8 h-8 text-pink-500 fill-pink-500 animate-pulse" />
          ) : phase === 'scan_complete' ? (
            <Search className="w-8 h-8 text-pink-400 animate-bounce" />
          ) : (
            <AlertTriangle className="w-8 h-8 text-red-400 animate-bounce" />
          )}
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs tracking-widest font-mono uppercase mb-3">
          <ShieldAlert className="w-3.5 h-3.5" />
          SYSTEM ALERT
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
          We&apos;ve detected someone stealing my heart...
        </h2>

        {/* PHASE 1: Scanning */}
        {phase === 'scanning' && (
          <div className="mt-6 space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
              <span>Scanning network...</span>
              <span>{Math.min(Math.round(progress), 100)}%</span>
            </div>
            <div className="w-full h-3 bg-slate-900/80 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-red-500 via-pink-500 to-rose-400 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.1 }}
              />
            </div>
          </div>
        )}

        {/* PHASE 2: Scan complete, waiting for button click */}
        {phase === 'scan_complete' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-6 space-y-5"
          >
            <div className="p-4 rounded-2xl bg-pink-500/10 border border-pink-500/30 text-pink-300">
              <p className="text-xs uppercase tracking-widest text-pink-400/80 font-mono mb-1">
                Identity Found
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">
                ❤️ Agbeke
              </p>
            </div>

            <button
              onClick={() => setPhase('revealed')}
              className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
            >
              <span>Reveal Identity</span>
              <Search className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {/* PHASE 3: Photo/video revealed */}
        {phase === 'revealed' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 space-y-5"
          >
            {/* Identity Card with Photo */}
            <div className="relative rounded-2xl overflow-hidden border border-pink-400/40 shadow-xl glow-pink">
              {/* Photo */}
              <div className="relative w-full aspect-[3/4] sm:aspect-[2/3] overflow-hidden">
                <video
                  src="/WhatsApp Video 2026-07-31 at 1.43.42 PM.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              {/* ID card footer */}
              <div className="absolute bottom-0 inset-x-0 p-4 text-left">
                <p className="text-[10px] uppercase tracking-widest text-pink-400 font-mono mb-0.5">Identity Confirmed</p>
                <p className="text-xl sm:text-2xl font-extrabold text-white leading-tight">❤️ Agbeke</p>
                <p className="text-xs text-pink-200/70 font-mono">Heart Thief | Classified ∞</p>
              </div>

              {/* Scan lines animation effect */}
              <motion.div
                initial={{ y: '-100%' }}
                animate={{ y: '100%' }}
                transition={{ duration: 1.5, ease: 'linear', repeat: 1 }}
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-pink-400/60 to-transparent pointer-events-none"
              />
            </div>

            <button
              onClick={onNext}
              className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
            >
              <span>Continue Investigation</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
