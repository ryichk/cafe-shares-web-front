import { Header, Footer } from '../layouts';

/**
 * 認証・投稿機能の停止中ページ。
 * バックエンド（AppSync / Cognito / S3）とデータは保持しており、再開時に差し替える。
 */
export const SuspendedPage: React.FC<{ title: string }> = ({ title }) => (
  <>
    <Header />
    <div className='pt-32 dark:bg-dark dark:text-gray-300'>
      <div className='m-auto max-w-3xl mt-5 p-5 sm:p-14'>
        <h1 className='text-2xl sm:text-3xl font-bold'>{title}</h1>
        <p className='mt-5'>この機能は現在停止中です。</p>
      </div>
    </div>
    <Footer />
  </>
);
