/**
 * ワードマーク。暗背景でも沈まないよう、色は currentColor とブランド色で構成する。
 */
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
    <svg
      viewBox='0 0 40 40'
      className='h-9 w-9 shrink-0'
      role='img'
      aria-label='Cafe Shares'
    >
      <circle cx='20' cy='20' r='19' fill='#81B29A' />
      <path
        d='M12 16h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-6z'
        fill='#FFFDF7'
      />
      <path
        d='M25 18h2.5a3.5 3.5 0 0 1 0 7H25'
        fill='none'
        stroke='#FFFDF7'
        strokeWidth='2'
      />
      <path
        d='M16 8.5c0 1.6-1.4 1.9-1.4 3.5M21 8.5c0 1.6-1.4 1.9-1.4 3.5'
        fill='none'
        stroke='#2F5D46'
        strokeWidth='1.8'
        strokeLinecap='round'
      />
    </svg>
    <span className='text-xl font-bold tracking-tight text-ink'>
      Cafe <span className='text-brand-strong'>Shares</span>
    </span>
  </span>
);
