'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Player } from '@/types/game';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PlayerAvatar from '@/components/shared/PlayerAvatar';

function Confetti() {
  const [particles] = useState(() =>
    Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: ['#E91E8C', '#6C3CE1', '#2D9CDB', '#27AE60', '#F2C94C', '#EB5757'][
        Math.floor(Math.random() * 6)
      ],
      size: 4 + Math.random() * 8,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, rotate: 0, opacity: 1 }}
          animate={{
            y: '110vh',
            rotate: 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
          }}
          className="absolute"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}

function Podium({ player, rank }: { player: Player; rank: number }) {
  const heights = ['h-36', 'h-28', 'h-20'];
  const medals = ['🥇', '🥈', '🥉'];
  const sizes = ['text-4xl', 'text-3xl', 'text-2xl'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.2, type: 'spring' }}
      className="flex flex-col items-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: rank * 0.2 + 0.3, type: 'spring' }}
        className="mb-2"
      >
        <PlayerAvatar color={player.avatarColor} name={player.nickname} size="lg" />
      </motion.div>

      <p className={`font-bold text-white ${sizes[rank]} mb-1`}>{medals[rank]}</p>
      <p className="text-white font-semibold text-sm mb-1">{player.nickname}</p>
      <p className="text-white/60 text-xs mb-2">{player.score.toLocaleString()} ball</p>

      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 'auto' }}
        transition={{ delay: rank * 0.2 + 0.1 }}
        className={`${heights[rank]} w-24 rounded-t-2xl ${
          rank === 0
            ? 'bg-gradient-to-t from-yellow-600 to-yellow-400'
            : rank === 1
            ? 'bg-gradient-to-t from-gray-600 to-gray-400'
            : 'bg-gradient-to-t from-orange-700 to-orange-500'
        }`}
      />
    </motion.div>
  );
}

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.gameId as string;
  const { gameState, loadDemoGame } = useGameStore();

  useEffect(() => {
    if (!gameState) {
      loadDemoGame();
    }
  }, [gameState, loadDemoGame]);

  if (!gameState) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const sortedPlayers = [...gameState.players].sort((a, b) => b.score - a.score);
  const top3 = sortedPlayers.slice(0, 3);
  const rest = sortedPlayers.slice(3);

  const totalQuestions = gameState.questions.length;
  const totalAnswers = gameState.players.reduce((sum, p) => sum + p.answers.length, 0);

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Confetti />

      <Container className="py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="text-6xl mb-4"
          >
            🏆
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Yakuniy natijalar
          </h1>
          <p className="text-white/50">
            {totalQuestions} ta savol | {gameState.players.length} ta o'yinchi
          </p>
        </motion.div>

        {/* Podium */}
        {top3.length >= 3 && (
          <div className="flex items-end justify-center gap-2 mb-12">
            <Podium player={top3[1]} rank={1} />
            <Podium player={top3[0]} rank={0} />
            <Podium player={top3[2]} rank={2} />
          </div>
        )}

        {/* Full Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-card rounded-3xl p-6 border border-quiz-surface mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-4 text-center">To'liq reyting</h2>

          <div className="space-y-3">
            {sortedPlayers.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  index < 3 ? 'bg-white/5' : 'bg-white/[0.02]'
                }`}
              >
                <span className="w-8 text-center font-bold text-lg">
                  {index < 3 ? ['🥇', '🥈', '🥉'][index] : (
                    <span className="text-white/40">#{index + 1}</span>
                  )}
                </span>

                <PlayerAvatar color={player.avatarColor} name={player.nickname} size="sm" />

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate">{player.nickname}</p>
                  <p className="text-xs text-white/40">
                    {player.answers.filter((a) => a.correct).length}/{totalQuestions} to'g'ri
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-white">{player.score.toLocaleString()}</p>
                  {player.streak > 0 && (
                    <p className="text-xs text-quiz-orange">🔥 {player.streak}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <div className="bg-quiz-card rounded-2xl p-4 border border-quiz-surface text-center">
            <p className="text-3xl font-bold text-white">{gameState.players.length}</p>
            <p className="text-sm text-white/50">O'yinchi</p>
          </div>
          <div className="bg-quiz-card rounded-2xl p-4 border border-quiz-surface text-center">
            <p className="text-3xl font-bold text-white">{totalQuestions}</p>
            <p className="text-sm text-white/50">Savol</p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="space-y-3"
        >
          <Button onClick={() => router.push('/create')} fullWidth size="lg">
            🎮 Yangi o'yin yaratish
          </Button>
          <Button onClick={() => router.push('/')} variant="secondary" fullWidth>
            🏠 Bosh sahifaga
          </Button>
        </motion.div>
      </Container>
    </div>
  );
}
