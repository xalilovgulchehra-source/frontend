'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Question, MOCK_QUESTIONS } from '@/types/game';
import { useGameStore } from '@/store/gameStore';
import { generateGameCode } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import QuestionForm from '@/components/create/QuestionForm';
import QuestionList from '@/components/create/QuestionList';

export default function CreatePage() {
  const router = useRouter();
  const { initGame, setIsHost, loadDemoGame } = useGameStore();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [quizTitle, setQuizTitle] = useState('');

  const handleAddQuestion = (question: Question) => {
    setQuestions((prev) => [...prev, question]);
  };

  const handleRemoveQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
  };

  const handleUpdateQuestion = (updated: Question) => {
    setQuestions((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
    setEditingQuestion(null);
  };

  const handleStartGame = () => {
    if (questions.length === 0) return;
    const gameCode = generateGameCode();
    const gameId = `game-${Date.now()}`;
    initGame(gameId, gameCode, 'host-1', questions);
    setIsHost(true);
    router.push(`/host/${gameId}`);
  };

  const handleLoadDemo = () => {
    loadDemoGame();
    const state = useGameStore.getState();
    if (state.gameState) {
      router.push(`/host/${state.gameState.gameId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Container className="py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Viktorina yaratish
          </h1>
          <p className="text-white/50">Savollaringizni tayyorlang</p>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-card rounded-3xl p-6 border border-quiz-surface"
          >
            <label className="block text-sm font-medium text-white/70 mb-2">
              Viktorina nomi
            </label>
            <input
              type="text"
              placeholder="Masalan: Frontend bilimlar testi"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              className="w-full px-4 py-3 bg-quiz-dark border border-quiz-surface rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-quiz-purple"
            />
          </motion.div>

          <QuestionForm
            onAddQuestion={handleAddQuestion}
            editingQuestion={editingQuestion}
            onUpdateQuestion={handleUpdateQuestion}
            onCancelEdit={() => setEditingQuestion(null)}
          />

          <QuestionList
            questions={questions}
            onRemove={handleRemoveQuestion}
            onEdit={handleEditQuestion}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3 pt-4"
          >
            <Button
              onClick={handleStartGame}
              disabled={questions.length === 0}
              fullWidth
              size="lg"
            >
              🎮 O'yni boshlash ({questions.length} savol)
            </Button>

            <Button
              onClick={handleLoadDemo}
              variant="secondary"
              fullWidth
              size="md"
            >
              📋 Demo bilan sinab ko'rish
            </Button>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
