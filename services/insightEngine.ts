
import { Activity } from '../types';

const MANTRAS = {
  HighTravel: [
    "The journey of a thousand miles begins with a single green choice. Travel light, live deep.",
    "Your wings are green. Every local trip saved is a breath for the planet.",
    "Explore the world without leaving a trace. Conscious movement is the ultimate freedom."
  ],
  HighEnergy: [
    "Energy is the currency of the universe. Spend it wisely at home.",
    "A bright future doesn't require a bright empty room. Efficiency is the new elegance.",
    "Power the world with your restraint. Every kilowatt saved is a win for nature."
  ],
  HighFood: [
    "What you put on your plate shapes the fate of the earth. Eat with intention.",
    "Flavor without the footprint. Plant-based choices are a vote for a thriving future.",
    "Savor the season, protect the climate. Your diet is your most powerful climate tool."
  ],
  HighPerformance: [
    "You are an eco-champion. Your consistency is the blueprint for a sustainable society.",
    "Leading by example is the only way to lead. Keep pushing the boundaries of green living.",
    "Your footprint is a path for others to follow. Walk it with pride."
  ],
  Generic: [
    "Sustainability is not a destination, but a way of traveling.",
    "We don't inherit the earth from our ancestors, we borrow it from our children.",
    "The greatest threat to our planet is the belief that someone else will save it."
  ]
};

export const getLocalInsights = (activities: Activity[], score: number) => {
  if (activities.length === 0) return null;

  const total = activities.reduce((sum, a) => sum + a.emissions, 0);
  const catSums = activities.reduce((acc: any, a) => {
    acc[a.category] = (acc[a.category] || 0) + a.emissions;
    return acc;
  }, {});

  const sortedCats = Object.keys(catSums).sort((a, b) => catSums[b] - catSums[a]);
  const primaryCat = sortedCats[0];
  const primaryPerc = Math.round((catSums[primaryCat] / total) * 100);

  // Determine Mantra Category
  let mantraPool = MANTRAS.Generic;
  if (score > 85) {
    mantraPool = MANTRAS.HighPerformance;
  } else if (primaryCat === 'Travel') {
    mantraPool = MANTRAS.HighTravel;
  } else if (primaryCat === 'Energy') {
    mantraPool = MANTRAS.HighEnergy;
  } else if (primaryCat === 'Food') {
    mantraPool = MANTRAS.HighFood;
  }

  const randomMantra = mantraPool[Math.floor(Math.random() * mantraPool.length)];

  const recommendations = [];

  if (primaryCat === 'Travel') {
    recommendations.push({
      title: 'Switch to Shared Transit',
      description: `Travel is your primary driver at ${primaryPerc}% of your total. Switching to public transit for just 2 days a week saves significantly.`,
      impact: 'High',
      reductionValue: (catSums.Travel * 0.3).toFixed(1)
    });
  }

  if (catSums.Energy > total * 0.25) {
    recommendations.push({
      title: 'Smart Energy Management',
      description: 'Your energy footprint is above the average threshold. Consider a smart thermostat to optimize climate control.',
      impact: 'Medium',
      reductionValue: (catSums.Energy * 0.15).toFixed(1)
    });
  }

  if (catSums.Food > total * 0.2) {
    recommendations.push({
      title: 'Planet-Forward Protein',
      description: 'Meat consumption has high methane output. Replacing beef with plant-based alternatives 3x a week makes a massive impact.',
      impact: 'High',
      reductionValue: (catSums.Food * 0.4).toFixed(1)
    });
  }

  // Fallback if we need more recs
  if (recommendations.length < 3) {
    recommendations.push({
      title: 'Zero-Waste Protocol',
      description: 'Reducing packaging waste and composting organic matter prevents landfill methane emissions.',
      impact: 'Medium',
      reductionValue: "12.5"
    });
  }

  return {
    analysis: `Your current footprint is primarily driven by ${primaryCat} (${primaryPerc}% of total). Focused reductions in this specific area will yield the highest Eco Score gains this month.`,
    recommendations: recommendations.slice(0, 3),
    motivationalTip: randomMantra
  };
};
