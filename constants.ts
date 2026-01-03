
import { Activity, ActivityCategory, Recommendation, UserStats, OrgData } from './types';

export const EMISSION_FACTORS: Record<ActivityCategory, number> = {
  Travel: 0.17, // kg per km (average car)
  Energy: 0.4,  // kg per kWh
  Food: 2.5,    // kg per $ spent (rough estimate)
  Purchases: 1.2, // kg per $ spent
  Waste: 0.5    // kg per kg of waste
};

export const MOCK_ACTIVITIES: Activity[] = [
  { id: '1', date: '2024-05-15', category: 'Travel', description: 'Commute to office', value: 25, unit: 'km', emissions: 4.25 },
  { id: '2', date: '2024-05-15', category: 'Food', description: 'Steak Dinner', value: 45, unit: '$', emissions: 12.0 },
  { id: '3', date: '2024-05-16', category: 'Energy', description: 'Electric Bill', value: 120, unit: 'kWh', emissions: 48.0 },
  { id: '4', date: '2024-05-17', category: 'Travel', description: 'Flight to NYC', value: 1200, unit: 'km', emissions: 204.0 },
  { id: '5', date: '2024-05-18', category: 'Purchases', description: 'New Electronics', value: 200, unit: '$', emissions: 24.0 },
  { id: '6', date: '2024-05-19', category: 'Food', description: 'Vegan Groceries', value: 80, unit: '$', emissions: 4.0 },
];

export const MOCK_STATS: UserStats = {
  currentScore: 72,
  totalEmissions: 296.25,
  weeklyTrend: -12,
  badges: ['Early Adopter', 'Cycle Master', 'Plant Based'],
  streak: 5
};

export const MOCK_ORG_DATA: OrgData[] = [
  { department: 'Engineering', totalEmissions: 4500, activeUsers: 45, reductionGoal: 20 },
  { department: 'Marketing', totalEmissions: 2200, activeUsers: 15, reductionGoal: 15 },
  { department: 'HR', totalEmissions: 800, activeUsers: 8, reductionGoal: 10 },
  { department: 'Sales', totalEmissions: 6100, activeUsers: 30, reductionGoal: 25 },
];

export const BADGE_ICONS: Record<string, string> = {
  'Early Adopter': '🌱',
  'Cycle Master': '🚲',
  'Plant Based': '🥗',
  'Energy Saver': '💡',
  'Zero Waste': '♻️',
};
