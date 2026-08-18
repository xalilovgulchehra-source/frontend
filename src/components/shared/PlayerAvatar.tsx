'use client';

import { cn } from '@/lib/utils';

interface PlayerAvatarProps {
  color: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showInitial?: boolean;
}

export default function PlayerAvatar({
  color,
  name,
  size = 'md',
  showInitial = true,
}: PlayerAvatarProps) {
  const sizeStyles = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg',
    lg: 'w-20 h-20 text-3xl',
  };

  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-bold text-white shrink-0 shadow-lg',
        sizeStyles[size]
      )}
      style={{ backgroundColor: color }}
    >
      {showInitial && initial}
    </div>
  );
}
