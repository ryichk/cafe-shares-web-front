import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Script from 'next/script';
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
        <title key='title'>{SITE_TITLE}</title>
        <meta key='description' name='description' content={SITE_DESCRIPTION} />
        <link key='canonical' rel='canonical' href={SITE_URL} />
        <meta key='og:type' property='og:type' content='website' />
        <meta key='og:site_name' property='og:site_name' content={SITE_TITLE} />
        <meta key='og:title' property='og:title' content={SITE_TITLE} />
        <meta key='og:description' property='og:description' content={SITE_DESCRIPTION} />
        <meta key='og:url' property='og:url' content={SITE_URL} />
        <meta key='og:image' property='og:image' content={`${SITE_URL}/cafe-shares.png`} />
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@ryichk_dev' />
      </Head>
      {gtag.GA_TRACKING_ID ? (
        <>
          <Script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
            strategy='afterInteractive'
          />
          <Script id='google-analytics' strategy='afterInteractive'>
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gtag.GA_TRACKING_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      ) : null}
      <ThemeProvider attribute='class'>
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
};

export default MyApp;
