import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import cafeSharesImg from '../../assets/images/cafe-shares.png';
import cafeSharesImgForDarkMode from '../../assets/images/cafe-shares-for-dark.png';
import { MoonIcon, SunIcon } from '../../icons';

export const Header: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === 'dark';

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
      <p className='border-t border-line px-4 py-1 text-center text-[11px] text-ink/60'>
        #アフィリエイト広告
      </p>
    </header>
  );
};
