
import React from 'react';
import { Quest } from '../types';

interface DashboardProps {
  quests: Quest[];
  xp: number;
  level: number;
  onCompleteQuest: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ quests, xp, onCompleteQuest }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="mb-10">
        <h1 className="text-4xl font-quest font-bold mb-2">Welcome, Seeker</h1>
        <p className="text-slate-400 text-lg">Continue your journey of knowledge. Your next challenge awaits.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <div className="text-slate-400 text-sm font-bold uppercase mb-2">Total Mastery</div>
          <div className="text-3xl font-quest font-bold text-indigo-400">{xp} XP</div>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <div className="text-slate-400 text-sm font-bold uppercase mb-2">Quests Done</div>
          <div className="text-3xl font-quest font-bold text-purple-400">
            {quests.filter(q => q.completed).length} / {quests.length}
          </div>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <div className="text-slate-400 text-sm font-bold uppercase mb-2">Daily Streak</div>
          <div className="text-3xl font-quest font-bold text-pink-400">14 Days</div>
        </div>
      </div>

      <h2 className="text-2xl font-quest font-bold mb-6 flex items-center gap-2">
        <span>⚔️</span> Current Quests
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
        {quests.map((quest) => (
          <div 
            key={quest.id}
            className={`group bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all hover:border-slate-700 ${quest.completed ? 'opacity-60 grayscale' : ''}`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  quest.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500' :
                  quest.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' :
                  'bg-red-500/10 text-red-500'
                }`}>
                  {quest.difficulty}
                </span>
                <span className="text-xs text-slate-500 font-bold uppercase">{quest.subject}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">
                {quest.title}
              </h3>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-xs text-slate-500 font-bold uppercase">Reward</div>
                <div className="text-lg font-quest font-bold text-yellow-500">{quest.xp} XP</div>
              </div>
              
              <button 
                onClick={() => onCompleteQuest(quest.id)}
                disabled={quest.completed}
                className={`px-6 py-2 rounded-xl font-bold transition-all ${
                  quest.completed 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                }`}
              >
                {quest.completed ? 'Completed' : 'Embark'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
