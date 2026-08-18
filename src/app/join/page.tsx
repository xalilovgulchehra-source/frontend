'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { generatePlayerId, getRandomAvatarColor } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Container from '@/components/ui/Container';

export default function JoinPage() {
  const router = useRouter();
  const { initGame, setCurrentPlayer, setIsHost } = useGameStore();
  const [gameCode, setGameCode] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async () => {
    setError('');

    if (gameCode.length !== 6) {
      setError('6 xonali kodni kiriting');
      return;
    }

    if (!nickname.trim()) {
      setError('Lakabni kiriting');
      return;
    }

    setIsJoining(true);

    // Demo: mock join - real backend tayyor bo'lganda socket.io ishlatiladi
    setTimeout(() => {
      const playerId = generatePlayerId();
      const gameId = `game-${gameCode}`;

      initGame(gameId, gameCode, '', []);
      setCurrentPlayer({
        id: playerId,
        nickname: nickname.trim(),
        avatarColor: getRandomAvatarColor(),
        score: 0,
        streak: 0,
        answers: [],
        rank: 0,
      });
      setIsHost(false);

      router.push(`/play/${gameId}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
      <Container className="py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="text-6xl mb-4"
            >
              🎮
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2">
              O'yinga qo'shilish
            </h1>
            <p className="text-white/50">O'yin kodini kiriting</p>
          </div>

          <div className="bg-gradient-card rounded-3xl p-6 border border-quiz-surface space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2 text-center">
                O'yin kodi
              </label>
              <input
                type="text"
                placeholder="000000"
                value={gameCode}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setGameCode(val);
                }}
                maxLength={6}
                className="w-full px-4 py-4 bg-quiz-dark border border-quiz-surface rounded-xl text-white text-center text-3xl font-bold tracking-[0.5em] placeholder:text-white/20 placeholder:tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-quiz-purple focus:border-transparent"
              />
              <div className="flex justify-center gap-1 mt-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i < gameCode.length
                        ? 'bg-quiz-purple scale-110'
                        : 'bg-quiz-surface'
                    }`}
                  />
                ))}
              </div>
            </div>

            <Input
              label="Lakabingiz"
              placeholder="Lakabingizni kiriting..."
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={20}
            />

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-quiz-red text-sm text-center"
              >
                {error}
              </motion.p>
            )}

            <Button
              onClick={handleJoin}
              fullWidth
              size="lg"
              disabled={isJoining || gameCode.length !== 6 || !nickname.trim()}
            >
              {isJoining ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Qo'shilmoqda...
                </span>
              ) : (
                "Qo'shilish"
              )}
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-white/30 text-sm">
              O'yin kodi o'yinchi tomonidan beriladi
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}
