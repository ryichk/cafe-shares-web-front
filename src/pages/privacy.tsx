import type { NextPage } from 'next';
import Head from 'next/head';

import { Header, Footer } from '../layouts';

/**
 * プライバシーポリシー。AdSense審査と利用者への開示のため、
 * 実際に使っている計測・広告・端末内保存だけを記載する。
 */
const PrivacyPage: NextPage = () => (
  <>
    <Head>
      <title>プライバシーポリシー | Cafe Shares</title>
      <meta
        name='description'
        content='Cafe Sharesにおけるアクセス解析、広告配信、お気に入り保存の取り扱いについて説明します。'
      />
      <link rel='canonical' href='https://cafe-shares.com/privacy' key='canonical' />
    </Head>
    <Header />
    <main className='mx-auto max-w-3xl px-4 py-8'>
      <h1 className='text-2xl font-bold text-ink sm:text-3xl'>プライバシーポリシー</h1>
      <div className='mt-6 space-y-6 text-sm leading-relaxed text-ink'>
        <section>
          <h2 className='text-lg font-bold'>アクセス解析について</h2>
          <p className='mt-2'>
            当サイトでは、利用状況の把握のためにGoogle Analyticsを利用しています。Google
            AnalyticsはCookieを使用して匿名のトラフィックデータを収集します。収集される情報に、個人を特定するものは含まれません。Cookieの利用は、ブラウザの設定で無効にできます。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>広告配信について</h2>
          <p className='mt-2'>
            当サイトでは、Google AdSenseによる広告配信を行う場合があります。Googleを含む第三者配信事業者は、Cookieを使用して、利用者の当サイトや他のサイトへのアクセス情報に基づいた広告を配信します。パーソナライズ広告は、Googleの広告設定で無効にできます。
          </p>
          <p className='mt-2'>
            また、当サイトはアフィリエイト広告を利用しています。リンク先での予約等により、当サイトが紹介料を受け取る場合があります。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>お気に入りの保存について</h2>
          <p className='mt-2'>
            お気に入り登録の内容は、利用者の端末内（ブラウザのlocalStorage）にのみ保存され、当サイトのサーバーへ送信されることはありません。ブラウザのデータを削除すると、お気に入りも削除されます。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>店舗情報について</h2>
          <p className='mt-2'>
            店舗情報・店舗画像は、ホットペッパーグルメ Webサービスから提供を受けて表示しています。営業時間や空席状況などは変更される場合があるため、来店前に店舗へご確認ください。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>免責事項</h2>
          <p className='mt-2'>
            当サイトの情報は正確性を保証するものではありません。当サイトの利用により生じた損害について、運営者は責任を負いかねます。
          </p>
        </section>
      </div>
    </main>
    <Footer />
  </>
);

export default PrivacyPage;
