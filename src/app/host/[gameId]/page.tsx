'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { MOCK_PLAYERS, MOCK_QUESTIONS, Player, PlayerAnswer } from '@/types/game';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Timer from '@/components/shared/Timer';
import QuestionDisplay from '@/components/host/QuestionDisplay';
import AnswerStats from '@/components/host/AnswerStats';
import HostLeaderboard from '@/components/host/HostLeaderboard';

export default function HostPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.gameId as string;

  const {
    gameState,
    setStatus,
    setCurrentQuestionIndex,
    setTimeRemaining,
    addPlayer,
    incrementAnswered,
    resetAnswered,
    nextQuestion,
    finishGame,
    loadDemoGame,
  } = useGameStore();

  const [timeRemaining, setTime] = useState(20);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    if (!gameState) {
      loadDemoGame();
    }
  }, [gameState, loadDemoGame]);

  const currentQuestion = gameState?.questions[gameState.currentQuestionIndex];

  const handleStartQuestion = useCallback(() => {
    if (!gameState) return;
    setStatus('question');
    resetAnswered();
    const q = gameState.questions[gameState.currentQuestionIndex];
    setTime(q.timeLimit);
    setShowLeaderboard(false);
  }, [gameState, setStatus, resetAnswered]);

  const handleTimeUp = useCallback(() => {
    if (!gameState) return;
    setStatus('results');
    setShowLeaderboard(true);
  }, [gameState, setStatus]);

  const handleNext = useCallback(() => {
    if (!gameState) return;
    if (gameState.currentQuestionIndex >= gameState.questions.length - 1) {
      finishGame();
    } else {
      nextQuestion();
      setShowLeaderboard(false);
    }
  }, [gameState, nextQuestion, finishGame]);

  const handleSimulateAnswer = useCallback(() => {
    incrementAnswered();
  }, [incrementAnswered]);

  useEffect(() => {
    if (gameState?.status !== 'question') return;
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        setTimeRemaining(prev - 1);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState?.status, handleTimeUp, setTimeRemaining]);

  if (!gameState) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Container className="py-6">
        {/* Game Code Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <p className="text-white/50 text-sm mb-1">O'yin kodi</p>
          <p className="text-5xl font-bold text-white tracking-[0.3em]">
            {gameState.gameCode}
          </p>
        </motion.div>

        {/* Waiting State */}
        {gameState.status === 'waiting' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-6"
          >
            <div className="bg-gradient-card rounded-3xl p-8 border border-quiz-surface">
              <h2 className="text-2xl font-bold text-white mb-4">
                O'yinchilarni kutilmoqda...
              </h2>
              <p className="text-white/50 mb-6">
                Quyidagi kodni o'yinchilarga bering
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {gameState.players.map((player) => (
                  <motion.div
                    key={player.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-2 bg-quiz-card rounded-xl px-3 py-2 border border-quiz-surface"
                  >
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: player.avatarColor }}
                    />
                    <span className="text-white text-sm">{player.nickname}</span>
                  </motion.div>
                ))}
              </div>

              <p className="text-white/30 text-sm mb-6">
                {gameState.players.length} o'yinchi qo'shildi
              </p>

              <Button onClick={handleStartQuestion} size="lg" fullWidth disabled={gameState.players.length === 0}>
                🚀 Birinchi savolni boshlash
              </Button>
            </div>
          </motion.div>
        )}

        {/* Question State */}
        {gameState.status === 'question' && currentQuestion && (
          <div className="space-y-6">
            <Timer timeRemaining={timeRemaining} timeLimit={currentQuestion.timeLimit} size="lg" />

            <QuestionDisplay
              question={currentQuestion}
              questionNumber={gameState.currentQuestionIndex + 1}
              totalQuestions={gameState.questions.length}
            />

            <AnswerStats totalAnswered={gameState.totalAnswered} totalPlayers={gameState.players.length} />

            <div className="flex gap-3">
              <Button onClick={handleSimulateAnswer} variant="secondary" fullWidth>
                + Javob (demo)
              </Button>
            </div>
          </div>
        )}

        {/* Results State */}
        {gameState.status === 'results' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-2">Vaqt tugadi!</h2>
              {currentQuestion && (
                <p className="text-white/50">
                  To'g'ri javob: {currentQuestion.answers.find((a) => a.isCorrect)?.text}
                </p>
              )}
            </div>

            <HostLeaderboard players={gameState.players} />

            <Button onClick={handleNext} size="lg" fullWidth>
              {gameState.currentQuestionIndex >= gameState.questions.length - 1
                ? "🏁 Natijalarni ko'rish"
                : '➡️ Keyingi savol'}
            </Button>
          </motion.div>
        )}

        {/* Finished State */}
        {gameState.status === 'finished' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-3xl font-bold text-white">O'yin tugadi!</h2>
            <HostLeaderboard players={gameState.players} />
            <Button onClick={() => router.push('/')} size="lg" fullWidth>
              🏠 Bosh sahifaga
            </Button>
          </motion.div>
        )}
      </Container>
    </div>
  );
}
