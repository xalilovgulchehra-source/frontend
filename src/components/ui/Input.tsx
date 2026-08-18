'use client';

import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-white/70 mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-3 bg-quiz-card border border-quiz-surface rounded-xl text-white text-center text-lg font-semibold',
            'placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-quiz-purple focus:border-transparent',
            'transition-all duration-200',
            error && 'border-quiz-red focus:ring-quiz-red',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-quiz-red">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
