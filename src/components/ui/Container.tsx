'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Container({
  children,
  className,
  fullWidth = false,
  padding = 'md',
}: ContainerProps) {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'mx-auto w-full',
        fullWidth ? 'max-w-full' : 'max-w-2xl',
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
