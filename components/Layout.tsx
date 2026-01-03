
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useActivities } from '../context/ActivityContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { stats } = useActivities();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/activities', label: 'Activities', icon: '📝' },
    { path: '/insights', label: 'AI Insights', icon: '✨' },
    { path: '/admin', label: 'Organization', icon: '🏢' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 text-white p-1.5 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">EcoLens</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Score</span>
            <span className="text-sm font-bold text-emerald-600">{stats.currentScore} / 100</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-emerald-500 overflow-hidden shadow-sm">
            <img src="https://picsum.photos/id/64/100/100" alt="Profile" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white p-4 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                location.pathname === item.path
                  ? 'bg-emerald-50 text-emerald-700 font-bold shadow-sm ring-1 ring-emerald-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </aside>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden sticky bottom-0 z-30 bg-white border-t border-slate-200 px-2 py-2 flex justify-around shadow-lg">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'text-emerald-600'
                : 'text-slate-500'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
