'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { calculateScore } from '@/lib/utils';
import Timer from '@/components/shared/Timer';
import AnswerButton from '@/components/play/AnswerButton';
import PlayerFeedback from '@/components/play/PlayerFeedback';
import Container from '@/components/ui/Container';

export default function PlayPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.gameId as string;

  const {
    gameState,
    currentPlayer,
    feedback,
    setTimeRemaining,
    showFeedback,
    hideFeedback,
    loadDemoGame,
  } = useGameStore();

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [timeRemaining, setTime] = useState(20);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);

  useEffect(() => {
    if (!gameState) {
      loadDemoGame();
    }
  }, [gameState, loadDemoGame]);

  const currentQuestion = gameState?.questions[gameState.currentQuestionIndex];

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      if (hasAnswered || !currentQuestion || !currentPlayer) return;

      setSelectedAnswer(answerIndex);
      setHasAnswered(true);
      setShowCorrectAnswers(true);

      const isCorrect = currentQuestion.answers[answerIndex].isCorrect;
      const points = calculateScore(timeRemaining, currentQuestion.timeLimit, isCorrect, currentPlayer.streak);
      const correctAnswer = currentQuestion.answers.find((a) => a.isCorrect)?.text || '';

      setTimeout(() => {
        showFeedback(isCorrect, points, correctAnswer);
      }, 500);
    },
    [hasAnswered, currentQuestion, currentPlayer, timeRemaining, showFeedback]
  );

  const handleDismissFeedback = useCallback(() => {
    hideFeedback();
    setSelectedAnswer(null);
    setHasAnswered(false);
    setShowCorrectAnswers(false);
  }, [hideFeedback]);

  useEffect(() => {
    if (gameState?.status !== 'question') return;
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!hasAnswered) {
            setShowCorrectAnswers(true);
            const correctAnswer = currentQuestion?.answers.find((a) => a.isCorrect)?.text || '';
            setTimeout(() => {
              showFeedback(false, 0, correctAnswer);
            }, 500);
          }
          return 0;
        }
        setTimeRemaining(prev - 1);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState?.status, gameState?.currentQuestionIndex, hasAnswered, currentQuestion, setTimeRemaining, showFeedback]);

  useEffect(() => {
    if (gameState?.status === 'question') {
      setSelectedAnswer(null);
      setHasAnswered(false);
      setShowCorrectAnswers(false);
      setTime(currentQuestion?.timeLimit || 20);
    }
  }, [gameState?.status, gameState?.currentQuestionIndex, currentQuestion]);

  if (!gameState || !currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (gameState.status === 'waiting') {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-4"
          >
            <div className="text-5xl mb-4">⏳</div>
            <h1 className="text-2xl font-bold text-white">Kutilmoqda...</h1>
            <p className="text-white/50">O'yin boshlanishini kuting</p>
            {currentPlayer && (
              <div className="flex items-center justify-center gap-2 mt-4">
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: currentPlayer.avatarColor }}
                />
                <span className="text-white">{currentPlayer.nickname}</span>
              </div>
            )}
          </motion.div>
        </Container>
      </div>
    );
  }

  if (gameState.status === 'finished') {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h1 className="text-3xl font-bold text-white">O'yin tugadi!</h1>
            <p className="text-white/50">Natijalar yuklanmoqda...</p>
            <button
              onClick={() => router.push(`/results/${gameId}`)}
              className="mt-4 px-6 py-3 bg-gradient-primary text-white rounded-xl font-bold"
            >
              Natijalarni ko'rish
            </button>
          </motion.div>
        </Container>
      </div>
    );
  }

  const shapeConfig = [
    { shape: 'triangle' as const, color: 'red' as const, label: 'A' },
    { shape: 'circle' as const, color: 'blue' as const, label: 'B' },
    { shape: 'square' as const, color: 'yellow' as const, label: 'C' },
    { shape: 'diamond' as const, color: 'green' as const, label: 'D' },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Container className="py-4">
        {/* Player Info Bar */}
        {currentPlayer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-4"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full"
                style={{ backgroundColor: currentPlayer.avatarColor }}
              />
              <span className="text-white font-medium text-sm">{currentPlayer.nickname}</span>
            </div>
            <div className="text-right">
              <p className="text-white font-bold">{currentPlayer.score.toLocaleString()}</p>
              <p className="text-white/40 text-xs">ball</p>
            </div>
          </motion.div>
        )}

        {/* Timer */}
        <div className="flex justify-center mb-6">
          <Timer timeRemaining={timeRemaining} timeLimit={currentQuestion.timeLimit} size="sm" />
        </div>

        {/* Question Number */}
        <motion.div
          key={gameState.currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center mb-4"
        >
          <span className="text-white/40 text-sm">
            Savol {gameState.currentQuestionIndex + 1}/{gameState.questions.length}
          </span>
        </motion.div>

        {/* Answer Buttons - 2x2 Grid */}
        <motion.div
          key={`answers-${gameState.currentQuestionIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-3 max-w-lg mx-auto"
        >
          {shapeConfig.map((config, index) => (
            <AnswerButton
              key={index}
              shape={config.shape}
              color={config.color}
              label={currentQuestion.answers[index]?.text || ''}
              onClick={() => handleAnswer(index)}
              disabled={hasAnswered}
              selected={selectedAnswer === index}
              showCorrect={showCorrectAnswers}
              isCorrect={currentQuestion.answers[index]?.isCorrect}
            />
          ))}
        </motion.div>
      </Container>

      <PlayerFeedback
        show={feedback.show}
        correct={feedback.correct}
        points={feedback.points}
        correctAnswer={feedback.correctAnswer}
        onDismiss={handleDismissFeedback}
      />
    </div>
  );
}
