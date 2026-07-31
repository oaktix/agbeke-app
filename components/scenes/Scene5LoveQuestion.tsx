'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene5LoveQuestion({ onNext }: SceneProps) {
  const [noCount, setNoCount] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNoClick = () => {
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    if (nextCount === 1) {
      setToastMessage('Hmm...that button seems broken.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const handleYesClick = () => {
    // Massive confetti burst
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#f472b6', '#fb7185', '#ec4899', '#ffffff', '#ffd1dc'],
    });

    setTimeout(() => {
      onNext();
    }, 1200);
  };

  // Evolving NO button style/transform based on press count
  const getNoButtonStyle = () => {
    switch (noCount) {
      case 1:
        return {};
      case 2:
        return { x: 50, y: -30 }; // Moved
      case 3:
        return { x: -60, y: 40, scale: 0.75 }; // Shrunk & moved
      case 4:
        return { x: 40, y: 60, scale: 0.6, rotate: 180 }; // Rotated & smaller
      default:
        return {};
    }
  };

  const isNoDeleted = noCount >= 5;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center relative">
      {/* Toast popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 z-50 px-4 py-2.5 rounded-full bg-pink-500/20 border border-pink-400/40 backdrop-blur-md text-pink-200 text-xs font-semibold shadow-lg"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm glass-panel p-6 sm:p-8 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
          <Heart className="w-8 h-8 fill-pink-500 text-pink-500 animate-pulse" />
        </div>

        <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-[11px] font-mono uppercase tracking-widest border border-pink-500/20">
          Important Question
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-4 mb-8">
          Do you love me? ❤️
        </h2>

        {!isNoDeleted ? (
          <div className="flex items-center justify-center gap-4 relative min-h-[60px]">
            {/* YES Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYesClick}
              className="py-4 px-8 rounded-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink cursor-pointer flex items-center gap-2 text-base"
            >
              <span>YES ❤️</span>
            </motion.button>

            {/* Runaway/Evolving NO Button */}
            <motion.button
              animate={getNoButtonStyle()}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={handleNoClick}
              className="py-4 px-6 rounded-2xl font-medium glass-panel text-slate-300 hover:text-white border border-white/20 active:scale-95 transition-all text-sm cursor-pointer"
            >
              <span>NO 😒</span>
            </motion.button>
          </div>
        ) : (
          /* Massive glowing center YES button once NO is deleted */
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="mt-4"
          >
            <button
              onClick={handleYesClick}
              className="w-full py-5 px-8 rounded-3xl font-extrabold bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white text-xl shadow-2xl glow-pink hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-3 border border-pink-300/40"
            >
              <Sparkles className="w-6 h-6 text-yellow-300 animate-spin" />
              <span>YES ❤️ (OF COURSE!)</span>
              <Heart className="w-6 h-6 fill-white" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
