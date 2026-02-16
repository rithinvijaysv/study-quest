
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  activeView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  const navItems = [
    { view: AppView.DASHBOARD, label: 'Quest Log', icon: '📜' },
    { view: AppView.TUTOR, label: 'Study Hall', icon: '🏛️' },
    { view: AppView.VISION, label: 'Vision Lab', icon: '🔮' },
    { view: AppView.QUIZ, label: 'Quiz Dungeon', icon: '⚔️' },
    { view: AppView.SAGE, label: 'Oral Sage', icon: '🧙‍♂️' },
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">
          🎓
        </div>
        <span className="hidden md:block font-quest text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          STUDY QUEST
        </span>
      </div>
      
      <nav className="flex-1 mt-6 px-3 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
              activeView === item.view
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="hidden md:block font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 p-3 rounded-xl hidden md:block">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">Active Buffs</p>
          <div className="flex gap-2">
            <span title="Focus Aura" className="text-lg">🔥</span>
            <span title="Scholar's Mind" className="text-lg">📖</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
