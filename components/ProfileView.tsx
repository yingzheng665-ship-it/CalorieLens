
import React from 'react';
import { AppView } from '../types';
import Navigation from './Navigation';

interface Props {
  onNavigate: (view: AppView) => void;
}

const ProfileView: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark text-[#111713] dark:text-white animate-in slide-in-from-left duration-500 overflow-y-auto pb-24">
      <div className="sticky top-0 z-10 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-100 dark:border-gray-800">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <span className="material-symbols-outlined">settings</span>
        </div>
        <h2 className="text-[#111713] dark:text-white text-lg font-bold flex-1 text-center">Personal Center</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex items-center justify-center rounded-lg h-10 w-10">
            <span className="material-symbols-outlined">edit_note</span>
          </button>
        </div>
      </div>

      <main className="px-4">
        <div className="flex items-center gap-4 mt-6">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 border-4 border-white dark:border-gray-800 shadow-sm"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDJPcjlECOU-KKnf2TIYTC6O4ZsTt9S4_Komz9Xk47W-EQoLkMnULCtrjpDoLsegZP4e57Y9wTUR1Pr3NhfAXyOZhSS7IGv7iM7AwCkaiXW5WOYSfeWHufQUqZ6YQiI8SHFKquwNaQhHT0nRrQE7OYKD3ER0jlNPnQfqfxaLdQc_k52nmdtkp5lvrD12wnT2pcRtn8-40Hodr9Aa9DG0nsw9oxe9OVZxWocVQofFtTiYCb1-m-Nj1srajT3Cl7cPEU8yEgHJc9ygvQq")' }}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-[#111713] dark:text-white text-[22px] font-bold leading-tight">Alex Green</p>
            <p className="text-sage dark:text-primary text-base font-normal">Healthy Eating Enthusiast</p>
            <button className="mt-2 flex items-center justify-center rounded-xl h-8 px-4 bg-primary/10 text-sage dark:text-primary text-xs font-bold border border-primary/20">
              Edit Profile
            </button>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-bold pb-2">Monthly Progress</h3>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 border border-gray-100 dark:border-gray-700">
             <div className="flex items-center justify-between mb-4">
              <button className="text-sage"><span className="material-symbols-outlined">chevron_left</span></button>
              <p className="font-bold">October 2023</p>
              <button className="text-sage"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
            <div className="grid grid-cols-7 text-center gap-y-2">
              {['S','M','T','W','T','F','S'].map(d => <p key={d} className="text-sage text-[12px] font-bold">{d}</p>)}
              {[29,30,1,2,3,4,5,6,7,8,9,10,11,12].map((day, i) => (
                <div key={i} className={`h-8 flex flex-col items-center justify-center relative ${i < 2 ? 'opacity-30' : ''}`}>
                  <span className={`text-sm font-medium ${day === 5 ? 'bg-primary text-white size-7 rounded-full flex items-center justify-center' : ''}`}>
                    {day}
                  </span>
                  {[3,4,7,8,10].includes(day) && day !== 5 && (
                    <div className="size-1 bg-primary rounded-full absolute bottom-0"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-bold pb-3">Body Metrics</h3>
          <div className="grid grid-cols-3 gap-3">
            <MetricCard icon="straighten" label="Height" value="175" unit="cm" />
            <MetricCard icon="monitor_weight" label="Weight" value="70.2" unit="kg" />
            <MetricCard icon="flag" label="Goal" value="2100" unit="kcal" />
          </div>
        </div>

        <div className="mt-8 space-y-2 mb-8">
          <MenuRow icon="restaurant" label="My Food Library" />
          <MenuRow icon="monitoring" label="Health Reports" />
          <MenuRow icon="notifications" label="Meal Reminders" extra="Daily" />
        </div>
      </main>

      <Navigation activeView="profile" onNavigate={onNavigate} />
    </div>
  );
};

const MetricCard: React.FC<{ icon: string; label: string; value: string; unit: string }> = ({ icon, label, value, unit }) => (
  <div className="bg-cream dark:bg-gray-800 p-4 rounded-xl border border-primary/10 flex flex-col items-center justify-center gap-1 shadow-sm">
    <span className="material-symbols-outlined text-primary mb-1">{icon}</span>
    <p className="text-sage dark:text-gray-400 text-xs font-medium uppercase tracking-wider">{label}</p>
    <p className="text-[#111713] dark:text-white text-lg font-bold">{value}<span className="text-sm font-normal ml-0.5">{unit}</span></p>
  </div>
);

const MenuRow: React.FC<{ icon: string; label: string; extra?: string }> = ({ icon, label, extra }) => (
  <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm active:bg-gray-50 transition-colors">
    <div className="flex items-center gap-3">
      <div className="bg-primary/10 p-2 rounded-lg">
        <span className="material-symbols-outlined text-sage dark:text-primary">{icon}</span>
      </div>
      <span className="font-bold text-[#111713] dark:text-white">{label}</span>
    </div>
    <div className="flex items-center gap-2">
      {extra && <span className="text-xs text-sage font-medium">{extra}</span>}
      <span className="material-symbols-outlined text-gray-400">chevron_right</span>
    </div>
  </div>
);

export default ProfileView;
