
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeView, onNavigate }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 dark:bg-[#112116] border-t border-sage/10 pb-8 pt-2 z-20 backdrop-blur-lg">
      <div className="flex justify-around items-center px-6 relative">
        <button 
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-1 ${activeView === 'home' ? 'text-primary' : 'text-sage'}`}
        >
          <span className={`material-symbols-outlined font-bold ${activeView === 'home' ? 'fill-1' : ''}`}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <div className="absolute -top-8 left-1/2 -translate-x-1/2">
          <button 
            onClick={() => onNavigate('camera')}
            className="flex size-16 items-center justify-center rounded-full bg-[#fdfbf7] dark:bg-[#1c2e22] fab-shadow border-4 border-background-light dark:border-background-dark active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-primary text-3xl font-bold">photo_camera</span>
          </button>
        </div>

        <div className="w-16"></div>

        <button 
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center gap-1 ${activeView === 'profile' ? 'text-primary' : 'text-sage'}`}
        >
          <span className={`material-symbols-outlined ${activeView === 'profile' ? 'fill-1' : ''}`}>person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default Navigation;
