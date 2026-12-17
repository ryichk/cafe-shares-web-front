import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import cafeSharesImg from '../../assets/images/cafe-shares.png';
import cafeSharesImgForDarkMode from '../../assets/images/cafe-shares-for-dark.png';
import { HomeIcon, MoonIcon, SunIcon } from '../../icons';
import { SearchModal } from '../../components';

export const Header: React.FC = () => {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <header className='fixed bg-base-100 shadow-md pb-3 w-full z-40 dark:bg-dark dark:shadow-gray-800'>
      <div className='flex relative sm:mx-auto pt-8 pl-4 pb-5'>
        <div className='w-48'>
          <Link href='/'>
            <Image
              src={mounted && theme === 'dark' ? cafeSharesImgForDarkMode : cafeSharesImg}
              alt='Cafe Shares'
            />
          </Link>
        </div>
        <div className='absolute top-5 right-3 dropdown dropdown-end'>
          <button
            type='button'
            tabIndex={0}
            className='btn btn-square btn-ghost'
            aria-label='メニュー'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              className='inline-block w-6 h-6 stroke-current'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M4 6h16M4 12h16M4 18h16'
              ></path>
            </svg>
          </button>
          <ul
            tabIndex={0}
            className='menu p-4 w-max bg-base-content dropdown-content rounded-box shadow-2xl text-white z-50'
          >
            <li>
              <div className='flex mx-auto mb-2'>
                <label htmlFor='theme-change-toggle'>
                  <SunIcon
                    classes={`h-6 mr-1 ${mounted && theme === 'light' ? 'text-secondary' : ''}`}
                  />
                </label>
                <input
                  id='theme-change-toggle'
                  type='checkbox'
                  className='toggle h-6'
                  checked={mounted && theme === 'dark'}
                  onChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                />
                <label htmlFor='theme-change-toggle'>
                  <MoonIcon
                    classes={`h-6 ml-1 ${mounted && theme === 'dark' ? 'text-yellow-100' : ''}`}
                  />
                </label>
              </div>
            </li>
            <li className={router.pathname === '/' ? 'text-primary' : ''}>
              <Link href='/'>
                <HomeIcon classes='h-5 sm:h-7 mr-1' />
                CAFES
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className='sm:absolute sm:top-8 sm:left-56 mx-4'>
        <SearchModal />
      </div>
    </header>
  );
};
