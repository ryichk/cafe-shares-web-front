import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { areaGuidePath, getAreaGuide } from '../../data/areaGuides';
import { areaPages } from '../../data/areaPages';
import { Header, Footer } from '../../layouts';

/**
 * カフェ選びガイドの入口。店舗データの羅列ではなく、Cafe Sharesの
 * 条件の意味と選び方を自前の文章で説明する独自コンテンツ。
 */
const GuideIndexPage: NextPage = () => (
  <>
    <Head>
      <title key='title'>カフェ選びガイド | Cafe Shares</title>
      <meta
        key='description'
        name='description'
        content='作業向きカフェの選び方と、Cafe Sharesの条件（Wi-Fi・禁煙・個室・ペット可・営業中判定）の見方を説明します。'
      />
      <link key='canonical' rel='canonical' href='https://cafe-shares.com/guide' />
    </Head>
    <Header />
    <main className='mx-auto max-w-3xl px-4 py-8'>
      <h1 className='text-2xl font-bold text-ink sm:text-3xl'>カフェ選びガイド</h1>
      <p className='mt-4 text-sm leading-relaxed text-ink'>
        Cafe
        Sharesは、Wi-Fiや禁煙などの条件でカフェを探せるサイトです。条件の意味や、目的に合った店の選び方を知っておくと、検索結果から外れの少ない一軒を選べます。このガイドでは、運営者が実際に条件検索を使い分ける際の考え方をまとめました。
      </p>
      <div className='mt-8 space-y-4'>
        <section className='rounded-2xl border border-line bg-surface p-5'>
          <h2 className='text-lg font-bold text-ink'>
            <Link href='/guide/work-cafe' className='underline-offset-4 hover:underline'>
              作業向きカフェの選び方
            </Link>
          </h2>
          <p className='mt-2 text-sm leading-relaxed text-ink'>
            ノートPC作業や勉強に使えるカフェは、Wi-Fiの有無だけでは決まりません。滞在時間の目安、混雑する時間帯、電源の確認方法など、入店前に見ておくポイントを整理しました。
          </p>
        </section>
        <section className='rounded-2xl border border-line bg-surface p-5'>
          <h2 className='text-lg font-bold text-ink'>
            <Link href='/guide/conditions' className='underline-offset-4 hover:underline'>
              条件（Wi-Fi・禁煙・営業中）の見方
            </Link>
          </h2>
          <p className='mt-2 text-sm leading-relaxed text-ink'>
            Wi-Fi・禁煙・個室・ペット可といった条件が何を指すのか、「営業中」表示はどう判定しているのか。表示の仕組みと、鵜呑みにしないための確認ポイントを説明します。
          </p>
        </section>
      </div>
      <section className='mt-8 rounded-2xl border border-line bg-surface p-5'>
        <h2 className='text-lg font-bold text-ink'>エリア別ガイド</h2>
        <p className='mt-2 text-sm leading-relaxed text-ink'>
          エリアごとに、街の特徴・混雑しやすい時間帯・条件の選び方をまとめました。作業場所を探すエリアから読んでみてください。
        </p>
        <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm'>
          {areaPages
            .filter((area) => getAreaGuide(area.slug))
            .map((area) => (
              <li key={area.slug}>
                <Link
                  href={areaGuidePath(area.slug)}
                  className='font-medium text-brand-strong underline-offset-4 hover:underline'
                >
                  {area.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>
      <p className='mt-8 text-sm leading-relaxed text-ink'>
        まずは<Link href='/' className='font-medium text-brand-strong underline-offset-4 hover:underline'>トップページ</Link>
        やエリアページから、目的に合う条件で探してみてください。
      </p>
    </main>
    <Footer />
  </>
);

export default GuideIndexPage;
