
export type ActivityCategory = 'Travel' | 'Energy' | 'Food' | 'Purchases' | 'Waste';

export interface Activity {
  id: string;
  date: string;
  category: ActivityCategory;
  description: string;
  value: number; // e.g., km, kWh, dollars
  unit: string;
  emissions: number; // kg CO2e
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  category: ActivityCategory;
  potentialReduction: number; // kg CO2e per month
}

export interface UserStats {
  currentScore: number; // 0-100
  totalEmissions: number; // kg CO2e
  weeklyTrend: number; // percentage change
  badges: string[];
  streak: number;
}

export interface OrgData {
  department: string;
  totalEmissions: number;
  activeUsers: number;
  reductionGoal: number;
}
