'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Question, AnswerOption, AnswerShape, AnswerColor } from '@/types/game';
import { generateQuestionId } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

interface QuestionFormProps {
  onAddQuestion: (question: Question) => void;
  editingQuestion?: Question | null;
  onUpdateQuestion?: (question: Question) => void;
  onCancelEdit?: () => void;
}

const SHAPES: AnswerShape[] = ['triangle', 'circle', 'square', 'diamond'];
const COLORS: AnswerColor[] = ['red', 'blue', 'yellow', 'green'];

export default function QuestionForm({
  onAddQuestion,
  editingQuestion,
  onUpdateQuestion,
  onCancelEdit,
}: QuestionFormProps) {
  const [text, setText] = useState(editingQuestion?.text || '');
  const [answers, setAnswers] = useState<AnswerOption[]>(
    editingQuestion?.answers || [
      { text: '', shape: 'triangle', color: 'red', isCorrect: false },
      { text: '', shape: 'circle', color: 'blue', isCorrect: false },
      { text: '', shape: 'square', color: 'yellow', isCorrect: false },
      { text: '', shape: 'diamond', color: 'green', isCorrect: false },
    ]
  );
  const [timeLimit, setTimeLimit] = useState(editingQuestion?.timeLimit || 20);

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = { ...newAnswers[index], text: value };
    setAnswers(newAnswers);
  };

  const handleCorrectChange = (index: number) => {
    const newAnswers = answers.map((a, i) => ({
      ...a,
      isCorrect: i === index,
    }));
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (!text.trim() || answers.some((a) => !a.text.trim())) return;
    if (!answers.some((a) => a.isCorrect)) return;

    const question: Question = {
      id: editingQuestion?.id || generateQuestionId(),
      text: text.trim(),
      answers,
      timeLimit,
    };

    if (editingQuestion && onUpdateQuestion) {
      onUpdateQuestion(question);
    } else {
      onAddQuestion(question);
    }

    resetForm();
  };

  const resetForm = () => {
    setText('');
    setAnswers([
      { text: '', shape: 'triangle', color: 'red', isCorrect: false },
      { text: '', shape: 'circle', color: 'blue', isCorrect: false },
      { text: '', shape: 'square', color: 'yellow', isCorrect: false },
      { text: '', shape: 'diamond', color: 'green', isCorrect: false },
    ]);
    setTimeLimit(20);
  };

  const isValid = text.trim() && answers.every((a) => a.text.trim()) && answers.some((a) => a.isCorrect);

  const getShapeEmoji = (shape: AnswerShape) => {
    switch (shape) {
      case 'triangle': return '▲';
      case 'circle': return '●';
      case 'square': return '■';
      case 'diamond': return '◆';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-card rounded-3xl p-6 border border-quiz-surface"
    >
      <h3 className="text-lg font-bold text-white mb-4">
        {editingQuestion ? 'Savolni tahrirlash' : 'Yangi savol qo\'shish'}
      </h3>

      <div className="space-y-4">
        <Input
          label="Savol matni"
          placeholder="Savolingizni kiriting..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-white/70">Javoblar</label>
          {answers.map((answer, index) => (
            <div key={index} className="flex items-center gap-3">
              <button
                onClick={() => handleCorrectChange(index)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold transition-all ${
                  answer.isCorrect
                    ? 'bg-quiz-green text-white shadow-lg shadow-quiz-green/30'
                    : 'bg-quiz-card text-white/50 hover:bg-quiz-surface'
                }`}
              >
                {getShapeEmoji(answer.shape)}
              </button>

              <input
                type="text"
                placeholder={`Javob ${index + 1}`}
                value={answer.text}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                className="flex-1 px-4 py-3 bg-quiz-dark border border-quiz-surface rounded-xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-quiz-purple"
              />

              {answer.isCorrect && (
                <span className="text-xs font-medium text-quiz-green bg-quiz-green/20 px-2 py-1 rounded-lg">
                  To'g'ri
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-white/70 mb-2">Vaqt limiti</label>
            <select
              value={timeLimit}
              onChange={(e) => setTimeLimit(Number(e.target.value))}
              className="w-full px-4 py-3 bg-quiz-card border border-quiz-surface rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-quiz-purple"
            >
              <option value={10}>10 soniya</option>
              <option value={15}>15 soniya</option>
              <option value={20}>20 soniya</option>
              <option value={30}>30 soniya</option>
              <option value={60}>60 soniya</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleSubmit}
            disabled={!isValid}
            fullWidth
          >
            {editingQuestion ? 'Yangilash' : 'Qo\'shish'}
          </Button>
          {(editingQuestion || onCancelEdit) && (
            <Button
              onClick={() => {
                resetForm();
                onCancelEdit?.();
              }}
              variant="secondary"
              fullWidth
            >
              Bekor qilish
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
