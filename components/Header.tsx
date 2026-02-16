
import React from 'react';

interface HeaderProps {
  xp: number;
  level: number;
}

const Header: React.FC<HeaderProps> = ({ xp, level }) => {
  const nextLevelXp = level * 1000;
  const progress = ((xp % 1000) / 1000) * 100;

  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md px-4 md:px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex-1 max-w-md hidden md:block">
        <div className="flex justify-between text-xs font-bold text-slate-400 mb-1 px-1 uppercase tracking-wider">
          <span>Level {level} Scholar</span>
          <span>{xp % 1000} / 1000 XP</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 ml-auto">
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold text-slate-100">Adventurer #402</span>
          <span className="text-xs text-indigo-400 font-medium">Rank: Grand Master</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-slate-700 shadow-inner overflow-hidden">
          <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};

export default Header;
