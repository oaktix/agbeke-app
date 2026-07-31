'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function AudioController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAndStartAudio = () => {
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Rich lo-fi romantic piano melody chords (Cmaj9 - Am9 - Fmaj7 - G11)
      const chords = [
        [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
        [220.00, 261.63, 329.63, 392.00, 493.88], // Am9
        [174.61, 220.00, 261.63, 329.63, 440.00], // Fmaj7
        [196.00, 246.94, 293.66, 349.23, 523.25], // G11
      ];

      let step = 0;
      const playChord = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const currentChord = chords[step % chords.length];
        step++;

        currentChord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          // Soft warm triangle/sine timbre
          osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Gentle ambient envelope
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.08 - idx * 0.01, ctx.currentTime + 0.2);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(ctx.currentTime + idx * 0.12);
          osc.stop(ctx.currentTime + 3.8);
        });
      };

      playChord();
      const interval = setInterval(playChord, 3200);

      setIsPlaying(true);
      setIsMuted(false);

      return () => clearInterval(interval);
    } catch {
      // Audio fallback
    }
  };

  useEffect(() => {
    const handleUserInteraction = () => {
      initAndStartAudio();
    };

    // Attach listeners across window for instant audio trigger on click/tap
    window.addEventListener('click', handleUserInteraction, { once: true });
    window.addEventListener('touchstart', handleUserInteraction, { once: true });
    window.addEventListener('keydown', handleUserInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioCtxRef.current) {
      initAndStartAudio();
      return;
    }

    if (audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
      setIsMuted(true);
    } else {
      audioCtxRef.current.resume();
      setIsMuted(false);
    }
  };

  return (
    <button
      onClick={toggleMute}
      className="fixed top-5 right-5 z-50 flex items-center gap-2 px-3.5 py-2 rounded-full glass-panel text-xs text-pink-200 hover:text-white hover:border-pink-400/60 transition-all duration-300 shadow-xl cursor-pointer"
      aria-label="Toggle background audio"
    >
      {isMuted || !isPlaying ? (
        <VolumeX className="w-4 h-4 text-pink-400" />
      ) : (
        <Volume2 className="w-4 h-4 text-pink-400 animate-pulse" />
      )}
      <span className="font-semibold tracking-wide">{isMuted || !isPlaying ? 'Unmute Audio' : 'Music On'}</span>
    </button>
  );
}

// Function to play soft sparkle sound effect
export function playSparkleSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const frequencies = [523.25, 659.25, 783.99, 1046.50, 1318.51];

    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.08 + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + index * 0.08);
      osc.stop(ctx.currentTime + index * 0.08 + 0.7);
    });
  } catch {
    // Audio fallback
  }
}
