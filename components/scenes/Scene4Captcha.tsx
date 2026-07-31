'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Check, Heart, Sparkles } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene4Captcha({ onNext }: SceneProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Real video clips of Agbeke from root directory
  const tiles = [
    { id: 1, label: 'Gorgeous Smile', src: '/WhatsApp Video 2026-07-31 at 1.39.53 PM.mp4' },
    { id: 2, label: 'Cutest Vibe', src: '/WhatsApp Video 2026-07-31 at 1.40.00 PM (1).mp4' },
    { id: 3, label: 'Pure Magic', src: '/WhatsApp Video 2026-07-31 at 1.40.00 PM (2).mp4' },
    { id: 4, label: 'Sweetest Energy', src: '/WhatsApp Video 2026-07-31 at 1.42.06 PM.mp4' },
    { id: 5, label: 'My Favorite Person', src: '/WhatsApp Video 2026-07-31 at 1.43.24 PM.mp4' },
    { id: 6, label: 'Agbeke Forever', src: '/WhatsApp Video 2026-07-31 at 1.43.29 PM.mp4' },
  ];

  const handleTileClick = (idx: number) => {
    setSelectedIdx(idx);
    // Automatically advance to Scene 5 after 600ms upon selecting any video tile
    setTimeout(() => {
      onNext();
    }, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm glass-panel p-5 sm:p-7 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 text-[11px] font-mono uppercase tracking-wider border border-pink-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Security Check
            </div>
            <h2 className="text-lg font-bold text-white mt-1">Prove you&apos;re not a robot</h2>
          </div>
          <Sparkles className="w-5 h-5 text-pink-400" />
        </div>

        <div className="p-2.5 bg-pink-500/10 rounded-2xl border border-pink-500/30 text-left mb-4">
          <p className="text-xs text-pink-200/80">Select any video containing...</p>
          <p className="text-base font-extrabold text-white flex items-center gap-1.5 mt-0.5">
            &quot;My Future Wife ❤️&quot;
          </p>
        </div>

        {/* 3x2 Grid of Real Agbeke Video Clips */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {tiles.map((tile, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <motion.button
                key={tile.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTileClick(idx)}
                className={`relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 border ${
                  isSelected
                    ? 'border-pink-400 ring-2 ring-pink-500 shadow-lg glow-pink scale-95'
                    : 'border-white/15 hover:border-pink-500/50'
                }`}
              >
                <video
                  src={tile.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                <span className="absolute bottom-1 inset-x-1 text-[9px] font-semibold text-white drop-shadow leading-tight">
                  {tile.label}
                </span>

                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {selectedIdx !== null ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold text-sm flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Verified Successfully ✅</span>
          </motion.div>
        ) : (
          <p className="text-[11px] text-slate-400 font-mono">Tap any video of Agbeke to verify</p>
        )}
      </motion.div>
    </div>
  );
}
