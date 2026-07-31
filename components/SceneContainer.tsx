'use client';

import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface SceneContainerProps {
  sceneKey: number;
  children: React.ReactNode;
}

// 60fps Apple Keynote style transition (shrinking & fading upward, sliding upward)
const sceneVariants: Variants = {
  initial: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const, // Type assertion as tuple for Framer Motion cubic-bezier
    },
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: [0.7, 0, 0.84, 0] as const,
    },
  },
};

export default function SceneContainer({ sceneKey, children }: SceneContainerProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={sceneKey}
          variants={sceneVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full flex items-center justify-center"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
