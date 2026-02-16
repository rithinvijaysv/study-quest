
import React, { useState, useEffect } from 'react';
import { AppView, Quest } from './types';
import Dashboard from './components/Dashboard';
import TutorRoom from './components/TutorRoom';
import VisionLab from './components/VisionLab';
import OralSage from './components/OralSage';
import QuizDungeon from './components/QuizDungeon';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const INITIAL_QUESTS: Quest[] = [
  { id: '1', title: 'Master the Periodic Table', subject: 'Chemistry', difficulty: 'Medium', xp: 500, completed: false },
  { id: '2', title: 'The French Revolution Chronology', subject: 'History', difficulty: 'Hard', xp: 800, completed: true },
  { id: '3', title: 'Basic Algebra Spells', subject: 'Math', difficulty: 'Easy', xp: 200, completed: false },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [xp, setXp] = useState(1250);
  const [level, setLevel] = useState(5);

  const completeQuest = (id: string) => {
    setQuests(prev => prev.map(q => {
      if (q.id === id && !q.completed) {
        setXp(x => x + q.xp);
        return { ...q, completed: true };
      }
      return q;
    }));
  };

  useEffect(() => {
    const calculatedLevel = Math.floor(xp / 1000) + 1;
    if (calculatedLevel !== level) {
      setLevel(calculatedLevel);
    }
  }, [xp, level]);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard quests={quests} xp={xp} level={level} onCompleteQuest={completeQuest} />;
      case AppView.TUTOR:
        return <TutorRoom />;
      case AppView.VISION:
        return <VisionLab />;
      case AppView.SAGE:
        return <OralSage />;
      case AppView.QUIZ:
        return <QuizDungeon />;
      default:
        return <Dashboard quests={quests} xp={xp} level={level} onCompleteQuest={completeQuest} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar activeView={currentView} setView={setCurrentView} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header xp={xp} level={level} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
