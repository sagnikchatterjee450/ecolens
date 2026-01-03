
import React from 'react';
import { MOCK_ORG_DATA } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useActivities } from '../context/ActivityContext';

const Organization: React.FC = () => {
  const { stats } = useActivities();

  // Sync user data: Add current user's emissions to the Engineering department
  const syncedData = MOCK_ORG_DATA.map(org => {
    const isUserDept = org.department === 'Engineering';
    const totalEmissions = isUserDept ? org.totalEmissions + stats.totalEmissions : org.totalEmissions;
    const activeUsers = isUserDept ? org.activeUsers + 1 : org.activeUsers;
    
    return {
      name: org.department,
      emissions: totalEmissions,
      avgPerUser: totalEmissions / activeUsers,
      goal: (org.totalEmissions * (100 - org.reductionGoal)) / 100,
      activeUsers
    };
  });

  const totalOrgEmissions = syncedData.reduce((sum, d) => sum + d.emissions, 0);
  const totalOrgUsers = syncedData.reduce((sum, d) => sum + d.activeUsers, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organization Overview</h2>
          <p className="text-slate-500">Corporate sustainability performance and departmental benchmarks.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all">Export ESG Report</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Company Footprint</p>
          <h3 className="text-3xl font-bold text-slate-900">
            {totalOrgEmissions.toLocaleString(undefined, { maximumFractionDigits: 1 })} 
            <span className="text-sm font-medium text-slate-400 ml-2">kg CO2e</span>
          </h3>
          <p className="mt-2 text-xs text-emerald-600 font-bold">↓ 4.2% versus Q3 baseline</p>
        </div>
        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Avg per Employee</p>
          <h3 className="text-3xl font-bold text-slate-900">
            {(totalOrgEmissions / totalOrgUsers).toFixed(1)} 
            <span className="text-sm font-medium text-slate-400 ml-2">kg</span>
          </h3>
          <p className="mt-2 text-xs text-slate-400 font-bold uppercase tracking-tighter">Market Benchmark: 165.0 kg</p>
        </div>
        <div className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Net Zero Progress</p>
          <div className="flex items-end justify-between mb-2">
            <h3 className="text-3xl font-bold text-emerald-600">62%</h3>
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Target: 2030</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000" style={{width: '62%'}}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
          <h4 className="text-lg font-bold text-slate-900 mb-8">Department Comparison vs Target</h4>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={syncedData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 600, fontSize: 12}} width={100} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Legend verticalAlign="top" height={36} iconType="circle"/>
                <Bar dataKey="emissions" name="Current (kg)" fill="#64748b" radius={[0, 6, 6, 0]} barSize={20} />
                <Bar dataKey="goal" name="Target (kg)" fill="#10b981" radius={[0, 6, 6, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-widest">
              🏆 Leaderboard
            </h4>
          </div>
          <div className="divide-y divide-slate-50 flex-1">
            {syncedData.sort((a, b) => a.avgPerUser - b.avgPerUser).map((dept, i) => (
              <div key={dept.name} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-lg font-black text-slate-200 w-6">#{i+1}</span>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{dept.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{dept.activeUsers} members</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 text-sm">{dept.avgPerUser.toFixed(1)} kg</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-tighter">per user avg</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Organization;
