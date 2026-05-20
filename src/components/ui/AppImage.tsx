'use client';

import Image from 'next/image';
import { useState } from 'react';

interface AppImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  fill?: boolean;
  sizes?: string;
  onClick?: () => void;
  fallbackSrc?: string;
}

export default function AppImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  quality = 75,
  fill = false,
  sizes,
  onClick,
  fallbackSrc = '/assets/images/no_image.png',
}: AppImageProps) {
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if src is external URL or local
  const isExternal =
    src?.startsWith('http://') || src?.startsWith('https://');

  const displaySrc = error ? fallbackSrc : src;
  const loadingClasses = isLoading ? 'animate-pulse bg-gray-200' : '';

  if (isExternal) {
    return (
      <img
        src={displaySrc}
        alt={alt}
        width={width}
        height={height}
        className={`${className} ${loadingClasses}`}
        onClick={onClick}
        onError={() => setError(true)}
        onLoad={() => setIsLoading(false)}
      />
    );
  }

  return (
    <Image
      src={displaySrc}
      alt={alt}
      width={width}
      height={height}
      className={`${className} ${loadingClasses}`}
      priority={priority}
      quality={quality}
      fill={fill}
      sizes={sizes}
      onClick={onClick}
      onError={() => setError(true)}
      onLoad={() => setIsLoading(false)}
    />
  );
}
