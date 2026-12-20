import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { Card } from '../components/CardList/Card';
import { useFavorites } from '../components/FavoriteButton';
import { HeartIcon } from '../icons';
import { Header, Footer } from '../layouts';
import { favoriteToCafe } from '../lib/favorites';

/**
 * お気に入り一覧。登録内容はこの端末の localStorage にだけ保存されるため、
 * サーバー取得は行わず、クライアント側で描画する。
 */
const FavoritesPage: NextPage = () => {
  const favorites = useFavorites();

  return (
    <>
      <Head>
        <title>お気に入り | Cafe Shares</title>
        <meta name='robots' content='noindex' />
      </Head>
      <Header />
      <main className='mx-auto max-w-6xl px-4 py-8'>
        <h1 className='flex items-center gap-2 text-2xl font-bold text-ink sm:text-3xl'>
          <HeartIcon classes='h-7 w-7 text-terracotta' />
          お気に入り
        </h1>
        <p className='mt-2 text-sm text-muted'>
          この端末に保存されたお気に入りです。アカウント登録は不要です。
        </p>

        {favorites.length === 0 ? (
          <div className='mt-8 rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
            <p className='text-lg font-bold text-ink'>お気に入りはまだありません</p>
            <p className='mt-2 text-sm text-muted'>
              気になるカフェのハートを押すと、ここに一覧で表示されます。
            </p>
            <Link
              href='/'
              className='btn btn-sm mt-5 border-brand-strong bg-brand-strong text-on-brand'
            >
              カフェを探す
            </Link>
          </div>
        ) : (
          <>
            <p className='mt-6 text-sm font-medium text-muted'>{favorites.length}件</p>
            <div className='mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {favorites.map((favorite) => (
                <Card key={favorite.id} cafe={favoriteToCafe(favorite)} />
              ))}
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default FavoritesPage;
