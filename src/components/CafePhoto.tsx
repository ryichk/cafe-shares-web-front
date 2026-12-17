import React from 'react';

/**
 * 店舗写真の表示。外部画像はVercel画像最適化を通さず直接配信する（変換課金ゼロ）。
 * imageUrl が空、またはモック用の `gradient:<name>` の場合は
 * ブランド色のグラデーションプレースホルダーを表示する（本番の実写真には影響しない）。
 */
const GRADIENTS: Record<string, string> = {
  sage: 'linear-gradient(135deg, #81b29a 0%, #2f5d46 100%)',
  cream: 'linear-gradient(135deg, #f2cc8f 0%, #e07a5f 100%)',
  terracotta: 'linear-gradient(135deg, #e07a5f 0%, #b44a2e 100%)',
  forest: 'linear-gradient(135deg, #3d6b52 0%, #14201a 100%)',
  sand: 'linear-gradient(135deg, #f4f1de 0%, #81b29a 100%)',
  dusk: 'linear-gradient(135deg, #5b6b60 0%, #24312a 100%)',
};

const gradientFor = (imageUrl: string): string | null => {
  if (!imageUrl) return GRADIENTS.sage;
  if (imageUrl.startsWith('gradient:')) {
    return GRADIENTS[imageUrl.slice('gradient:'.length)] ?? GRADIENTS.sage;
  }
  return null;
};

export const CafePhoto: React.FC<{
  imageUrl: string;
  name: string;
  className?: string;
  children?: React.ReactNode;
}> = ({ imageUrl, name, className = '', children }) => {
  const gradient = gradientFor(imageUrl);
  return (
    <div className={`relative overflow-hidden bg-surface-muted ${className}`} role='img' aria-label={name}>
      {gradient ? (
        <div className='absolute inset-0' style={{ backgroundImage: gradient }} aria-hidden='true'>
          <svg
            className='absolute inset-0 m-auto h-16 w-16 text-white/35'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={1.4}
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M4 10h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-5Z' />
            <path d='M17 11h1.5a2.5 2.5 0 0 1 0 5H17' />
            <path d='M8 3.5c0 1.2-1 1.6-1 2.8M12 3.5c0 1.2-1 1.6-1 2.8' />
          </svg>
        </div>
      ) : (
        <div
          className='absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105'
          style={{ backgroundImage: `url(${imageUrl})` }}
          aria-hidden='true'
        />
      )}
      {children}
    </div>
  );
};
