'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

const features = [
  {
    icon: '⚡',
    title: 'Real-time',
    description: 'Har soniya yangilanadigan ballar va reyting',
  },
  {
    icon: '🎮',
    title: 'Oson boshqarish',
    description: 'Bir necha bosish bilan viktorina yarating',
  },
  {
    icon: '🏆',
    title: 'Musobaqa',
    description: 'Do\'stlaringiz bilan bilimlaringizni sinang',
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Container className="py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, delay: 0.2 }}
            className="text-7xl mb-6"
          >
            🎯
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Quiz
            </span>
            <span className="text-white">Rush</span>
          </h1>

          <p className="text-xl text-white/60 max-w-md mx-auto mb-8">
            Real-time viktorina platformasi. Do'stlaringiz bilan bilimlaringizni sinang!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Button
              onClick={() => router.push('/create')}
              size="lg"
              className="flex-1"
            >
              🎮 Viktorina yaratish
            </Button>
            <Button
              onClick={() => router.push('/join')}
              variant="secondary"
              size="lg"
              className="flex-1"
            >
              🚀 O'yinga qo'shilish
            </Button>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-gradient-card rounded-3xl p-6 border border-quiz-surface text-center"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-white/50">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-8">Qanday ishlaydi?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { step: '1', text: 'Viktorina yarating yoki kod orqali qo\'shiling' },
              { step: '2', text: 'Savollarga javob bering' },
              { step: '3', text: 'Reytingda o\'rin egallang' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.15 }}
                className="flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-xl font-bold text-white mb-3">
                  {item.step}
                </div>
                <p className="text-white/60 text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
