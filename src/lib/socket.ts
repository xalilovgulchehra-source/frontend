import { io, Socket } from 'socket.io-client';
import { useGameStore } from '@/store/gameStore';
import { Player, Question, LeaderboardEntry } from '@/types/game';

let socket: Socket | null = null;

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

type EventCallback = (...args: unknown[]) => void;

export function getSocket(): Socket | null {
  return socket;
}

export function connectSocket(): Socket {
  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    timeout: 10000,
  });

  socket.on('connect', () => {
    useGameStore.getState().setIsConnected(true);
  });

  socket.on('disconnect', () => {
    useGameStore.getState().setIsConnected(false);
  });

  socket.on('connect_error', () => {
    useGameStore.getState().setIsConnected(false);
  });

  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
    useGameStore.getState().setIsConnected(false);
  }
}

export function emitEvent(event: string, data?: unknown): void {
  if (socket?.connected) {
    socket.emit(event, data);
  }
}

export function onEvent(event: string, callback: EventCallback): void {
  if (socket) {
    socket.on(event, callback);
  }
}

export function offEvent(event: string, callback?: EventCallback): void {
  if (socket) {
    if (callback) {
      socket.off(event, callback);
    } else {
      socket.removeAllListeners(event);
    }
  }
}

export function joinGame(gameCode: string, nickname: string): void {
  emitEvent('game:join', { gameCode, nickname });
}

export function createGame(questions: Question[]): void {
  emitEvent('game:create', { questions });
}

export function startGame(gameId: string): void {
  emitEvent('game:start', { gameId });
}

export function submitAnswer(gameId: string, questionId: string, answerIndex: number, answerTime: number): void {
  emitEvent('answer:submit', { gameId, questionId, answerIndex, answerTime });
}

export function nextQuestion(gameId: string): void {
  emitEvent('game:next', { gameId });
}

export function endGame(gameId: string): void {
  emitEvent('game:end', { gameId });
}

// Demo/mock event handlers for when backend is not available
export function setupMockListeners(): void {
  const store = useGameStore.getState();

  // Simulate player joins
  const mockPlayers: Player[] = [
    { id: 'p1', nickname: 'Aziz', avatarColor: '#E91E8C', score: 0, streak: 0, answers: [], rank: 0 },
    { id: 'p2', nickname: 'Nodir', avatarColor: '#6C3CE1', score: 0, streak: 0, answers: [], rank: 0 },
    { id: 'p3', nickname: 'Sardor', avatarColor: '#2D9CDB', score: 0, streak: 0, answers: [], rank: 0 },
  ];

  mockPlayers.forEach((player) => {
    store.addPlayer(player);
  });
}

// Socket event name constants
export const SOCKET_EVENTS = {
  GAME_JOIN: 'game:join',
  GAME_CREATE: 'game:create',
  GAME_START: 'game:start',
  GAME_NEXT: 'game:next',
  GAME_END: 'game:end',
  QUESTION_NEW: 'question:new',
  ANSWER_SUBMIT: 'answer:submit',
  ANSWER_RESULT: 'answer:result',
  LEADERBOARD_UPDATE: 'leaderboard:update',
  PLAYER_JOIN: 'player:join',
  PLAYER_LEAVE: 'player:leave',
  GAME_STATE: 'game:state',
  TIMER_UPDATE: 'timer:update',
} as const;
