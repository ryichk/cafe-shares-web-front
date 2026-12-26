import Head from 'next/head';
import Link from 'next/link';

import { ScrollToTop } from '.';
import {
  areaConditions,
  areaPagePath,
  areaPages,
  getAreaCondition,
  shouldNoindexConditionPage,
  type AreaPage,
  type SerializableAreaCondition,
} from '../data/areaPages';
import { areaGuidePath, getAreaGuide } from '../data/areaGuides';
import type { CafeSearchParams, CafeSearchResult } from '../lib/cafes/types';
import { serializeSearchParams } from '../lib/cafes/search-params';
import { Header, Footer, SearchResultContainer } from '../layouts';
import { AreaVideo } from './AreaVideo';
import { SearchControls } from './SearchControls';

const SITE_URL = 'https://cafe-shares.com';

export interface AreaPageViewProps {
  area: AreaPage;
  condition: SerializableAreaCondition | null;
  result: CafeSearchResult;
  searchParams: CafeSearchParams;
}

/**
 * エリア別ページ（/area/<slug> と /area/<slug>/<condition>）の共通表示。
 * 検索UI＋SSR結果の入口ページで、店舗データは通常検索と同じく都度取得する。
 */
export const AreaPageView: React.FC<AreaPageViewProps> = ({
  area,
  condition,
  result,
  searchParams,
}) => {
  const heading = condition
    ? `${area.name}で${condition.headingLabel}カフェ`
    : `${area.name}のカフェ`;
  const title = condition
    ? `${heading} | Cafe Shares`
    : `${area.name}のカフェ｜Wi-Fi・個室・禁煙・ペット可で探せる | Cafe Shares`;
  const countText =
    !result.unavailable && result.totalCount > 0 ? `現在${result.totalCount}件掲載。` : '';
  const conditionDescription = condition
    ? (getAreaCondition(condition.slug)?.description(area.name) ?? '')
    : '';
  const description = condition
    ? `${conditionDescription}${countText}`
    : `${area.name}のカフェをWi-Fi・個室・禁煙・ペット可などの条件で絞り込んで探せます。営業中だけの表示もできます。${countText}`;
  const canonical = `${SITE_URL}${areaPagePath(area, condition ?? undefined)}`;

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Cafe Shares', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${area.name}のカフェ`,
        item: `${SITE_URL}${areaPagePath(area)}`,
      },
      ...(condition
        ? [{ '@type': 'ListItem', position: 3, name: heading, item: canonical }]
        : []),
    ],
  };

  return (
    <>
      <Head>
        <title key='title'>{title}</title>
        <meta key='description' name='description' content={description} />
        <link key='canonical' rel='canonical' href={canonical} />
        {shouldNoindexConditionPage(condition, result.totalCount, result.unavailable) ? (
          <meta key='robots' name='robots' content='noindex,follow' />
        ) : null}
        <meta key='og:type' property='og:type' content='website' />
        <meta key='og:title' property='og:title' content={title} />
        <meta key='og:description' property='og:description' content={description} />
        <meta key='og:url' property='og:url' content={canonical} />
        <script
          type='application/ld+json'
          // パンくずのみ（店舗データは含めない）
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
      </Head>
      <div>
        <Header />
        <SearchControls
          searchParams={searchParams}
          eyebrow={`${area.name}のカフェ探し`}
          heading={heading}
          description={condition ? conditionDescription : area.intro}
        />
        {!result.unavailable && result.cafes.length > 0 ? (
          <div className='mx-auto max-w-6xl px-4 pt-5'>
            <AreaVideo
              pageKey={condition ? `${area.slug}/${condition.slug}` : area.slug}
              heading={heading}
              areaName={area.name}
              cafes={result.cafes}
              totalCount={result.totalCount}
            />
          </div>
        ) : null}
        <nav
          aria-label={`${area.name}の条件別ページ`}
          className='mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 pt-5'
        >
          <Link
            href={areaPagePath(area)}
            aria-current={!condition ? 'page' : undefined}
            className={
              !condition
                ? 'btn btn-sm rounded-full border-brand-strong bg-brand-strong text-on-brand shadow-sm'
                : 'btn btn-sm rounded-full border-line bg-surface text-ink hover:border-brand hover:bg-brand-soft'
            }
          >
            すべて
          </Link>
          {areaConditions.map((item) => {
            const active = condition?.slug === item.slug;
            return (
              <Link
                key={item.slug}
                href={areaPagePath(area, item)}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'btn btn-sm rounded-full border-brand-strong bg-brand-strong text-on-brand shadow-sm'
                    : 'btn btn-sm rounded-full border-line bg-surface text-ink hover:border-brand hover:bg-brand-soft'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div>
          <SearchResultContainer
            key={serializeSearchParams(searchParams)}
            initialResult={result}
            searchParams={searchParams}
          />
        </div>
        <section aria-label='カフェ選びガイド' className='mx-auto max-w-6xl px-4 pb-2 pt-2'>
          <h2 className='text-lg font-bold text-ink'>カフェ選びガイド</h2>
          <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm'>
            {getAreaGuide(area.slug) ? (
              <li>
                <Link
                  href={areaGuidePath(area.slug)}
                  className='font-medium text-brand-strong underline-offset-4 hover:underline'
                >
                  {area.name}で作業向きカフェの選び方
                </Link>
              </li>
            ) : null}
            <li>
              <Link
                href='/guide/work-cafe'
                className='font-medium text-brand-strong underline-offset-4 hover:underline'
              >
                作業向きカフェの選び方
              </Link>
            </li>
            <li>
              <Link
                href='/guide/conditions'
                className='font-medium text-brand-strong underline-offset-4 hover:underline'
              >
                条件（Wi-Fi・禁煙・営業中）の見方
              </Link>
            </li>
          </ul>
        </section>
        <section aria-label='他のエリアのカフェ' className='mx-auto max-w-6xl px-4 pb-4 pt-2'>
          <h2 className='text-lg font-bold text-ink'>他のエリアのカフェ</h2>
          <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm'>
            {areaPages
              .filter((item) => item.slug !== area.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link
                    href={areaPagePath(item, condition ?? undefined)}
                    className='font-medium text-brand-strong underline-offset-4 hover:underline'
                  >
                    {item.name}
                    {condition ? `の${condition.label}` : ''}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
        <div className='fixed right-3 sm:right-48 bottom-3'>
          <ScrollToTop />
        </div>
      </div>
      <Footer />
    </>
  );
};
