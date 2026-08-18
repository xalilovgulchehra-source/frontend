import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'QuizRush - Real-time Viktorina Platformasi',
  description: 'Kahoot-uslubidagi real-time viktorina platformasi. Do\'stlaringiz bilan bilimlaringizni sinang!',
  keywords: ['quiz', 'viktorina', 'real-time', 'kahoot', 'online quiz'],
  openGraph: {
    title: 'QuizRush',
    description: 'Real-time viktorina platformasi',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  );
}
