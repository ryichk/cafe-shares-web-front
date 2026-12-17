import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import { Logo } from '../../components/Logo';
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
        <Link href='/' aria-label='Cafe Shares トップ'>
          <Logo />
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
    </header>
  );
};
