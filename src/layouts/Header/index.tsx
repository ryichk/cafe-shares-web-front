import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import cafeSharesImg from '../../assets/images/cafe-shares.png';
import cafeSharesImgForDarkMode from '../../assets/images/cafe-shares-for-dark.png';
import { useFavorites } from '../../components/FavoriteButton';
import { HeartIcon, MoonIcon, SunIcon } from '../../icons';

export const Header: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === 'dark';
  const favorites = useFavorites();

  return (
    <header className='sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-3'>
        <Link href='/' aria-label='Cafe Shares トップ' className='block w-44 shrink-0 sm:w-48'>
          <Image
            src={isDark ? cafeSharesImgForDarkMode : cafeSharesImg}
            alt='Cafe Shares'
            priority
          />
        </Link>
        <div className='flex items-center gap-1'>
          <Link
            href='/favorites'
            className='btn btn-ghost btn-sm gap-1.5 text-ink'
            aria-label='お気に入り一覧'
          >
            <span className='relative'>
              <HeartIcon classes='h-5 w-5' />
              {favorites.length > 0 ? (
                <span className='absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold leading-none text-white'>
                  {favorites.length}
                </span>
              ) : null}
            </span>
            <span className='hidden sm:inline'>お気に入り</span>
          </Link>
          <button
            type='button'
            className='btn btn-ghost btn-sm gap-2 text-ink'
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
          >
            {isDark ? <SunIcon classes='h-5 w-5' /> : <MoonIcon classes='h-5 w-5' />}
            <span className='hidden sm:inline'>{isDark ? 'ライト' : 'ダーク'}</span>
          </button>
        </div>
      </div>
      <p className='border-t border-line px-4 py-1 text-center text-[11px] text-ink/60'>
        #アフィリエイト広告
      </p>
    </header>
  );
};
