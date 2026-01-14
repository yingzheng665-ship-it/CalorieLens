
import React from 'react';
import { UserStats, Meal, AppView } from '../types';
import Navigation from './Navigation';

interface Props {
  stats: UserStats;
  meals: Meal[];
  onNavigate: (view: AppView) => void;
}

const HomeDashboard: React.FC<Props> = ({ stats, meals, onNavigate }) => {
  const percent = Math.min(100, (stats.consumed / stats.dailyGoal) * 100);
  const strokeDasharray = 691;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * percent) / 100;

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24 animate-in slide-in-from-right duration-500">
      <header className="flex items-center px-6 py-4 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBACQjMquwmSmj1ErosOMZxUc0mMxA-kC-Me1-Sq08-YXW9RtBV9m6iUWrUqAemJzQ5Ue-jZreERiZWQEh_B3cyoGPORQgrssXZiBO1NNToIP9c_rqMF9zQ8uGffv2e2NWFt53SCWe7ZdooUpXnkosux3FtRs35NZF3stxaDmRg-lh7Nf0DOlFNwnL70dKh5o8_WzvufsWbzjeRiSgqUL_wRTialBAx2-kSoN1mb_ovh2zGtP9v98WEaSpSkyIy7BDPd9yd44tf-aur")' }}
          ></div>
          <div>
            <p className="text-xs text-sage font-medium uppercase tracking-wider">Today</p>
            <h2 className="text-[#111713] dark:text-white text-lg font-bold leading-tight">Hi, Alex</h2>
          </div>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-[#1c2e22] ios-shadow">
          <span className="material-symbols-outlined text-sage">notifications</span>
        </button>
      </header>

      <section className="flex flex-col items-center py-6 px-4">
        <div className="relative flex items-center justify-center">
          <svg className="w-64 h-64 -rotate-90">
            <circle className="text-sage/10" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="12"></circle>
            <circle 
              className="text-primary transition-all duration-1000 ease-out" 
              cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" 
              strokeDasharray={strokeDasharray} 
              strokeDashoffset={strokeDashoffset} 
              strokeLinecap="round" strokeWidth="12"
            ></circle>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-bold tracking-tight dark:text-white">{(stats.dailyGoal - stats.consumed).toLocaleString()}</span>
            <span className="text-sage text-sm font-medium">kcal left</span>
            <div className="mt-2 px-3 py-1 bg-primary/10 rounded-full">
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{Math.round(percent)}% of goal</span>
            </div>
          </div>
        </div>
        <p className="mt-4 text-sage text-sm font-normal">Daily Goal: {stats.dailyGoal.toLocaleString()} kcal</p>
      </section>

      <section className="px-6 mb-8">
        <div className="grid grid-cols-3 gap-3">
          <MacroCard label="Protein" value={`${stats.macros.protein}g`} progress={Math.min(100, (stats.macros.protein / 150) * 100)} />
          <MacroCard label="Carbs" value={`${stats.macros.carbs}g`} progress={Math.min(100, (stats.macros.carbs / 250) * 100)} />
          <MacroCard label="Fat" value={`${stats.macros.fat}g`} progress={Math.min(100, (stats.macros.fat / 70) * 100)} />
        </div>
      </section>

      <section className="px-6 pb-4">
        <div className="flex justify-between items-end pb-4">
          <h3 className="text-[#111713] dark:text-white text-lg font-bold">Recent Meals</h3>
          <button className="text-primary text-sm font-bold">See All</button>
        </div>
        <div className="space-y-3">
          {meals.map(meal => (
            <div key={meal.id} className="flex items-center gap-4 bg-white dark:bg-[#1c2e22] p-3 rounded-xl ios-shadow">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-16"
                style={{ backgroundImage: `url("${meal.imageUrl}")` }}
              ></div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-[#111713] dark:text-white text-base font-bold leading-tight">{meal.name}</p>
                <p className="text-sage text-xs font-medium mt-1">{meal.category} • {meal.time}</p>
              </div>
              <div className="text-right">
                <p className="text-[#111713] dark:text-white text-base font-bold">{meal.calories}</p>
                <p className="text-sage text-[10px] font-medium uppercase">kcal</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Navigation activeView="home" onNavigate={onNavigate} />
    </div>
  );
};

const MacroCard: React.FC<{ label: string; value: string; progress: number }> = ({ label, value, progress }) => (
  <div className="flex flex-col gap-2 rounded-xl p-4 bg-white dark:bg-[#1c2e22] ios-shadow">
    <p className="text-sage text-[10px] font-bold uppercase tracking-wider">{label}</p>
    <p className="text-[#111713] dark:text-white text-xl font-bold">{value}</p>
    <div className="h-1.5 w-full bg-sage/10 rounded-full overflow-hidden">
      <div className="h-full bg-primary" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

export default HomeDashboard;
