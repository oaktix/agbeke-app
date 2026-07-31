'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface SceneProps {
  onRestart: () => void;
}

export default function Scene8FinalLetter({ onRestart }: SceneProps) {
  const sentences = [
    "Happy Girlfriend's Day, Agbeke.",
    "Building websites is easy.",
    "Building memories with you has been my favorite project.",
    "Thank you for choosing me every day.",
    "Your smile makes ordinary days feel special.",
    "Your kindness reminds me why I fell for you.",
    "Thank you for being my safe place.",
    "I can't wait for all the beautiful memories still ahead of us.",
    "Happy Girlfriend's Day.",
    "I love you. ❤️",
  ];

  const [visibleSentences, setVisibleSentences] = useState<string[]>([]);
  const [typedText, setTypedText] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const stateRef = useRef({
    sentenceIdx: 0,
    charIdx: 0,
  });

  // Fast & snappy typewriter effect
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | undefined;

    const runTypewriter = () => {
      const { sentenceIdx, charIdx } = stateRef.current;

      if (sentenceIdx >= sentences.length) {
        setIsFinished(true);
        launchFireworksAndConfetti();
        return;
      }

      const targetSentence = sentences[sentenceIdx];

      if (charIdx < targetSentence.length) {
        const nextChar = charIdx + 1;
        stateRef.current.charIdx = nextChar;
        setTypedText(targetSentence.slice(0, nextChar));
        timeoutId = setTimeout(runTypewriter, 8);
      } else {
        timeoutId = setTimeout(() => {
          setVisibleSentences((prev) => [...prev, targetSentence]);
          setTypedText('');
          stateRef.current.sentenceIdx = sentenceIdx + 1;
          stateRef.current.charIdx = 0;
          timeoutId = setTimeout(runTypewriter, 80);
        }, 100);
      }
    };

    timeoutId = setTimeout(runTypewriter, 100);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [sentences]);

  // Fireworks & continuous floating particles after letter completes
  const launchFireworksAndConfetti = () => {
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 40 * (timeLeft / duration);

      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random() * 0.4 + 0.1, y: Math.random() * 0.4 + 0.1 },
        colors: ['#f472b6', '#fb7185', '#ec4899', '#ffffff', '#ffd1dc'],
      });

      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random() * 0.4 + 0.5, y: Math.random() * 0.4 + 0.1 },
        colors: ['#f472b6', '#fb7185', '#ec4899', '#ffffff', '#ffd1dc'],
      });
    }, 350);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] w-full px-4 text-center pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg sm:max-w-xl md:max-w-2xl glass-panel-pink p-6 sm:p-10 rounded-3xl border border-pink-400/30 shadow-2xl relative overflow-hidden"
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-pink-500/20 border border-pink-400/40 flex items-center justify-center text-pink-400 glow-pink">
          <Heart className="w-8 h-8 fill-pink-500 text-pink-500 animate-pulse" />
        </div>

        <span className="px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-[11px] font-mono uppercase tracking-widest border border-pink-400/30">
          Our Special Story
        </span>

        {/* Love Letter Display */}
        <div className="my-6 space-y-3 text-center sm:text-left min-h-[220px] flex flex-col justify-center bg-black/40 p-6 sm:p-8 rounded-2xl border border-pink-500/20 shadow-inner">
          {visibleSentences.map((sentence, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`text-sm sm:text-base md:text-lg leading-relaxed ${
                idx === 0 || idx === visibleSentences.length - 1
                  ? 'text-pink-300 font-extrabold text-base sm:text-lg md:text-xl'
                  : 'text-slate-100 font-medium'
              }`}
            >
              {sentence}
            </motion.p>
          ))}

          {typedText && (
            <p className="text-sm sm:text-base md:text-lg font-semibold text-pink-200 leading-relaxed">
              {typedText}
              <span className="inline-block w-1.5 h-4 bg-pink-400 ml-1 animate-pulse" />
            </p>
          )}
        </div>

        {/* Footer Signature & Metadata */}
        <div className="pt-4 border-t border-white/10 text-center space-y-1 mb-2">
          <p className="text-xs sm:text-sm text-pink-200/80 font-medium flex items-center justify-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 inline" /> by
          </p>
          <p className="text-base sm:text-lg font-extrabold text-white tracking-wide">Qudus Oyedeji</p>
          <p className="text-[10px] sm:text-xs font-mono text-pink-400/80">Version Us Forever v1.0</p>
        </div>

        {/* Restart Button */}
        {isFinished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-6"
          >
            <button
              onClick={onRestart}
              className="w-full py-4 px-6 rounded-2xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white shadow-xl glow-pink hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base border border-pink-300/30"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Restart Our Story ❤️</span>
              <Sparkles className="w-4 h-4 text-yellow-300" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
