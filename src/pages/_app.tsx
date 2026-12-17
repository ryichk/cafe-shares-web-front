import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ThemeProvider } from 'next-themes';
import { useEffect } from 'react';

import '../styles/globals.css';
import * as gtag from '../lib/gtag';

const SITE_TITLE = 'Cafe Shares';
const SITE_DESCRIPTION = '日本全国のカフェを検索して探せます';
const SITE_URL = 'https://cafe-shares.com';

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      gtag.pageView(url);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <title>{SITE_TITLE}</title>
        <meta name='description' content={SITE_DESCRIPTION} />
        <link rel='canonical' href={SITE_URL} />
        <meta property='og:type' content='website' />
        <meta property='og:site_name' content={SITE_TITLE} />
        <meta property='og:title' content={SITE_TITLE} />
        <meta property='og:description' content={SITE_DESCRIPTION} />
        <meta property='og:url' content={SITE_URL} />
        <meta property='og:image' content={`${SITE_URL}/cafe-shares.png`} />
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@ryichk_dev' />
      </Head>
      <ThemeProvider attribute='class'>
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
};

export default MyApp;
