
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { BADGE_ICONS } from '../constants';
import { useActivities } from '../context/ActivityContext';

const Dashboard: React.FC = () => {
  const { activities, stats } = useActivities();

  // Process data for charts
  const categoryData = activities.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.emissions;
    } else {
      acc.push({ name: curr.category, value: curr.emissions });
    }
    return acc;
  }, []);

  // Group by date for trend
  const trendData = [...activities]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-7)
    .map(a => ({
      name: a.date.split('-')[2],
      emissions: a.emissions
    }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Eco Dashboard</h2>
        <p className="text-slate-500">
          {activities.length > 0 
            ? `Analyzing ${activities.length} tracked activities. Your impact is live.`
            : "No activities logged yet. Begin by tracking your daily habits."}
        </p>
      </header>

      {/* Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Eco Score</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-4xl font-bold text-emerald-600">{stats.currentScore}</h3>
            <span className="text-sm text-slate-400">/ 100</span>
          </div>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${stats.currentScore}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Total Impact</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {stats.totalEmissions.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            <span className="text-sm font-medium text-slate-400 ml-2">kg CO2e</span>
          </h3>
          <p className="mt-2 text-xs text-slate-400 font-bold uppercase tracking-tight">Across all tracked metrics</p>
        </div>

        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Activity Log</p>
          <div className="flex items-center gap-3">
            <h3 className="text-4xl font-bold text-orange-500">{activities.length}</h3>
            <span className="text-2xl">⚡</span>
          </div>
          <p className="mt-2 text-[10px] text-emerald-600 font-black uppercase tracking-widest">Verified Entries</p>
        </div>

        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Environment</p>
          <h3 className="text-3xl font-bold text-indigo-600">Stable</h3>
          <p className="mt-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">Positive Trajectory</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
          <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Recent Footprint Trend
          </h4>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activities.length > 0 ? (
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                  <Tooltip 
                    cursor={{stroke: '#cbd5e1', strokeWidth: 1}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Line type="monotone" dataKey="emissions" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                </LineChart>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 italic font-medium">
                  Log your first activity to see trends.
                </div>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-center">
          <h4 className="text-lg font-bold text-slate-900 mb-6">Source Breakdown</h4>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {categoryData.length > 0 ? (
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 italic">
                  No data.
                </div>
              )}
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-6">
            {categoryData.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900">{((item.value / stats.totalEmissions) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <h4 className="text-lg font-bold text-slate-900 mb-6">Eco-Achievements</h4>
        <div className="flex flex-wrap gap-6">
          {stats.badges.map(badge => (
            <div key={badge} className="flex flex-col items-center gap-3 group">
              <div className="w-20 h-20 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center text-4xl shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-emerald-100 group-hover:shadow-xl cursor-help">
                {BADGE_ICONS[badge] || '🏆'}
              </div>
              <span className="text-[10px] font-black text-slate-400 text-center uppercase tracking-widest group-hover:text-emerald-600 transition-colors">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
