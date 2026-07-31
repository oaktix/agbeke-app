'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Heart, Smile, Trophy, Infinity as InfinityIcon, ArrowRight } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene7Dashboard({ onNext }: SceneProps) {
  const [loveLevel, setLoveLevel] = useState(0);
  const [smiles, setSmiles] = useState(0);

  // Animated counters
  useEffect(() => {
    const loveTimer = setInterval(() => {
      setLoveLevel((prev) => (prev < 100 ? prev + 4 : 100));
    }, 30);

    const smileTimer = setInterval(() => {
      setSmiles((prev) => (prev < 4836 ? prev + 128 : 4836));
    }, 25);

    return () => {
      clearInterval(loveTimer);
      clearInterval(smileTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg sm:max-w-xl md:max-w-2xl glass-panel p-6 sm:p-8 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 text-[11px] font-mono uppercase tracking-wider border border-pink-500/20">
              <Activity className="w-3.5 h-3.5" />
              Dev Analytics
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">Relationship Dashboard</h2>
          </div>
          <span className="text-[10px] sm:text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
            LIVE v1.0
          </span>
        </div>

        {/* Dashboard Grid - 2 columns on mobile, 4 columns on tablet & desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-6 text-left">
          {/* Card 1: Love Level */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-pink-400 mb-1">
              <span className="text-xs font-semibold text-slate-300">Love Level</span>
              <Heart className="w-4 h-4 fill-pink-500/40 text-pink-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{loveLevel}%</p>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-300"
                style={{ width: `${loveLevel}%` }}
              />
            </div>
          </motion.div>

          {/* Card 2: Smiles Generated */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-yellow-400 mb-1">
              <span className="text-xs font-semibold text-slate-300">Smiles Generated</span>
              <Smile className="w-4 h-4 text-yellow-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{smiles.toLocaleString()}</p>
            <p className="text-[10px] sm:text-xs text-emerald-400 font-mono mt-1">↑ +100% daily</p>
          </motion.div>

          {/* Card 3: Arguments Won */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-amber-400 mb-1">
              <span className="text-xs font-semibold text-slate-300">Arguments Won</span>
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-sm sm:text-base font-bold text-white my-1">
              You: <span className="text-emerald-400 font-black">2</span> | Me:{' '}
              <span className="text-pink-400 font-black">0 😂</span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-400 font-mono">Undisputed Champion</p>
          </motion.div>

          {/* Card 4: Times I Miss You */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-purple-400 mb-1">
              <span className="text-xs font-semibold text-slate-300">Times I Miss You</span>
              <InfinityIcon className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-3xl sm:text-4xl font-black text-pink-300 leading-none my-1 flex items-center gap-1">
              ∞
            </p>
            <p className="text-[10px] sm:text-xs text-pink-400/80 font-mono">Limit = Infinity</p>
          </motion.div>
        </div>

        <button
          onClick={onNext}
          className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          <span>Final Surprise</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
}
