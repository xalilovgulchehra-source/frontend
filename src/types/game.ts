export type AnswerShape = 'triangle' | 'circle' | 'square' | 'diamond';

export type AnswerColor = 'red' | 'blue' | 'yellow' | 'green';

export interface AnswerOption {
  text: string;
  shape: AnswerShape;
  color: AnswerColor;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  text: string;
  answers: AnswerOption[];
  timeLimit: number;
}

export interface PlayerAnswer {
  questionId: string;
  answerIndex: number;
  correct: boolean;
  points: number;
  answerTime: number;
}

export interface Player {
  id: string;
  nickname: string;
  avatarColor: string;
  score: number;
  streak: number;
  answers: PlayerAnswer[];
  rank: number;
}

export type GameStatus = 'waiting' | 'starting' | 'question' | 'results' | 'finished';

export interface GameState {
  gameId: string;
  gameCode: string;
  hostId: string;
  status: GameStatus;
  questions: Question[];
  currentQuestionIndex: number;
  timeLimit: number;
  timeRemaining: number;
  players: Player[];
  totalAnswered: number;
  showResults: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  playerId: string;
  nickname: string;
  avatarColor: string;
  score: number;
  streak: number;
}

export interface CreateQuizPayload {
  title: string;
  questions: Question[];
}

export interface JoinGamePayload {
  gameCode: string;
  nickname: string;
}

export interface SubmitAnswerPayload {
  gameId: string;
  questionId: string;
  answerIndex: number;
  answerTime: number;
}

export const ANSWER_CONFIG: Record<AnswerShape, { color: AnswerColor; label: string; tailwindBg: string }> = {
  triangle: { color: 'red', label: 'Triangle', tailwindBg: 'bg-quiz-red' },
  circle: { color: 'blue', label: 'Circle', tailwindBg: 'bg-quiz-blue' },
  square: { color: 'yellow', label: 'Square', tailwindBg: 'bg-quiz-yellow' },
  diamond: { color: 'green', label: 'Diamond', tailwindBg: 'bg-quiz-green' },
};

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'React\'ning asosiy xususiyati nima?',
    answers: [
      { text: 'Virtual DOM', shape: 'triangle', color: 'red', isCorrect: true },
      { text: 'Backend', shape: 'circle', color: 'blue', isCorrect: false },
      { text: 'Database', shape: 'square', color: 'yellow', isCorrect: false },
      { text: 'CSS Framework', shape: 'diamond', color: 'green', isCorrect: false },
    ],
    timeLimit: 20,
  },
  {
    id: 'q2',
    text: 'TypeScript qaysi kompaniya tomonidan yaratilgan?',
    answers: [
      { text: 'Google', shape: 'triangle', color: 'red', isCorrect: false },
      { text: 'Microsoft', shape: 'circle', color: 'blue', isCorrect: true },
      { text: 'Meta', shape: 'square', color: 'yellow', isCorrect: false },
      { text: 'Apple', shape: 'diamond', color: 'green', isCorrect: false },
    ],
    timeLimit: 15,
  },
  {
    id: 'q3',
    text: 'CSS Flexbox da asosiy o\'q qaysi?',
    answers: [
      { text: 'Main Axis', shape: 'triangle', color: 'red', isCorrect: false },
      { text: 'X-Axis', shape: 'circle', color: 'blue', isCorrect: false },
      { text: 'Cross Axis', shape: 'square', color: 'yellow', isCorrect: false },
      { text: 'Barcha javoblar to\'g\'ri', shape: 'diamond', color: 'green', isCorrect: true },
    ],
    timeLimit: 20,
  },
  {
    id: 'q4',
    text: 'Next.js qanday framework?',
    answers: [
      { text: 'Backend', shape: 'triangle', color: 'red', isCorrect: false },
      { text: 'Mobile', shape: 'circle', color: 'blue', isCorrect: false },
      { text: 'Full-stack React', shape: 'square', color: 'yellow', isCorrect: true },
      { text: 'Database', shape: 'diamond', color: 'green', isCorrect: false },
    ],
    timeLimit: 15,
  },
  {
    id: 'q5',
    text: 'REST API da PATCH qanday operatsiya?',
    answers: [
      { text: 'Yaratish', shape: 'triangle', color: 'red', isCorrect: false },
      { text: 'O\'chirish', shape: 'circle', color: 'blue', isCorrect: false },
      { text: 'Qisman yangilash', shape: 'square', color: 'yellow', isCorrect: true },
      { text: 'To\'liq yangilash', shape: 'diamond', color: 'green', isCorrect: false },
    ],
    timeLimit: 15,
  },
];

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', nickname: 'Aziz', avatarColor: '#E91E8C', score: 3200, streak: 2, answers: [], rank: 1 },
  { id: 'p2', nickname: 'Nodir', avatarColor: '#6C3CE1', score: 2800, streak: 1, answers: [], rank: 2 },
  { id: 'p3', nickname: 'Sardor', avatarColor: '#2D9CDB', score: 2400, streak: 0, answers: [], rank: 3 },
  { id: 'p4', nickname: 'Jasur', avatarColor: '#27AE60', score: 2000, streak: 1, answers: [], rank: 4 },
  { id: 'p5', nickname: 'Dilshod', avatarColor: '#F2994A', score: 1600, streak: 0, answers: [], rank: 5 },
];
