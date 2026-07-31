'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info, Heart, X } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene2LicenseAgreement({ onNext }: SceneProps) {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const checklistItems = [
    "Makes me smile every day",
    "Gives the best hugs",
    "Officially became my favorite human"
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm glass-panel p-6 sm:p-8 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
          <Heart className="w-7 h-7 fill-pink-500/30 text-pink-400" />
        </div>

        <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-[11px] font-mono uppercase tracking-widest border border-pink-500/20">
          Legal Agreement
        </span>

        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-3 mb-6">
          Relationship License Agreement v1.0
        </h2>

        <div className="space-y-3 mb-8 text-left">
          {checklistItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 * idx + 0.2 }}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-sm font-medium text-slate-200">{item}</span>
            </motion.div>
          ))}
        </div>

        <div className="space-y-3">
          <button
            onClick={onNext}
            className="w-full py-4 px-6 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg glow-pink hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <span>I Accept</span>
            <Heart className="w-4 h-4 fill-white" />
          </button>

          <button
            onClick={() => setShowInfoModal(true)}
            className="w-full py-3.5 px-6 rounded-2xl font-medium glass-panel text-slate-300 hover:text-white hover:border-pink-500/30 active:scale-95 transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Info className="w-4 h-4 text-pink-400" />
            <span>I Need More Information</span>
          </button>
        </div>
      </motion.div>

      {/* Additional Information Popup */}
      <AnimatePresence>
        {showInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 15 }}
              className="w-full max-w-xs glass-panel-pink p-6 rounded-3xl relative text-center border border-pink-400/40 shadow-2xl"
            >
              <button
                onClick={() => setShowInfoModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-lg font-bold text-white mb-4">Additional Information</h3>

              <div className="space-y-2.5 text-sm text-pink-100/90 font-medium my-4 bg-black/30 p-4 rounded-2xl border border-pink-500/20">
                <p>✨ You&apos;re beautiful.</p>
                <p>🌸 You&apos;re kind.</p>
                <p>😄 You&apos;re funny.</p>
                <p className="text-pink-300 font-bold mt-2 pt-2 border-t border-pink-500/20">
                  💖 You&apos;re officially stuck with me.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowInfoModal(false);
                  onNext();
                }}
                className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg hover:brightness-110 active:scale-95 transition-all text-xs sm:text-sm"
              >
                Got It & Accept ❤️
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
