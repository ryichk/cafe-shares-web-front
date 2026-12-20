import type { GetServerSideProps, NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { Map } from '../../components';
import { CafePhoto } from '../../components/CafePhoto';
import { AttributeBadges } from '../../components/CardList/Card';
import { FavoriteButton } from '../../components/FavoriteButton';
import { ShareButtons } from '../../components/ShareButtons';
import { ArrowLeftIcon, LocationIcon } from '../../icons';
import { getCafeById } from '../../lib/cafes';
import type { Cafe } from '../../lib/cafes/types';
import * as gtag from '../../lib/gtag';
import { Header, Footer } from '../../layouts';

const CafePage: NextPage<{ cafe: Cafe | null }> = ({ cafe }) => {
  if (!cafe) {
    return (
      <>
        <Header />
        <main className='mx-auto max-w-3xl px-4 py-10'>
          <div className='rounded-3xl border border-dashed border-line bg-surface-muted px-6 py-12 text-center'>
            <p className='text-lg font-bold text-ink'>現在、この店舗の情報を取得できません</p>
            <p className='mt-2 text-sm text-muted'>時間をおいて再度お試しください。</p>
            <Link
              href='/'
              className='btn btn-sm mt-5 border-brand-strong bg-brand-strong text-on-brand'
            >
              カフェ一覧へ戻る
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const canonical = `https://cafe-shares.com/cafe/${cafe.id}`;
  const outbound = () => gtag.outboundClick(cafe.externalUrl, cafe.name);
  return (
    <>
      <Head>
        <title key='title'>{`${cafe.name} | Cafe Shares`}</title>
        <meta key='description' name='description' content={cafe.catchCopy} />
        <link key='canonical' rel='canonical' href={canonical} />
        <meta key='og:type' property='og:type' content='website' />
        <meta key='og:title' property='og:title' content={cafe.name} />
        <meta key='og:description' property='og:description' content={cafe.catchCopy} />
        <meta key='og:url' property='og:url' content={canonical} />
        <meta key='og:image' property='og:image' content={cafe.imageUrl} />
      </Head>
      <Header />
      <main className='mx-auto max-w-4xl px-4 pb-28 pt-5 sm:pb-12 sm:pt-8'>
        <Link
          href='/'
          className='inline-flex items-center gap-1 text-sm font-medium text-brand-strong underline-offset-4 hover:underline'
        >
          <ArrowLeftIcon classes='h-4 w-4' />
          カフェ一覧へ戻る
        </Link>

        <CafePhoto
          imageUrl={cafe.imageUrl}
          name={cafe.name}
          className='group mt-4 aspect-[16/9] rounded-3xl shadow-md'
        >
          <div
            className='pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent'
            aria-hidden='true'
          />
          {cafe.genreLabel ? (
            <span className='absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm'>
              {cafe.genreLabel}
            </span>
          ) : null}
          {cafe.budgetLabel ? (
            <span className='absolute bottom-4 right-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-brand-strong backdrop-blur-sm'>
              予算 {cafe.budgetLabel}
            </span>
          ) : null}
        </CafePhoto>

        <h1 className='mt-6 text-3xl font-bold leading-tight text-ink sm:text-4xl'>
          {cafe.name}
        </h1>
        {cafe.catchCopy ? (
          <p className='mt-2 text-base leading-relaxed text-muted sm:text-lg'>{cafe.catchCopy}</p>
        ) : null}
        <div className='mt-4 flex flex-wrap items-center gap-3'>
          <AttributeBadges cafe={cafe} size='md' />
          <FavoriteButton cafe={cafe} variant='labeled' />
          <ShareButtons name={cafe.name} areaLabel={cafe.areaLabel} url={canonical} />
        </div>
        <p className='mt-3 flex items-center gap-1 text-sm text-muted'>
          <LocationIcon classes='h-4 w-4 shrink-0 text-brand-strong' />
          <span>
            {cafe.areaLabel}
            {cafe.stationName ? `・${cafe.stationName}駅` : ''}
          </span>
        </p>

        <section
          className='mt-8 rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-6'
          aria-label='店舗情報'
        >
          <h2 className='flex items-center gap-2 text-xl font-bold text-ink'>
            <span className='h-5 w-1 rounded-full bg-terracotta' aria-hidden='true' />
            店舗情報
          </h2>
          <dl className='mt-4 divide-y divide-line'>
            {cafe.details
              .filter(({ value }) => value)
              .map(({ label, value }) => (
                <div className='flex gap-4 py-3 first:pt-0 last:pb-0' key={label}>
                  <dt className='w-28 shrink-0 text-sm font-bold text-muted sm:w-36'>{label}</dt>
                  <dd className='min-w-0 break-words text-sm leading-relaxed text-ink sm:text-base'>{value}</dd>
                </div>
              ))}
          </dl>
        </section>

        <section className='mt-6' aria-label='地図'>
          <h2 className='flex items-center gap-2 text-xl font-bold text-ink'>
            <span className='h-5 w-1 rounded-full bg-terracotta' aria-hidden='true' />
            地図
          </h2>
          <div className='mt-3 overflow-hidden rounded-3xl border border-line shadow-sm'>
            <Map
              center={{ lat: cafe.latitude, lng: cafe.longitude }}
              zoom={15}
              containerStyle={{ width: '100%', height: '280px' }}
            />
          </div>
          <p className='mt-2 flex items-center gap-1 text-sm text-muted'>
            <LocationIcon classes='h-4 w-4 shrink-0 text-brand-strong' />
            {cafe.address}
          </p>
        </section>

        <div className='mt-8 hidden items-center justify-between gap-4 rounded-3xl border border-line bg-brand-soft p-6 sm:flex'>
          <div>
            <p className='font-bold text-ink'>空席・予約はホットペッパーで</p>
            <p className='mt-1 text-sm text-muted'>
              最新の営業時間やクーポンは、店舗ページでご確認ください。
            </p>
          </div>
          <a
            href={cafe.externalUrl}
            target='_blank'
            rel='noopener noreferrer'
            onClick={outbound}
            className='btn shrink-0 border-brand-strong bg-brand-strong px-6 text-on-brand shadow-sm hover:opacity-90'
          >
            店舗・予約を見る
          </a>
        </div>
      </main>

      {/* モバイルでは送客CTAを下部固定 */}
      <div className='fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(0_0_0/0.08)] backdrop-blur sm:hidden'>
        <a
          href={cafe.externalUrl}
          target='_blank'
          rel='noopener noreferrer'
          onClick={outbound}
          className='btn w-full border-brand-strong bg-brand-strong text-base text-on-brand shadow-sm'
        >
          ホットペッパーで店舗・予約を見る
        </a>
      </div>
      <Footer />
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const id = typeof context.query.id === 'string' ? context.query.id : '';
  const cafe = id ? await getCafeById(id) : null;
  return { props: { cafe } };
};

export default CafePage;
