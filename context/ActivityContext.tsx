
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Activity, UserStats } from '../types';
import { MOCK_ACTIVITIES, MOCK_STATS, EMISSION_FACTORS } from '../constants';

interface ActivityContextType {
  activities: Activity[];
  addActivity: (activity: Omit<Activity, 'id' | 'date' | 'emissions'>) => void;
  deleteActivity: (id: string) => void;
  clearAll: () => void;
  stats: UserStats;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const ActivityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('ecolens_activities');
    return saved ? JSON.parse(saved) : MOCK_ACTIVITIES;
  });

  useEffect(() => {
    localStorage.setItem('ecolens_activities', JSON.stringify(activities));
  }, [activities]);

  const addActivity = (data: Omit<Activity, 'id' | 'date' | 'emissions'>) => {
    const factor = EMISSION_FACTORS[data.category];
    const newActivity: Activity = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      emissions: data.value * factor,
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const deleteActivity = (id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  };

  const clearAll = () => {
    setActivities([]);
  };

  const totalEmissions = activities.reduce((acc, curr) => acc + curr.emissions, 0);
  
  // Calculate a dynamic score based on emissions (simplified logic)
  // Higher score = lower emissions relative to a baseline of 500kg/mo
  const scoreBase = 500;
  const calculatedScore = Math.max(0, Math.min(100, Math.round(((scoreBase - totalEmissions) / scoreBase) * 100)));

  const stats: UserStats = {
    ...MOCK_STATS,
    totalEmissions,
    currentScore: calculatedScore > 0 ? calculatedScore : 50, // Default to a neutral score if data is empty
  };

  return (
    <ActivityContext.Provider value={{ activities, addActivity, deleteActivity, clearAll, stats }}>
      {children}
    </ActivityContext.Provider>
  );
};

export const useActivities = () => {
  const context = useContext(ActivityContext);
  if (!context) throw new Error('useActivities must be used within an ActivityProvider');
  return context;
};
