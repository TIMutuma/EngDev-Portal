'use client';

import * as HeroIcons from '@heroicons/react/24/outline';
import * as HeroIconsSolid from '@heroicons/react/24/solid';

interface IconProps {
  name: string;
  variant?: 'outline' | 'solid';
  size?: number;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export default function AppIcon({
  name,
  variant = 'outline',
  size = 24,
  className = '',
  onClick,
  disabled = false,
}: IconProps) {
  const icons =
    variant === 'solid'
      ? (HeroIconsSolid as Record<string, any>)
      : (HeroIcons as Record<string, any>);

  const Icon = icons[name] || HeroIcons.QuestionMarkCircleIcon;

  const finalClassName = [
    className,
    onClick && !disabled ? 'cursor-pointer hover:opacity-80' : '',
    disabled ? 'opacity-50 cursor-not-allowed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Icon
      width={size}
      height={size}
      className={finalClassName}
      onClick={onClick}
    />
  );
}
