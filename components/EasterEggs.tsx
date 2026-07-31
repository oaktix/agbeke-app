'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, X } from 'lucide-react';
import { playSparkleSound } from './AudioController';

interface EasterEggsProps {
  onHeartRain?: () => void;
}

export default function EasterEggs({}: EasterEggsProps) {
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [rainingHearts, setRainingHearts] = useState<{ id: number; left: number; delay: number; size: number }[]>([]);
  const [lastShakeTime, setLastShakeTime] = useState(0);

  // Device Motion Shake Detection
  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;
    const threshold = 15; // sensitivity

    const handleMotion = (event: DeviceMotionEvent) => {
      const current = event.accelerationIncludingGravity;
      if (!current) return;

      const { x, y, z } = current;
      if (x === null || y === null || z === null) return;

      const deltaX = Math.abs(x - lastX);
      const deltaY = Math.abs(y - lastY);
      const deltaZ = Math.abs(z - lastZ);

      if (deltaX + deltaY + deltaZ > threshold) {
        const now = Date.now();
        if (now - lastShakeTime > 20000) { // 20-second cooldown
          setLastShakeTime(now);
          triggerHeartRain();
        }
      }

      lastX = x;
      lastY = y;
      lastZ = z;
    };

    if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
        window.removeEventListener('devicemotion', handleMotion);
      }
    };
  }, [lastShakeTime]);

  const triggerHeartRain = () => {
    playSparkleSound();
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 90 + 5,
      delay: Math.random() * 1.5,
      size: Math.random() * 1.5 + 1,
    }));
    setRainingHearts(newHearts);

    setTimeout(() => {
      setRainingHearts([]);
    }, 5000);
  };

  return (
    <>
      {/* Raining Hearts Layer */}
      <AnimatePresence>
        {rainingHearts.length > 0 && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {rainingHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: '105vh', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4, delay: h.delay, ease: 'easeOut' }}
                style={{ left: `${h.left}%` }}
                className="absolute"
              >
                <Heart
                  className="text-pink-400 fill-pink-400/60 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]"
                  style={{ transform: `scale(${h.size})` }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Footer Hotspot for Hidden Coupon */}
      <footer className="fixed bottom-2 inset-x-0 flex justify-center items-center z-40 pointer-events-auto">
        <button
          onClick={() => setShowCouponModal(true)}
          className="w-12 h-6 opacity-0 hover:opacity-10 active:opacity-20 transition-opacity rounded-full bg-pink-500/20 flex items-center justify-center cursor-pointer"
          title="Hidden Secret"
          aria-label="Unlock hidden easter egg coupon"
        >
          <span className="text-[10px] text-pink-300 font-mono">❤️</span>
        </button>
      </footer>

      {/* Free Food Coupon Modal */}
      <AnimatePresence>
        {showCouponModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="w-full max-w-sm glass-panel-pink p-6 rounded-3xl relative text-center border border-pink-400/40 shadow-2xl"
            >
              <button
                onClick={() => setShowCouponModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-pink-500 to-red-400 flex items-center justify-center shadow-lg glow-pink">
                <Gift className="w-8 h-8 text-white animate-bounce" />
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-pink-500/20 text-pink-300 border border-pink-500/30 uppercase tracking-widest">
                Secret Easter Egg Unlocked
              </span>

              <h3 className="text-2xl font-bold text-white mt-3 mb-1">🎉 Coupon Unlocked</h3>
              <p className="text-xl font-black text-pink-400 tracking-wider my-2">FREE FOOD 🍕🧋</p>

              <p className="text-xs text-pink-200/80 mb-6 leading-relaxed">
                Redeemable on our next date night. Unlimited claims permitted for Agbeke. ❤️
              </p>

              <button
                onClick={() => setShowCouponModal(false)}
                className="w-full py-3 rounded-2xl font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200"
              >
                Redeem & Close ❤️
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
