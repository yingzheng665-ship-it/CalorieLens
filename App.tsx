
import React, { useState, useEffect } from 'react';
import { AppView, Meal, UserStats } from './types';
import SplashScreen from './components/SplashScreen';
import HomeDashboard from './components/HomeDashboard';
import CameraView from './components/CameraView';
import AnalysisResultView from './components/AnalysisResultView';
import ProfileView from './components/ProfileView';
import { AnalysisResult } from './services/geminiService';

const INITIAL_MEALS: Meal[] = [
  {
    id: '1',
    name: 'Avocado Toast',
    category: 'Breakfast',
    time: '8:30 AM',
    calories: 350,
    macros: { carbs: 45, protein: 20, fat: 12 },
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-l_NIAYhDRcNibTnszIWWHll2R8GyVhN40d9tVhYG6TqMyXyDFKAdgsjVFfbngNm41Qea_sPcwYBbvqHcjs7DAVM3Api7PE_JgMe1x8kgCT0ZewthQiR3wynfV4yA5h_R-AOfGGYZwYljsbWu17iTEslt1OEAvioKrBtVVClG4i0sOvrUrc10nB7w8pZbtpVeMm9qP9WD-wy9bwBrPNVCslrQL8pRGZ3euYt8NbEO-aWhIfjQ_JtKdtn0w0qpwP5euRuKeJOcBx3B'
  },
  {
    id: '2',
    name: 'Chicken Salad',
    category: 'Lunch',
    time: '1:15 PM',
    calories: 410,
    macros: { carbs: 25, protein: 45, fat: 15 },
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApdsJmyt0PWGEseXfTvJA7WHsRXcCCphiYi7jol5wlyeTcbIWhTmX0iuIG2nxRCgLl4VmrC5O-LPSUxuiVcuWWFXpmzC1rqlJ4UqjjI13AlO7p5MrgQ7gLmNrrcxiDDCcaV04SCz7XOS2F7DMrnKdlVzJOKS8z0c2gWlm0lmqgBe9P3UuoD7F-zEgjbwep87e5nrgJfT0HnPCZFJq1q0t1cw94fDEiVpEfoUxsQMTEYIvJERF-f3B7dEitMScV9KNtfkNvmhMlPHRc'
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('splash');
  const [meals, setMeals] = useState<Meal[]>(INITIAL_MEALS);
  const [pendingAnalysis, setPendingAnalysis] = useState<{ result: AnalysisResult; image: string } | null>(null);

  useEffect(() => {
    if (view === 'splash') {
      const timer = setTimeout(() => setView('home'), 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const stats: UserStats = {
    dailyGoal: 2000,
    consumed: meals.reduce((sum, m) => sum + m.calories, 0),
    macros: {
      carbs: meals.reduce((sum, m) => sum + m.macros.carbs, 0),
      protein: meals.reduce((sum, m) => sum + m.macros.protein, 0),
      fat: meals.reduce((sum, m) => sum + m.macros.fat, 0),
    }
  };

  const handleAnalysisComplete = (result: AnalysisResult, image: string) => {
    setPendingAnalysis({ result, image });
    setView('analysis');
  };

  const handleAddMeal = () => {
    if (pendingAnalysis) {
      const newMeal: Meal = {
        id: Date.now().toString(),
        name: pendingAnalysis.result.foodName,
        category: 'Lunch', // Default
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        calories: pendingAnalysis.result.calories,
        macros: pendingAnalysis.result.macros,
        imageUrl: pendingAnalysis.image
      };
      setMeals([newMeal, ...meals]);
      setPendingAnalysis(null);
      setView('home');
    }
  };

  const renderView = () => {
    switch (view) {
      case 'splash':
        return <SplashScreen />;
      case 'home':
        return <HomeDashboard stats={stats} meals={meals} onNavigate={setView} />;
      case 'camera':
        return <CameraView onAnalysis={handleAnalysisComplete} onCancel={() => setView('home')} />;
      case 'analysis':
        return <AnalysisResultView 
                 data={pendingAnalysis?.result || null} 
                 image={pendingAnalysis?.image || ''} 
                 onAdd={handleAddMeal} 
                 onCancel={() => setView('camera')} 
               />;
      case 'profile':
        return <ProfileView onNavigate={setView} />;
      default:
        return <HomeDashboard stats={stats} meals={meals} onNavigate={setView} />;
    }
  };

  return (
    <div className="h-screen w-full flex flex-col max-w-md mx-auto relative shadow-2xl bg-white dark:bg-background-dark overflow-hidden">
      {renderView()}
    </div>
  );
};

export default App;
