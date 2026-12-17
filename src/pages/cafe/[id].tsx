import type { GetServerSideProps, NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';

import hotpepperImg from '../../assets/images/hotpepper-s.gif';
import { Map } from '../../components';
import { getCafeById } from '../../lib/cafes';
import type { Cafe } from '../../lib/cafes/types';
import * as gtag from '../../lib/gtag';
import { Header, Footer } from '../../layouts';

const CafePage: NextPage<{ cafe: Cafe | null }> = ({ cafe }) => {
  if (!cafe) {
    return (
      <>
        <Header />
        <div className='pt-32 dark:bg-dark dark:text-gray-300'>
          <div className='m-auto max-w-5xl mt-5 p-5 sm:p-14'>
            <p>現在、この店舗の情報を取得できません。時間をおいて再度お試しください。</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const canonical = `https://cafe-shares.com/cafe/${cafe.id}`;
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
      <div className='pt-32 dark:bg-dark dark:text-gray-300'>
        <div className='m-auto max-w-5xl mt-5 p-5 sm:p-14 rounded-t-xl'>
          <div className='m-auto mb-3'>
            <Image src={hotpepperImg} alt='Powered by ホットペッパーグルメ Webサービス' />
          </div>
          <h1 className='text-3xl sm:text-4xl font-bold'>{cafe.name}</h1>
          <div className='my-5'>
            <p className='text-lg sm:text-xl'>{cafe.catchCopy}</p>
          </div>
          <div className='mb-5'>
            <div
              className='h-56 sm:h-96 rounded'
              style={{
                background: `no-repeat center / cover url(${cafe.imageUrl})`,
              }}
            />
            <div className='mt-5'>
              <Map
                center={{ lat: cafe.latitude, lng: cafe.longitude }}
                zoom={13}
                containerStyle={{ width: '100%', height: '200px' }}
              />
            </div>
            <div className='mt-5'>
              {cafe.details.map(({ label, value }) => (
                <div className='flex border-t py-3' key={label}>
                  <div className='w-1/4 font-bold'>{label}</div>
                  <div className='w-3/4 ml-1'>{value}</div>
                </div>
              ))}
              <div className='border-t border-b py-3'>
                <div className='font-semibold'>店舗URL</div>
                <div className='mt-1'>
                  <a
                    href={cafe.externalUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='link link-primary'
                    onClick={() => gtag.outboundClick(cafe.externalUrl, cafe.name)}
                  >
                    {cafe.externalUrl}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = typeof context.query.id === 'string' ? context.query.id : '';
  const cafe = id ? await getCafeById(id) : null;
  return { props: { cafe } };
};

export default CafePage;
