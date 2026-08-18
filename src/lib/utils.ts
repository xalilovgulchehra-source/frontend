import { AnswerShape, AnswerColor } from '@/types/game';

export function generateGameCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function generatePlayerId(): string {
  return `player-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function generateQuestionId(): string {
  return `q-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function getShapePath(shape: AnswerShape): string {
  switch (shape) {
    case 'triangle':
      return 'M50 5 L95 90 L5 90 Z';
    case 'circle':
      return 'M50 5 A45 45 0 1 1 49.99 5 Z';
    case 'square':
      return 'M10 10 L90 10 L90 90 L10 90 Z';
    case 'diamond':
      return 'M50 5 L95 50 L50 95 L5 50 Z';
    default:
      return '';
  }
}

export function getColorClass(color: AnswerColor): string {
  const colorMap: Record<AnswerColor, string> = {
    red: 'bg-quiz-red',
    blue: 'bg-quiz-blue',
    yellow: 'bg-quiz-yellow',
    green: 'bg-quiz-green',
  };
  return colorMap[color];
}

export function getColorHex(color: AnswerColor): string {
  const hexMap: Record<AnswerColor, string> = {
    red: '#EB5757',
    blue: '#2D9CDB',
    yellow: '#F2C94C',
    green: '#27AE60',
  };
  return hexMap[color];
}

export function calculateScore(timeRemaining: number, timeLimit: number, isCorrect: boolean, streak: number): number {
  if (!isCorrect) return 0;
  const basePoints = 1000;
  const timeBonus = Math.round((timeRemaining / timeLimit) * 500);
  const streakBonus = Math.min(streak, 5) * 100;
  return basePoints + timeBonus + streakBonus;
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getAvatarColors(): string[] {
  return [
    '#E91E8C',
    '#6C3CE1',
    '#2D9CDB',
    '#27AE60',
    '#F2994A',
    '#EB5757',
    '#9B51E0',
    '#F2C94C',
  ];
}

export function getRandomAvatarColor(): string {
  const colors = getAvatarColors();
  return colors[Math.floor(Math.random() * colors.length)];
}

export function getRankSuffix(rank: number): string {
  if (rank === 1) return 'st';
  if (rank === 2) return 'nd';
  if (rank === 3) return 'rd';
  return 'th';
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
