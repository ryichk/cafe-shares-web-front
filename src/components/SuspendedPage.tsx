import Link from 'next/link';

import { Header, Footer } from '../layouts';

/**
 * 認証・投稿機能の停止中ページ。
 * バックエンド（AppSync / Cognito / S3）とデータは保持しており、再開時に差し替える。
 */
export const SuspendedPage: React.FC<{ title: string }> = ({ title }) => (
  <>
    <Header />
    <main className='mx-auto max-w-3xl px-4 py-10 sm:py-14'>
      <div className='rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
        <p className='text-xs font-bold tracking-[0.2em] text-terracotta-strong'>Cafe Shares</p>
        <h1 className='mt-2 text-2xl font-bold text-ink sm:text-3xl'>{title}</h1>
        <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted'>
          この機能は現在停止中です。カフェ検索は引き続きご利用いただけます。
        </p>
        <Link
          href='/'
          className='btn btn-sm mt-6 border-brand-strong bg-brand-strong text-on-brand'
        >
          カフェを探す
        </Link>
      </div>
    </main>
    <Footer />
  </>
);
