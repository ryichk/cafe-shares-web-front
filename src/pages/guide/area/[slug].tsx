import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { areaGuidePath, getAreaGuide, type AreaGuide } from '../../../data/areaGuides';
import {
  areaConditions,
  areaPagePath,
  areaPages,
  getAreaPage,
  type AreaPage,
} from '../../../data/areaPages';
import { Header, Footer } from '../../../layouts';

interface Props {
  area: AreaPage;
  guide: AreaGuide;
}

/**
 * エリア別「作業向きカフェの選び方」ガイド。
 * 文章は自前のエリア解説のみで、店舗データはエリアページ側で都度取得する。
 */
const AreaGuidePage: NextPage<Props> = ({ area, guide }) => {
  const title = `${area.name}で作業向きカフェの選び方｜混雑時間帯と条件の見方 | Cafe Shares`;
  const description = `${area.name}でノートPC作業や勉強に使えるカフェの選び方。街の特徴、混雑しやすい時間帯、Wi-Fi・禁煙・営業中などの条件の見方をまとめました。`;
  const canonical = `https://cafe-shares.com${areaGuidePath(area.slug)}`;
  const workCondition = areaConditions.find((condition) => condition.slug === 'work');

  return (
    <>
      <Head>
        <title key='title'>{title}</title>
        <meta key='description' name='description' content={description} />
        <link key='canonical' rel='canonical' href={canonical} />
        <meta key='og:type' property='og:type' content='article' />
        <meta key='og:title' property='og:title' content={title} />
        <meta key='og:description' property='og:description' content={description} />
        <meta key='og:url' property='og:url' content={canonical} />
      </Head>
      <Header />
      <main className='mx-auto max-w-3xl px-4 py-8'>
        <p className='text-sm text-muted'>
          <Link href='/guide' className='font-medium text-brand-strong underline-offset-4 hover:underline'>
            カフェ選びガイド
          </Link>
          {' / '}
          {area.name}
        </p>
        <h1 className='mt-3 text-2xl font-bold text-ink sm:text-3xl'>
          {area.name}で作業向きカフェの選び方
        </h1>
        <p className='mt-4 text-sm leading-relaxed text-ink'>{area.intro}</p>

        <div className='mt-6 space-y-6 text-sm leading-relaxed text-ink'>
          <section>
            <h2 className='text-lg font-bold'>街と駅まわりの特徴</h2>
            <p className='mt-2'>{guide.scene}</p>
          </section>
          <section>
            <h2 className='text-lg font-bold'>混雑しやすい時間帯と避け方</h2>
            <p className='mt-2'>{guide.timing}</p>
          </section>
          <section>
            <h2 className='text-lg font-bold'>条件の選び方</h2>
            <p className='mt-2'>{guide.choose}</p>
            <p className='mt-2'>
              Cafe Sharesの「作業向き」はWi-Fiが使えて禁煙の店を絞り込む条件です。電源の有無は店舗により異なるため、バッテリーが心もとない日は来店前に店舗へ確認するか、事前に充電しておくのが確実です。条件の意味と「営業中」判定の仕組みは
              <Link
                href='/guide/conditions'
                className='font-medium text-brand-strong underline-offset-4 hover:underline'
              >
                条件の見方
              </Link>
              で説明しています。
            </p>
          </section>
          <section className='rounded-2xl border border-line bg-surface p-5'>
            <h2 className='text-lg font-bold'>{area.name}のカフェを探す</h2>
            <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-2'>
              <li>
                <Link
                  href={areaPagePath(area)}
                  className='font-medium text-brand-strong underline-offset-4 hover:underline'
                >
                  {area.name}のカフェ一覧
                </Link>
              </li>
              {workCondition ? (
                <li>
                  <Link
                    href={areaPagePath(area, workCondition)}
                    className='font-medium text-brand-strong underline-offset-4 hover:underline'
                  >
                    {area.name}で作業向きのカフェ
                  </Link>
                </li>
              ) : null}
              {areaConditions
                .filter((condition) => condition.slug !== 'work')
                .map((condition) => (
                  <li key={condition.slug}>
                    <Link
                      href={areaPagePath(area, condition)}
                      className='font-medium text-brand-strong underline-offset-4 hover:underline'
                    >
                      {area.name}の{condition.label}
                    </Link>
                  </li>
                ))}
            </ul>
            <p className='mt-3'>
              候補が決まったら、店舗詳細で営業時間と予算を確認し、良かった店はお気に入りに登録しておくと次回の切り替えが速くなります。選び方の基本は
              <Link
                href='/guide/work-cafe'
                className='font-medium text-brand-strong underline-offset-4 hover:underline'
              >
                作業向きカフェの選び方
              </Link>
              もご覧ください。
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: areaPages
    .filter((area) => getAreaGuide(area.slug))
    .map((area) => ({ params: { slug: area.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async (context) => {
  const slug = typeof context.params?.slug === 'string' ? context.params.slug : '';
  const area = getAreaPage(slug);
  const guide = getAreaGuide(slug);
  if (!area || !guide) {
    return { notFound: true };
  }
  return { props: { area, guide } };
};

export default AreaGuidePage;
