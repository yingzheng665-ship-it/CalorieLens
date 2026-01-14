
import React, { useState, useEffect } from 'react';

const SplashScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 95 ? prev + Math.random() * 15 : prev));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-hidden select-none animate-in fade-in duration-700">
      <div className="h-12 w-full flex justify-between items-center px-8 pt-2">
        <span className="text-sm font-semibold text-sage/80 dark:text-white/50">9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-symbols-outlined !text-[14px] text-sage/80 dark:text-white/50">signal_cellular_4_bar</span>
          <span className="material-symbols-outlined !text-[14px] text-sage/80 dark:text-white/50">wifi</span>
          <span className="material-symbols-outlined !text-[14px] text-sage/80 dark:text-white/50">battery_full</span>
        </div>
      </div>
      
      <div className="flex grow flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center relative animate-pulse">
            <div className="flex items-center justify-center space-x-[-12px]">
              <span className="material-symbols-outlined text-[64px] text-primary" style={{ fontSize: '64px' }}>restaurant</span>
              <span className="material-symbols-outlined text-[64px] text-sage dark:text-primary/70" style={{ fontSize: '64px' }}>eco</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center pb-20 px-6">
        <div className="flex flex-col items-center">
          <h1 className="text-[#111713] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center">
            Nutri<span className="text-sage dark:text-primary">Vision</span> AI
          </h1>
          <p className="text-sage/70 dark:text-white/60 text-sm font-medium tracking-widest uppercase leading-normal pt-1 text-center">
            Intelligent Nutrition
          </p>
        </div>

        <div className="w-full max-w-[180px] flex flex-col gap-2 mt-12">
          <div className="rounded-full bg-sage/10 dark:bg-white/10 h-1 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-sage/40 dark:text-white/30 text-[10px] font-semibold text-center uppercase tracking-[0.2em]">Preparing your kitchen</p>
        </div>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-black/10 dark:bg-white/10 rounded-full"></div>
    </div>
  );
};

export default SplashScreen;
