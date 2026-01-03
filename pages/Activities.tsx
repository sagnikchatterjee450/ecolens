
import React, { useState } from 'react';
import { EMISSION_FACTORS } from '../constants';
import { ActivityCategory } from '../types';
import { useActivities } from '../context/ActivityContext';

const Activities: React.FC = () => {
  const { activities, addActivity, deleteActivity, clearAll } = useActivities();
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({
    category: 'Travel' as ActivityCategory,
    description: '',
    value: 0
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addActivity({
      category: formData.category,
      description: formData.description,
      value: formData.value,
      unit: formData.category === 'Travel' ? 'km' : (formData.category === 'Energy' ? 'kWh' : '$'),
    });
    setShowAdd(false);
    setFormData({ category: 'Travel', description: '', value: 0 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Sustainability Log</h2>
          <p className="text-slate-500">Log your actual details below to see your real impact.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={clearAll}
            className="border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
          >
            Clear All Data
          </button>
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-semibold transition-all shadow-md active:scale-95"
          >
            {showAdd ? 'Cancel' : '+ Add Details'}
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-xl animate-in slide-in-from-top duration-300">
          <h3 className="text-lg font-bold text-slate-800 mb-4">What did you do today?</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wide">Category</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value as ActivityCategory})}
              >
                {Object.keys(EMISSION_FACTORS).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wide">Short Description</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                placeholder="e.g., Monthly electricity bill"
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wide">
                  Value ({formData.category === 'Travel' ? 'km' : (formData.category === 'Energy' ? 'kWh' : '$')})
                </label>
                <input 
                  type="number" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                  placeholder="0"
                  required
                  step="any"
                  value={formData.value || ''}
                  onChange={(e) => setFormData({...formData, value: parseFloat(e.target.value)})}
                />
              </div>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold h-[50px] shadow-lg shadow-emerald-100 transition-all active:scale-95">
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {activities.length > 0 ? (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Activity</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Value</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Impact</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activities.map(activity => (
                <tr key={activity.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-500">{activity.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl bg-slate-100 p-2 rounded-xl group-hover:bg-white transition-colors">
                        {activity.category === 'Travel' ? '🚗' : activity.category === 'Food' ? '🍔' : activity.category === 'Energy' ? '⚡' : activity.category === 'Waste' ? '♻️' : '🛍️'}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{activity.description}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{activity.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-600">{activity.value} {activity.unit}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-bold border border-rose-100">
                      {activity.emissions.toFixed(2)} kg CO2e
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => deleteActivity(activity.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-2"
                      title="Delete entry"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-20 text-center space-y-4">
            <div className="text-6xl grayscale opacity-20">🍃</div>
            <div>
              <p className="text-xl font-bold text-slate-900">Your log is empty</p>
              <p className="text-slate-500">Start by adding your first activity above!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;
