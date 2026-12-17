import type { GetServerSideProps, NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

import hotpepperImg from '../../assets/images/hotpepper-s.gif';
import { Map } from '../../components';
import { AttributeBadges } from '../../components/CardList/Card';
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
          <div className='rounded-card border border-line bg-surface-muted p-6 text-center'>
            <p className='font-bold text-ink'>現在、この店舗の情報を取得できません</p>
            <p className='mt-1 text-sm text-muted'>時間をおいて再度お試しください。</p>
            <Link href='/' className='btn btn-sm mt-4 border-brand-strong bg-brand-strong text-on-brand'>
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
        <title>{`${cafe.name} | Cafe Shares`}</title>
        <meta name='description' content={cafe.catchCopy} />
        <link rel='canonical' href={canonical} />
        <meta property='og:type' content='website' />
        <meta property='og:title' content={cafe.name} />
        <meta property='og:description' content={cafe.catchCopy} />
        <meta property='og:url' content={canonical} />
        <meta property='og:image' content={cafe.imageUrl} />
      </Head>
      <Header />
      <main className='mx-auto max-w-4xl px-4 pb-28 pt-6 sm:pb-10'>
        <div className='mb-3'>
          <Image src={hotpepperImg} alt='Powered by ホットペッパーグルメ Webサービス' />
        </div>
        <h1 className='text-3xl font-bold leading-tight text-ink sm:text-4xl'>{cafe.name}</h1>
        {cafe.catchCopy ? <p className='mt-2 text-lg text-muted'>{cafe.catchCopy}</p> : null}
        <div className='mt-3'>
          <AttributeBadges cafe={cafe} />
        </div>
        <p className='mt-2 text-sm text-muted'>
          {cafe.areaLabel}
          {cafe.stationName ? `・${cafe.stationName}駅` : ''}
          {cafe.budgetLabel ? `・予算 ${cafe.budgetLabel}` : ''}
        </p>

        <div
          className='mt-5 h-56 rounded-card bg-surface-muted bg-cover bg-center sm:h-96'
          style={{ backgroundImage: `url(${cafe.imageUrl})` }}
          role='img'
          aria-label={cafe.name}
        />

        <section className='mt-6' aria-label='店舗情報'>
          <h2 className='text-xl font-bold text-ink'>店舗情報</h2>
          <dl className='mt-3 divide-y divide-line border-y border-line'>
            {cafe.details
              .filter(({ value }) => value)
              .map(({ label, value }) => (
                <div className='flex gap-4 py-3' key={label}>
                  <dt className='w-1/3 shrink-0 font-bold text-ink sm:w-1/4'>{label}</dt>
                  <dd className='text-muted'>{value}</dd>
                </div>
              ))}
          </dl>
        </section>

        <section className='mt-6' aria-label='地図'>
          <h2 className='text-xl font-bold text-ink'>地図</h2>
          <div className='mt-3 overflow-hidden rounded-card border border-line'>
            <Map
              center={{ lat: cafe.latitude, lng: cafe.longitude }}
              zoom={15}
              containerStyle={{ width: '100%', height: '280px' }}
            />
          </div>
          <p className='mt-2 text-sm text-muted'>{cafe.address}</p>
        </section>

        <div className='mt-8 hidden sm:block'>
          <a
            href={cafe.externalUrl}
            target='_blank'
            rel='noopener noreferrer'
            onClick={outbound}
            className='btn btn-wide border-brand-strong bg-brand-strong text-on-brand'
          >
            ホットペッパーで店舗・予約を見る
          </a>
        </div>
      </main>

      {/* モバイルでは送客CTAを下部固定 */}
      <div className='fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 p-3 backdrop-blur sm:hidden'>
        <a
          href={cafe.externalUrl}
          target='_blank'
          rel='noopener noreferrer'
          onClick={outbound}
          className='btn w-full border-brand-strong bg-brand-strong text-on-brand'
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
