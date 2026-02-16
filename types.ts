
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TUTOR = 'TUTOR',
  VISION = 'VISION',
  SAGE = 'SAGE',
  QUIZ = 'QUIZ'
}

export interface Quest {
  id: string;
  title: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xp: number;
  completed: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}
