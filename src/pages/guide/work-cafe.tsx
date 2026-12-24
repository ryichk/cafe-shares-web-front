import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { Header, Footer } from '../../layouts';

/**
 * 作業向きカフェの選び方。Cafe Sharesの「作業向き」条件（Wi-Fi＋禁煙）を
 * 土台に、入店前に確認すべき観点を自前の文章で説明する独自コンテンツ。
 */
const WorkCafeGuidePage: NextPage = () => (
  <>
    <Head>
      <title key='title'>作業向きカフェの選び方 | Cafe Shares</title>
      <meta
        key='description'
        name='description'
        content='ノートPC作業や勉強に使えるカフェの選び方。Wi-Fi・滞在時間・混雑時間帯・電源の確認など、入店前に見るポイントをまとめました。'
      />
      <link key='canonical' rel='canonical' href='https://cafe-shares.com/guide/work-cafe' />
    </Head>
    <Header />
    <main className='mx-auto max-w-3xl px-4 py-8'>
      <h1 className='text-2xl font-bold text-ink sm:text-3xl'>作業向きカフェの選び方</h1>
      <div className='mt-6 space-y-6 text-sm leading-relaxed text-ink'>
        <p>
          Cafe Sharesの「作業向き」条件は、Wi-Fiが使えて禁煙のカフェを絞り込むものです。ただ、実際に腰を据えて作業できるかどうかは、Wi-Fiの有無だけでは決まりません。ここでは、候補を絞ったあとに入店前・入店直後に確認したいポイントをまとめます。
        </p>
        <section>
          <h2 className='text-lg font-bold'>1. 滞在時間の目安を先に決める</h2>
          <p className='mt-2'>
            30分だけメールを返すのか、2〜3時間集中したいのかで、向いている店は変わります。短時間なら駅近で回転の速い店でも十分ですが、長時間の作業では、席の間隔が広く、追加注文をしやすい店のほうが落ち着けます。混雑時は席の利用時間に制限がかかる店もあるため、長居を前提にする場合は、空いている時間帯を選ぶか、店頭の案内を確認してください。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>2. 混雑する時間帯を避ける</h2>
          <p className='mt-2'>
            ランチタイム（11時半〜13時半頃）と週末の午後は、作業向きの店でも席が埋まりやすく、会話の音も大きくなります。集中したい作業は午前中か夕方以降に寄せるのがおすすめです。Cafe
            Sharesの「営業中だけ表示」を使えば、今開いている店だけに絞れます。営業時間の判定の仕組みは
            <Link href='/guide/conditions' className='font-medium text-brand-strong underline-offset-4 hover:underline'>
              条件の見方
            </Link>
            で説明しています。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>3. 電源は「ある前提」にしない</h2>
          <p className='mt-2'>
            電源コンセントの有無は、店舗情報として一律に公開されていないことが多く、Cafe
            Sharesでも条件として絞り込めていません。バッテリーが心もとない場合は、事前に充電しておくか、店舗詳細ページから店の公式情報・予約ページへ進んで確認するのが確実です。電源席は数が限られることが多いため、電源目当てなら開店直後など空いている時間が狙い目です。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>4. オンライン会議は場所を選ぶ</h2>
          <p className='mt-2'>
            音声を出すオンライン会議は、周囲の客への配慮が必要です。個室のあるカフェなら声が漏れにくく、打ち合わせにも向いています。Cafe
            Sharesではエリアごとに「個室」条件でも探せます。会議が長引く場合は、予約できる店を選んでおくと安心です。
          </p>
        </section>
        <section>
          <h2 className='text-lg font-bold'>5. お気に入りに作業場所を貯めておく</h2>
          <p className='mt-2'>
            良かった店は、店舗カードのハートボタンでお気に入りに登録しておくと、次回すぐに開けます。エリアごとに2〜3軒の候補を持っておくと、満席だったときの切り替えが速くなります。お気に入りは端末内にだけ保存されます。
          </p>
        </section>
        <p>
          まずは
          <Link href='/' className='font-medium text-brand-strong underline-offset-4 hover:underline'>
            トップページ
          </Link>
          や各エリアページの「作業向き」条件から、今いる場所の近くで探してみてください。
        </p>
      </div>
    </main>
    <Footer />
  </>
);

export default WorkCafeGuidePage;
