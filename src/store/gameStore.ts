import { create } from 'zustand';
import {
  GameState,
  GameStatus,
  Question,
  Player,
  PlayerAnswer,
  LeaderboardEntry,
  MOCK_QUESTIONS,
  MOCK_PLAYERS,
} from '@/types/game';

interface GameStore {
  gameState: GameState | null;
  currentPlayer: Player | null;
  isHost: boolean;
  isConnected: boolean;
  feedback: {
    show: boolean;
    correct: boolean;
    points: number;
    correctAnswer: string;
  };

  initGame: (gameId: string, gameCode: string, hostId: string, questions: Question[]) => void;
  setStatus: (status: GameStatus) => void;
  setCurrentQuestionIndex: (index: number) => void;
  setTimeRemaining: (time: number) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (playerId: string) => void;
  updatePlayerScore: (playerId: string, score: number) => void;
  setCurrentPlayer: (player: Player | null) => void;
  setIsHost: (isHost: boolean) => void;
  setIsConnected: (connected: boolean) => void;
  incrementAnswered: () => void;
  resetAnswered: () => void;
  showFeedback: (correct: boolean, points: number, correctAnswer: string) => void;
  hideFeedback: () => void;
  updateLeaderboard: (players: Player[]) => void;
  setGameCode: (code: string) => void;
  nextQuestion: () => void;
  finishGame: () => void;
  loadDemoGame: () => void;
}

const defaultGameState: GameState = {
  gameId: '',
  gameCode: '',
  hostId: '',
  status: 'waiting',
  questions: [],
  currentQuestionIndex: 0,
  timeLimit: 20,
  timeRemaining: 20,
  players: [],
  totalAnswered: 0,
  showResults: false,
};

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: null,
  currentPlayer: null,
  isHost: false,
  isConnected: false,
  feedback: {
    show: false,
    correct: false,
    points: 0,
    correctAnswer: '',
  },

  initGame: (gameId, gameCode, hostId, questions) => {
    set({
      gameState: {
        ...defaultGameState,
        gameId,
        gameCode,
        hostId,
        questions,
        timeLimit: questions[0]?.timeLimit ?? 20,
        timeRemaining: questions[0]?.timeLimit ?? 20,
      },
    });
  },

  setStatus: (status) =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, status } : null,
    })),

  setCurrentQuestionIndex: (index) =>
    set((state) => {
      if (!state.gameState) return {};
      const question = state.gameState.questions[index];
      return {
        gameState: {
          ...state.gameState,
          currentQuestionIndex: index,
          timeLimit: question?.timeLimit ?? 20,
          timeRemaining: question?.timeLimit ?? 20,
        },
      };
    }),

  setTimeRemaining: (time) =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, timeRemaining: time } : null,
    })),

  addPlayer: (player) =>
    set((state) => ({
      gameState: state.gameState
        ? { ...state.gameState, players: [...state.gameState.players, player] }
        : null,
    })),

  removePlayer: (playerId) =>
    set((state) => ({
      gameState: state.gameState
        ? {
            ...state.gameState,
            players: state.gameState.players.filter((p) => p.id !== playerId),
          }
        : null,
    })),

  updatePlayerScore: (playerId, score) =>
    set((state) => ({
      gameState: state.gameState
        ? {
            ...state.gameState,
            players: state.gameState.players.map((p) =>
              p.id === playerId ? { ...p, score } : p
            ),
          }
        : null,
    })),

  setCurrentPlayer: (player) => set({ currentPlayer: player }),
  setIsHost: (isHost) => set({ isHost }),
  setIsConnected: (connected) => set({ isConnected: connected }),

  incrementAnswered: () =>
    set((state) => ({
      gameState: state.gameState
        ? { ...state.gameState, totalAnswered: state.gameState.totalAnswered + 1 }
        : null,
    })),

  resetAnswered: () =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, totalAnswered: 0 } : null,
    })),

  showFeedback: (correct, points, correctAnswer) =>
    set({
      feedback: { show: true, correct, points, correctAnswer },
    }),

  hideFeedback: () =>
    set({
      feedback: { show: false, correct: false, points: 0, correctAnswer: '' },
    }),

  updateLeaderboard: (players) =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, players } : null,
    })),

  setGameCode: (code) =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, gameCode: code } : null,
    })),

  nextQuestion: () =>
    set((state) => {
      if (!state.gameState) return {};
      const nextIndex = state.gameState.currentQuestionIndex + 1;
      if (nextIndex >= state.gameState.questions.length) {
        return {
          gameState: { ...state.gameState, showResults: true, status: 'finished' },
        };
      }
      const question = state.gameState.questions[nextIndex];
      return {
        gameState: {
          ...state.gameState,
          currentQuestionIndex: nextIndex,
          totalAnswered: 0,
          timeRemaining: question.timeLimit,
          status: 'question',
        },
      };
    }),

  finishGame: () =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, status: 'finished', showResults: true } : null,
    })),

  loadDemoGame: () => {
    const demoPlayers = MOCK_PLAYERS.map((p) => ({ ...p, answers: [] }));
    set({
      gameState: {
        ...defaultGameState,
        gameId: 'demo-001',
        gameCode: '123456',
        hostId: 'host-1',
        questions: MOCK_QUESTIONS,
        currentQuestionIndex: 0,
        timeLimit: MOCK_QUESTIONS[0].timeLimit,
        timeRemaining: MOCK_QUESTIONS[0].timeLimit,
        players: demoPlayers,
        status: 'waiting',
      },
      isHost: true,
    });
  },
}));
