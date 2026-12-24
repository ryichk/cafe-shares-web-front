import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { Header, Footer } from '../../layouts';

/**
 * 条件の意味と営業中判定の仕組み。表示を鵜呑みにしないための
 * 確認ポイントを含め、自前の文章で説明する独自コンテンツ。
 */
const ConditionsGuidePage: NextPage = () => (
  <>
    <Head>
      <title key='title'>条件（Wi-Fi・禁煙・営業中）の見方 | Cafe Shares</title>
      <meta
        key='description'
        name='description'
        content='Cafe Sharesの条件（Wi-Fi・禁煙・個室・ペット可・作業向き）の意味と、「営業中」表示の判定方法、来店前の確認ポイントを説明します。'
      />
      <link key='canonical' rel='canonical' href='https://cafe-shares.com/guide/conditions' />
    </Head>
    <Header />
    <main className='mx-auto max-w-3xl px-4 py-8'>
      <h1 className='text-2xl font-bold text-ink sm:text-3xl'>条件（Wi-Fi・禁煙・営業中）の見方</h1>
      <div className='mt-6 space-y-6 text-sm leading-relaxed text-ink'>
        <p>
          Cafe
          Sharesの店舗情報は、ホットペッパーグルメ Webサービスから提供を受けて表示しています。条件の絞り込みは、その店舗情報に含まれる設備・属性をもとにしています。ここでは各条件が何を指すのかと、「営業中」表示の判定方法を説明します。
        </p>
        <section>
          <h2 className='text-lg font-bold'>Wi-Fi</h2>
          <p className='mt-2'>
            店内で無線LANが利用できると店舗情報に記載のあるカフェです。接続方法（パスワードの要否や時間制限）は店ごとに異なるため、長時間の作業を前提にする場合は、入店時に店員へ確認するのが確実です。回線の速度まで保証する表示ではありません。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>禁煙</h2>
          <p className='mt-2'>
            店内が禁煙と記載のあるカフェです。喫煙専用室が別に設けられている店や、テラス席のみ喫煙可の店も含まれます。煙の匂いが苦手な方は、店舗詳細の店舗情報で席の区分もあわせて確認してください。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>個室</h2>
          <p className='mt-2'>
            個室席があると記載のあるカフェです。完全個室か、半個室・仕切りのある席かは店によって異なります。打ち合わせやオンライン会議で使う場合は、予約時に席の形態と利用時間を確認するのがおすすめです。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>ペット可</h2>
          <p className='mt-2'>
            ペット同伴が可能と記載のあるカフェです。同伴できるのはテラス席のみ、という店も少なくありません。犬種やサイズの制限、リードやキャリーの要否は店ごとに異なるため、来店前に店舗へ確認してください。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>作業向き</h2>
          <p className='mt-2'>
            Cafe Sharesが独自に組み合わせた条件で、Wi-Fiが使えて禁煙のカフェを指します。電源コンセントの有無は含まれていません。選び方のコツは
            <Link href='/guide/work-cafe' className='font-medium text-brand-strong underline-offset-4 hover:underline'>
              作業向きカフェの選び方
            </Link>
            にまとめました。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>「営業中」表示の判定方法</h2>
          <p className='mt-2'>
            「営業中／営業時間外」のバッジは、店舗情報の営業時間と定休日を読み取り、日本時間の現在時刻と照らして判定しています。曜日ごとの営業時間、昼と夜の2部制、深夜0時をまたぐ営業にも対応しています。
          </p>
          <p className='mt-2'>
            ただし、営業時間の表記が自由形式のため、判定できない店ではバッジを表示しません。祝日や年末年始など、通常と異なる営業形態の日も判定がずれる場合があります。バッジは目安として使い、来店前には店舗詳細の営業時間表記と、必要に応じて店舗への確認をあわせてください。「営業中だけ表示」の絞り込みでも、判定できない店は表示対象から外れます。
          </p>
        </section>
        <p>
          条件の意味が分かったら、
          <Link href='/' className='font-medium text-brand-strong underline-offset-4 hover:underline'>
            トップページ
          </Link>
          から目的に合うカフェを探してみてください。
        </p>
      </div>
    </main>
    <Footer />
  </>
);

export default ConditionsGuidePage;
