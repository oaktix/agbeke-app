'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle } from 'lucide-react';

interface SceneProps {
  onNext: () => void;
}

export default function Scene6Quiz({ onNext }: SceneProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const options = [
    { key: 'A', text: 'A. Qudus' },
    { key: 'B', text: 'B. Definitely Qudus' },
    { key: 'C', text: 'C. Still Qudus' },
    { key: 'D', text: 'D. Why are all the answers Qudus?' },
  ];

  const handleSelect = (key: string) => {
    setSelectedOption(key);
    // Automatically transition to Scene 7 after 600ms upon selecting any option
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
        className="w-full max-w-sm glass-panel p-6 sm:p-8 rounded-3xl border border-pink-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
          <HelpCircle className="w-7 h-7" />
        </div>

        <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-[11px] font-mono uppercase tracking-widest border border-pink-500/20">
          Pop Quiz
        </span>

        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-3 mb-6">
          Who is the cutest boyfriend?
        </h2>

        <div className="space-y-3 mb-6">
          {options.map((opt) => {
            const isSelected = selectedOption === opt.key;
            return (
              <motion.button
                key={opt.key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(opt.key)}
                className={`w-full p-4 rounded-2xl text-left text-sm font-medium transition-all duration-200 cursor-pointer flex items-center justify-between border ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 border-pink-400 text-white shadow-md glow-pink scale-98'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:border-pink-500/40 hover:bg-white/10'
                }`}
              >
                <span>{opt.text}</span>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
              </motion.button>
            );
          })}
        </div>

        {selectedOption ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold text-sm flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Correct Answer ✅</span>
          </motion.div>
        ) : (
          <p className="text-xs text-slate-400 font-mono">Select any option to proceed</p>
        )}
      </motion.div>
    </div>
  );
}
