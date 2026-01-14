
export interface MacroData {
  carbs: number;
  protein: number;
  fat: number;
}

export interface Meal {
  id: string;
  name: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  time: string;
  calories: number;
  macros: MacroData;
  imageUrl: string;
}

export interface UserStats {
  dailyGoal: number;
  consumed: number;
  macros: MacroData;
}

export type AppView = 'splash' | 'home' | 'camera' | 'analysis' | 'profile' | 'stats';
