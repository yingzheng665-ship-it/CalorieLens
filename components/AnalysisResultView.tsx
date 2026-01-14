
import React from 'react';
import { AnalysisResult } from '../services/geminiService';

interface Props {
  data: AnalysisResult | null;
  image: string;
  onAdd: () => void;
  onCancel: () => void;
}

const AnalysisResultView: React.FC<Props> = ({ data, image, onAdd, onCancel }) => {
  if (!data) return null;

  // Simple calculation for donut chart visualization
  const totalMacros = data.macros.carbs + data.macros.protein + data.macros.fat;
  const carbsP = (data.macros.carbs / totalMacros) * 100;
  const proteinP = (data.macros.protein / totalMacros) * 100;
  const fatP = (data.macros.fat / totalMacros) * 100;

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark text-[#111713] dark:text-white animate-in slide-in-from-bottom duration-500 overflow-y-auto">
      <div className="flex items-center bg-transparent p-4 pb-2 justify-between">
        <button onClick={onCancel} className="text-[#111713] dark:text-white flex size-12 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-[#111713] dark:text-white text-lg font-bold flex-1 text-center">Analysis Result</h2>
        <div className="w-12"></div>
      </div>

      <main className="flex-1 flex flex-col px-4">
        <div className="mt-2 mb-6">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-white rounded-xl aspect-[4/3] shadow-sm border border-sage/10"
            style={{ backgroundImage: `url("${image}")` }}
          ></div>
        </div>

        <div className="bg-white dark:bg-background-dark/50 rounded-xl p-6 shadow-sm border border-sage/5 flex-1">
          <div className="flex flex-col items-center mb-8">
            <span className="text-sage font-medium text-sm uppercase tracking-widest mb-1">Total Energy</span>
            <h1 className="text-[#111713] dark:text-white tracking-tight text-[42px] font-extrabold leading-tight">
              {data.calories} <span className="text-2xl font-bold opacity-70">kcal</span>
            </h1>
          </div>

          <div className="flex flex-row items-center justify-around gap-6 mb-8">
            <div className="relative flex items-center justify-center size-32">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                {/* Protein */}
                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#64876f" strokeWidth="4" 
                        strokeDasharray={`${proteinP} ${100-proteinP}`} strokeDashoffset="0" />
                {/* Carbs */}
                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#20df60" strokeWidth="4" 
                        strokeDasharray={`${carbsP} ${100-carbsP}`} strokeDashoffset={`-${proteinP}`} />
                {/* Fat */}
                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#e5e7eb" strokeWidth="4" 
                        strokeDasharray={`${fatP} ${100-fatP}`} strokeDashoffset={`-${proteinP + carbsP}`} />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-[10px] text-sage font-bold uppercase">Macros</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1">
              <MacroRow label="Carbs" color="#20df60" value={`${data.macros.carbs}g`} />
              <MacroRow label="Protein" color="#64876f" value={`${data.macros.protein}g`} />
              <MacroRow label="Fats" color="#e5e7eb" value={`${data.macros.fat}g`} />
            </div>
          </div>

          <div className="border-t border-sage/10 pt-4">
            <div className="flex justify-between py-2">
              <p className="text-sage text-sm font-normal">Identified as</p>
              <p className="text-[#111713] dark:text-white text-sm font-semibold">{data.foodName}</p>
            </div>
            <div className="flex justify-between py-2">
              <p className="text-sage text-sm font-normal">Confidence</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-[#20df60]">verified</span>
                <p className="text-[#111713] dark:text-white text-sm font-semibold">{Math.round(data.confidence * 100)}% Match</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="p-4 bg-white dark:bg-background-dark border-t border-sage/5 flex flex-col gap-3 pb-8">
        <button 
          onClick={onAdd}
          className="w-full flex items-center justify-center rounded-xl h-14 bg-primary text-[#111713] gap-2 text-base font-bold transition-transform active:scale-95 shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add to Daily Log
        </button>
        <button onClick={onCancel} className="w-full flex items-center justify-center rounded-xl h-12 bg-transparent text-sage gap-2 text-sm font-bold">
          Retake Photo
        </button>
      </div>
    </div>
  );
};

const MacroRow: React.FC<{ label: string; color: string; value: string }> = ({ label, color, value }) => (
  <div className="flex items-center justify-between gap-4">
    <div className="flex items-center gap-2">
      <div className="size-2 rounded-full" style={{ backgroundColor: color }}></div>
      <p className="text-sage dark:text-sage/80 text-sm font-medium">{label}</p>
    </div>
    <p className="text-[#111713] dark:text-white text-sm font-bold text-right">{value}</p>
  </div>
);

export default AnalysisResultView;
