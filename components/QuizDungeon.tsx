
import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';

const QuizDungeon: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const startQuiz = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const q = await generateQuiz(topic);
      setQuestions(q);
      setCurrentIdx(0);
      setScore(0);
      setQuizComplete(false);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === questions[currentIdx].correctIndex) {
      setScore(s => s + 1);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(c => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-amber-500 font-quest text-xl animate-pulse">Constructing the Dungeon...</p>
      </div>
    );
  }

  if (quizComplete) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in zoom-in duration-500">
        <div className="text-8xl">🏆</div>
        <h2 className="text-4xl font-quest font-bold">Dungeon Cleared!</h2>
        <div className="text-6xl font-quest text-amber-500">
          {score} / {questions.length}
        </div>
        <p className="text-slate-400 max-w-sm">
          You have successfully navigated the trials of {topic}. Your mastery grows!
        </p>
        <button
          onClick={() => { setQuestions([]); setTopic(''); }}
          className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl transition-all"
        >
          Return to Hub
        </button>
      </div>
    );
  }

  if (questions.length > 0) {
    const q = questions[currentIdx];
    return (
      <div className="max-w-2xl mx-auto animate-in slide-in-from-right-10 duration-500">
        <div className="mb-8 flex justify-between items-center">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Trial {currentIdx + 1} of {questions.length}</span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div key={i} className={`h-1.5 w-6 rounded-full ${i <= currentIdx ? 'bg-amber-500' : 'bg-slate-800'}`}></div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border-2 border-amber-500/20 rounded-3xl p-8 shadow-2xl shadow-amber-500/5">
          <h3 className="text-2xl font-bold mb-8">{q.question}</h3>
          
          <div className="space-y-4">
            {q.options.map((opt, i) => {
              let style = 'bg-slate-950 border-slate-700 hover:border-amber-500/50';
              if (selectedAnswer !== null) {
                if (i === q.correctIndex) style = 'bg-green-500/20 border-green-500 text-green-100';
                else if (i === selectedAnswer) style = 'bg-red-500/20 border-red-500 text-red-100';
                else style = 'bg-slate-950 border-slate-800 opacity-50';
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedAnswer !== null}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group ${style}`}
                >
                  <span className="font-medium">{opt}</span>
                  {selectedAnswer === i && i === q.correctIndex && <span className="text-green-500">✓</span>}
                  {selectedAnswer === i && i !== q.correctIndex && <span className="text-red-500">✗</span>}
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mt-8 p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl animate-in fade-in slide-in-from-top-4">
              <p className="text-sm text-indigo-300 font-bold uppercase mb-2">The Oracle Explains:</p>
              <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
              <button
                onClick={nextQuestion}
                className="mt-6 w-full py-3 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-500 transition-all"
              >
                {currentIdx < questions.length - 1 ? 'Next Trial' : 'Claim Victory'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-xl">
        <h2 className="text-3xl font-quest font-bold mb-4">Quiz Dungeon</h2>
        <p className="text-slate-400">
          Face the ultimate test. Generate a custom dungeon based on any topic and prove your mastery to earn high XP rewards.
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter topic for the trials..."
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
        />
        <button
          onClick={startQuiz}
          disabled={!topic.trim()}
          className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl shadow-xl shadow-amber-600/20 transition-all transform active:scale-95 disabled:opacity-50"
        >
          Generate Trial
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl opacity-50 grayscale pointer-events-none">
        {['History', 'Science', 'Magic', 'Math'].map(tag => (
          <div key={tag} className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-center text-xs font-bold uppercase tracking-widest">
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizDungeon;
