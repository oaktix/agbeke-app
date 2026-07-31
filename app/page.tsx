'use client';

import React, { useState } from 'react';
import SceneContainer from '@/components/SceneContainer';
import Scene1SystemAlert from '@/components/scenes/Scene1SystemAlert';
import Scene2LicenseAgreement from '@/components/scenes/Scene2LicenseAgreement';
import Scene3Installation from '@/components/scenes/Scene3Installation';
import Scene4Captcha from '@/components/scenes/Scene4Captcha';
import Scene5LoveQuestion from '@/components/scenes/Scene5LoveQuestion';
import Scene6Quiz from '@/components/scenes/Scene6Quiz';
import Scene7Dashboard from '@/components/scenes/Scene7Dashboard';
import Scene8FinalLetter from '@/components/scenes/Scene8FinalLetter';
import { AudioController } from '@/components/AudioController';
import EasterEggs from '@/components/EasterEggs';

export default function Home() {
  const [currentScene, setCurrentScene] = useState(1);

  const handleNextScene = () => {
    setCurrentScene((prev) => Math.min(prev + 1, 8));
  };

  const handleRestart = () => {
    setCurrentScene(1);
  };

  return (
    <main className="relative min-h-screen w-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-pink-500 selection:text-white">
      {/* Background Ambient Floating Glow Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] md:w-[800px] h-[350px] sm:h-[650px] md:h-[800px] bg-pink-600/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-red-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-10 left-10 w-[200px] sm:w-[450px] h-[200px] sm:h-[450px] bg-rose-500/10 rounded-full blur-[100px]" />

        {/* Background particle sparkles */}
        <div className="absolute top-20 left-1/4 w-1.5 h-1.5 bg-pink-400/40 rounded-full animate-float" />
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-pink-300/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-red-400/50 rounded-full animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Persistent Audio Manager */}
      <AudioController />

      {/* Persistent Easter Eggs (Device Motion Shake & Hidden Footer Coupon) */}
      <EasterEggs />

      {/* Main Scene Container - Scales cleanly across Desktop, Tablet & Mobile */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 md:p-10 my-auto min-h-[85vh]">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl transition-all duration-300">
          <SceneContainer sceneKey={currentScene}>
            {currentScene === 1 && <Scene1SystemAlert onNext={handleNextScene} />}
            {currentScene === 2 && <Scene2LicenseAgreement onNext={handleNextScene} />}
            {currentScene === 3 && <Scene3Installation onNext={handleNextScene} />}
            {currentScene === 4 && <Scene4Captcha onNext={handleNextScene} />}
            {currentScene === 5 && <Scene5LoveQuestion onNext={handleNextScene} />}
            {currentScene === 6 && <Scene6Quiz onNext={handleNextScene} />}
            {currentScene === 7 && <Scene7Dashboard onNext={handleNextScene} />}
            {currentScene === 8 && <Scene8FinalLetter onRestart={handleRestart} />}
          </SceneContainer>
        </div>
      </div>
    </main>
  );
}
