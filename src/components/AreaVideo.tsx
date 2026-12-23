import Link from 'next/link';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import type { Cafe } from '../lib/cafes/types';
import * as gtag from '../lib/gtag';

/**
 * エリアページ冒頭の紹介動画。
 *
 * - 動画ファイルは生成・保存せず、APIから都度取得した上位店舗の写真と
 *   店舗情報テキストをクライアント側でアニメーション表示する。
 *   （規約のDB複製保存禁止・最新情報表示と、生成コストを避けるため）
 * - リクルートWEBサービス回答（2026-12-23）に基づき、提供画像が
 *   表示される箇所にのみクレジットを表示し、動画全体が
 *   リクルート提供情報と誤認されない形にする（Cafe Shares制作表示）。
 * - 構成: 冒頭2秒にエリア名＋条件を大きく表示 → 上位店舗を1店5秒ずつ
 *   （最大5店）→ 締め3秒。店舗が少ないエリアでは尺が短くなる。
 */

export const AREA_VIDEO_INTRO_MS = 2_000;
export const AREA_VIDEO_CAFE_MS = 5_000;
export const AREA_VIDEO_OUTRO_MS = 3_000;
export const AREA_VIDEO_MAX_CAFES = 5;

export const areaVideoCafes = (cafes: Array<Cafe>): Array<Cafe> =>
  cafes.slice(0, AREA_VIDEO_MAX_CAFES);

export const areaVideoDurationMs = (cafeCount: number): number =>
  AREA_VIDEO_INTRO_MS +
  Math.min(cafeCount, AREA_VIDEO_MAX_CAFES) * AREA_VIDEO_CAFE_MS +
  AREA_VIDEO_OUTRO_MS;

/** シーン番号: 0=冒頭 / 1..n=店舗 / n+1=締め */
export const areaVideoSceneAt = (elapsedMs: number, cafeCount: number): number => {
  const count = Math.min(cafeCount, AREA_VIDEO_MAX_CAFES);
  if (elapsedMs < AREA_VIDEO_INTRO_MS) return 0;
  const cafeElapsed = elapsedMs - AREA_VIDEO_INTRO_MS;
  if (cafeElapsed >= count * AREA_VIDEO_CAFE_MS) return count + 1;
  return 1 + Math.floor(cafeElapsed / AREA_VIDEO_CAFE_MS);
};

const GRADIENTS: Record<string, string> = {
  sage: 'linear-gradient(135deg, #81b29a 0%, #2f5d46 100%)',
  cream: 'linear-gradient(135deg, #f2cc8f 0%, #e07a5f 100%)',
  terracotta: 'linear-gradient(135deg, #e07a5f 0%, #b44a2e 100%)',
  forest: 'linear-gradient(135deg, #3d6b52 0%, #14201a 100%)',
  sand: 'linear-gradient(135deg, #f4f1de 0%, #81b29a 100%)',
  dusk: 'linear-gradient(135deg, #5b6b60 0%, #24312a 100%)',
};

const attributeLabels = (cafe: Cafe): Array<string> => {
  const labels: Array<string> = [];
  if (cafe.attributes.wifi) labels.push('Wi-Fiあり');
  if (cafe.attributes.nonSmoking) labels.push('禁煙');
  if (cafe.attributes.privateRoom) labels.push('個室あり');
  if (cafe.attributes.petAllowed) labels.push('ペット可');
  if (cafe.attributes.parking) labels.push('駐車場あり');
  if (cafe.attributes.cardAccepted) labels.push('カード可');
  return labels.slice(0, 4);
};

export interface AreaVideoProps {
  /** GAラベル・識別用（例: ebisu/work） */
  pageKey: string;
  /** 冒頭に大きく出す見出し（例: 恵比寿で作業向きのカフェ） */
  heading: string;
  areaName: string;
  cafes: Array<Cafe>;
  totalCount: number;
}

export const AreaVideo: React.FC<AreaVideoProps> = ({
  pageKey,
  heading,
  areaName,
  cafes,
  totalCount,
}) => {
  const featured = areaVideoCafes(cafes);
  const durationMs = areaVideoDurationMs(featured.length);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const viewedKeyRef = useRef<string | null>(null);
  const completedRef = useRef(false);

  // 動画表示（ページごとに1回）
  useEffect(() => {
    if (featured.length === 0 || viewedKeyRef.current === pageKey) return;
    viewedKeyRef.current = pageKey;
    gtag.event({
      action: 'area_video_view',
      category: 'ShortVideo',
      label: pageKey,
    });
  }, [featured.length, pageKey]);

  const play = useCallback(
    (trigger: 'autoplay' | 'manual' = 'manual') => {
      if (elapsedRef.current >= durationMs) {
        elapsedRef.current = 0;
        completedRef.current = false;
        setElapsed(0);
      }
      gtag.event({
        action: 'area_video_play',
        category: 'ShortVideo',
        label: `${trigger}: ${pageKey}`,
      });
      setPlaying(true);
    },
    [durationMs, pageKey],
  );
  const pause = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((current) => {
        const next = current + 100;
        if (next >= durationMs) {
          window.clearInterval(timer);
          elapsedRef.current = durationMs;
          setPlaying(false);
          return durationMs;
        }
        elapsedRef.current = next;
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [durationMs, playing]);

  // 自動再生はモーション低減設定を尊重する。音声はない。
  useEffect(() => {
    if (featured.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => play('autoplay'), 0);
    return () => window.clearTimeout(timer);
    // ページ遷移時のみ自動再生する
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey]);

  // 再生完了（1回の再生につき1回）
  useEffect(() => {
    if (elapsed < durationMs || completedRef.current) return;
    completedRef.current = true;
    gtag.event({
      action: 'area_video_complete',
      category: 'ShortVideo',
      label: pageKey,
    });
  }, [durationMs, elapsed, pageKey]);

  if (featured.length === 0) return null;

  const scene = areaVideoSceneAt(elapsed, featured.length);
  const finished = elapsed >= durationMs;
  const sceneCount = featured.length + 2;
  const sceneStart = (index: number): number => {
    if (index === 0) return 0;
    if (index <= featured.length) return AREA_VIDEO_INTRO_MS + (index - 1) * AREA_VIDEO_CAFE_MS;
    return AREA_VIDEO_INTRO_MS + featured.length * AREA_VIDEO_CAFE_MS;
  };
  const sceneEnd = (index: number): number =>
    index + 1 < sceneCount ? sceneStart(index + 1) : durationMs;

  const photoLayer = (cafe: Cafe, sceneIndex: number) => {
    const gradient = !cafe.imageUrl
      ? GRADIENTS.sage
      : cafe.imageUrl.startsWith('gradient:')
        ? (GRADIENTS[cafe.imageUrl.slice('gradient:'.length)] ?? GRADIENTS.sage)
        : null;
    // Ken Burns: そのシーンの間だけゆっくり拡大・移動
    const local = Math.max(
      0,
      Math.min(1, (elapsed - sceneStart(sceneIndex)) / AREA_VIDEO_CAFE_MS),
    );
    const scale = 1 + local * 0.1;
    const translateX = -local * 2;
    return (
      <>
        <div
          className='absolute inset-0 bg-cover bg-center will-change-transform'
          style={
            gradient
              ? { backgroundImage: gradient, transform: `scale(${scale}) translateX(${translateX}%)` }
              : {
                  backgroundImage: `url(${cafe.imageUrl})`,
                  transform: `scale(${scale}) translateX(${translateX}%)`,
                }
          }
          aria-hidden='true'
        />
        {!gradient ? (
          <span className='absolute right-3 top-10 rounded bg-black/55 px-2 py-0.5 text-[11px] text-white backdrop-blur-sm'>
            【画像提供：ホットペッパー グルメ】
          </span>
        ) : null}
      </>
    );
  };

  return (
    <div
      className='relative aspect-[16/9] overflow-hidden rounded-3xl bg-brand-strong shadow-md sm:aspect-[21/9]'
      role='img'
      aria-label={`${heading}の紹介動画`}
    >
      {/* 冒頭2秒: エリア名＋条件を大きく（背景は1店目の写真） */}
      <div
        className='absolute inset-0 transition-opacity duration-500'
        style={{ opacity: scene === 0 ? 1 : 0 }}
        aria-hidden={scene !== 0}
      >
        {photoLayer(featured[0], 1)}
        <div className='absolute inset-0 bg-black/45' aria-hidden='true' />
        <div className='absolute inset-0 flex flex-col items-center justify-center p-6 pb-16 text-center text-white'>
          <p className='text-xs font-bold tracking-widest text-white/85'>{areaName}のカフェ探し</p>
          <p className='mt-2 text-3xl font-bold leading-tight sm:text-5xl'>{heading}</p>
          {totalCount > 0 ? (
            <p className='mt-3 text-sm font-bold text-white/90'>現在{totalCount}件掲載</p>
          ) : null}
        </div>
      </div>

      {/* 店舗シーン: 1店5秒 */}
      {featured.map((cafe, index) => {
        const sceneIndex = index + 1;
        const active = scene === sceneIndex;
        return (
          <div
            key={cafe.id}
            className='absolute inset-0 transition-opacity duration-500'
            style={{ opacity: active ? 1 : 0, pointerEvents: active ? 'auto' : 'none' }}
            aria-hidden={!active}
          >
            {photoLayer(cafe, sceneIndex)}
            <div
              className='absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent'
              aria-hidden='true'
            />
            <div className='absolute inset-x-0 bottom-0 p-5 pb-16 text-white sm:p-7 sm:pb-16'>
              <p className='text-xs font-bold tracking-widest text-white/85'>
                {index + 1} / {featured.length}
                {cafe.genreLabel ? `　${cafe.genreLabel}` : ''}
              </p>
              <p className='mt-1 text-2xl font-bold leading-tight sm:text-4xl'>{cafe.name}</p>
              <p className='mt-1 text-sm text-white/85'>
                {cafe.areaLabel}
                {cafe.stationName ? `・${cafe.stationName}駅` : ''}
                {cafe.budgetLabel ? `　${cafe.budgetLabel}` : ''}
              </p>
              {attributeLabels(cafe).length > 0 ? (
                <ul className='mt-3 flex flex-wrap gap-2'>
                  {attributeLabels(cafe).map((label) => (
                    <li
                      key={label}
                      className='rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-strong'
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              ) : null}
              <Link
                href={`/cafe/${cafe.id}`}
                className='mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-strong shadow-sm transition hover:bg-brand-soft'
                tabIndex={active ? 0 : -1}
              >
                この店を見る
              </Link>
            </div>
          </div>
        );
      })}

      {/* 締め: 一覧への誘導（提供画像なし） */}
      <div
        className='absolute inset-0 flex flex-col items-center justify-center bg-brand-strong p-6 pb-16 text-center text-white transition-opacity duration-500'
        style={{
          opacity: scene === featured.length + 1 ? 1 : 0,
          pointerEvents: scene === featured.length + 1 ? 'auto' : 'none',
        }}
        aria-hidden={scene !== featured.length + 1}
      >
        <p className='text-xs font-bold tracking-widest text-white/75'>Cafe Shares</p>
        <p className='mt-2 text-2xl font-bold leading-tight sm:text-4xl'>{heading}</p>
        <p className='mt-3 max-w-md text-sm text-white/85'>
          {totalCount > 0 ? `現在${totalCount}件掲載。` : ''}
          下の一覧から、営業中や条件で絞り込んで探せます。
        </p>
      </div>

      {/* 制作表示（動画全体が提供情報と誤認されないため常時表示） */}
      <span className='absolute left-3 top-3 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm'>
        Cafe Shares 紹介動画
      </span>

      {/* 操作・進捗 */}
      <div className='absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 p-3'>
        <button
          type='button'
          onClick={playing ? pause : () => play('manual')}
          aria-label={finished ? 'もう一度再生' : playing ? '一時停止' : '再生'}
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/75'
        >
          {playing ? (
            <svg className='h-4 w-4' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
              <rect x='5' y='4' width='5' height='16' rx='1' />
              <rect x='14' y='4' width='5' height='16' rx='1' />
            </svg>
          ) : (
            <svg className='ml-0.5 h-4 w-4' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
              <path d='M7 4.5v15l13-7.5-13-7.5Z' />
            </svg>
          )}
        </button>
        <div className='flex flex-1 gap-1.5' aria-hidden='true'>
          {Array.from({ length: sceneCount }, (_, index) => {
            const fill = Math.max(
              0,
              Math.min(1, (elapsed - sceneStart(index)) / (sceneEnd(index) - sceneStart(index))),
            );
            return (
              <span key={index} className='h-1 flex-1 overflow-hidden rounded-full bg-white/35'>
                <span className='block h-full rounded-full bg-white' style={{ width: `${fill * 100}%` }} />
              </span>
            );
          })}
        </div>
        <span className='shrink-0 text-xs font-medium text-white/90'>
          {Math.floor(elapsed / 1000)} / {Math.round(durationMs / 1000)}秒
        </span>
      </div>
    </div>
  );
};
