import React, { useCallback, useEffect, useRef, useState } from 'react';

import type { Cafe } from '../lib/cafes/types';
import * as gtag from '../lib/gtag';

/**
 * 店舗詳細の短尺紹介動画。
 *
 * - 動画ファイルは生成・保存せず、APIから都度取得した店舗写真1枚と
 *   店舗情報テキストをクライアント側でアニメーション表示する。
 *   （規約のDB複製保存禁止・最新情報表示と、生成コストを避けるため）
 * - リクルートWEBサービス回答（2026-12-23）に基づき、提供画像が
 *   表示される箇所にのみクレジットを表示し、動画全体が
 *   リクルート提供情報と誤認されない形にする（Cafe Shares制作表示）。
 */

export const SHORT_VIDEO_DURATION_MS = 15_000;
/** シーン境界（ms）: 写真+店名 / 写真+キャッチ・属性 / 情報カード */
export const SHORT_VIDEO_SCENE_BOUNDARIES_MS = [0, 5_000, 10_000, SHORT_VIDEO_DURATION_MS];

export const sceneIndexAt = (elapsedMs: number): number => {
  if (elapsedMs < SHORT_VIDEO_SCENE_BOUNDARIES_MS[1]) return 0;
  if (elapsedMs < SHORT_VIDEO_SCENE_BOUNDARIES_MS[2]) return 1;
  return 2;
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

export const CafeShortVideo: React.FC<{ cafe: Cafe }> = ({ cafe }) => {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const viewedCafeIdRef = useRef<string | null>(null);
  const completedRef = useRef(false);

  // 動画表示（店舗ごとに1回）
  useEffect(() => {
    if (viewedCafeIdRef.current === cafe.id) return;
    viewedCafeIdRef.current = cafe.id;
    gtag.event({
      action: 'short_video_view',
      category: 'ShortVideo',
      label: `${cafe.id}: ${cafe.name}`,
    });
  }, [cafe.id, cafe.name]);

  const play = useCallback(
    (trigger: 'autoplay' | 'manual' = 'manual') => {
      if (elapsedRef.current >= SHORT_VIDEO_DURATION_MS) {
        elapsedRef.current = 0;
        completedRef.current = false;
        setElapsed(0);
      }
      gtag.event({
        action: 'short_video_play',
        category: 'ShortVideo',
        label: `${trigger}: ${cafe.id}: ${cafe.name}`,
      });
      setPlaying(true);
    },
    [cafe.id, cafe.name],
  );
  const pause = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((current) => {
        const next = current + 100;
        if (next >= SHORT_VIDEO_DURATION_MS) {
          window.clearInterval(timer);
          elapsedRef.current = SHORT_VIDEO_DURATION_MS;
          setPlaying(false);
          return SHORT_VIDEO_DURATION_MS;
        }
        elapsedRef.current = next;
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  // 自動再生はモーション低減設定を尊重する。音声はない。
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => play('autoplay'), 0);
    return () => window.clearTimeout(timer);
  }, [play]);

  // 再生完了（1回の再生につき1回）
  useEffect(() => {
    if (elapsed < SHORT_VIDEO_DURATION_MS || completedRef.current) return;
    completedRef.current = true;
    gtag.event({
      action: 'short_video_complete',
      category: 'ShortVideo',
      label: `${cafe.id}: ${cafe.name}`,
    });
  }, [cafe.id, cafe.name, elapsed]);

  const scene = sceneIndexAt(elapsed);
  const progress = Math.min(1, elapsed / SHORT_VIDEO_DURATION_MS);
  const finished = elapsed >= SHORT_VIDEO_DURATION_MS;
  const gradient = !cafe.imageUrl
    ? GRADIENTS.sage
    : cafe.imageUrl.startsWith('gradient:')
      ? (GRADIENTS[cafe.imageUrl.slice('gradient:'.length)] ?? GRADIENTS.sage)
      : null;
  const isProvidedPhoto = !gradient;
  // Ken Burns: 15秒でゆっくり拡大・移動（1枚でも動きが成立する）
  const scale = 1 + progress * 0.12;
  const translateX = -progress * 2;

  const photoLayer = (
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
  );

  const credit = isProvidedPhoto ? (
    <span className='absolute right-3 top-10 rounded bg-black/55 px-2 py-0.5 text-[11px] text-white backdrop-blur-sm'>
      【画像提供：ホットペッパー グルメ】
    </span>
  ) : null;

  return (
    <div
      className='group relative mt-4 aspect-[16/9] overflow-hidden rounded-3xl bg-brand-strong shadow-md'
      role='img'
      aria-label={`${cafe.name}の短尺紹介動画`}
    >
      {/* シーン1・2: 提供写真＋テキスト */}
      <div
        className='absolute inset-0 transition-opacity duration-700'
        style={{ opacity: scene < 2 ? 1 : 0 }}
        aria-hidden={scene >= 2}
      >
        {photoLayer}
        <div className='absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent' aria-hidden='true' />
        {credit}
        <div className='absolute inset-x-0 bottom-0 p-5 pb-16 text-white sm:p-7 sm:pb-16'>
          {scene === 0 ? (
            <>
              {cafe.genreLabel ? <p className='text-xs font-bold tracking-widest text-white/85'>{cafe.genreLabel}</p> : null}
              <p className='mt-1 text-2xl font-bold leading-tight sm:text-4xl'>{cafe.name}</p>
              <p className='mt-1 text-sm text-white/85'>
                {cafe.areaLabel}
                {cafe.stationName ? `・${cafe.stationName}駅` : ''}
              </p>
            </>
          ) : (
            <>
              {cafe.catchCopy ? (
                <p className='max-w-xl text-lg font-bold leading-snug sm:text-2xl'>{cafe.catchCopy}</p>
              ) : (
                <p className='text-lg font-bold sm:text-2xl'>{cafe.name}</p>
              )}
              {attributeLabels(cafe).length > 0 ? (
                <ul className='mt-3 flex flex-wrap gap-2'>
                  {attributeLabels(cafe).map((label) => (
                    <li key={label} className='rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-strong'>
                      {label}
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </div>
      </div>

      {/* シーン3: Cafe Shares制作の情報カード（提供画像は小さく表示しクレジット付き） */}
      <div
        className='absolute inset-0 flex items-center gap-5 bg-brand-strong p-5 pb-16 text-white transition-opacity duration-700 sm:p-8 sm:pb-16'
        style={{ opacity: scene === 2 ? 1 : 0, pointerEvents: scene === 2 ? 'auto' : 'none' }}
        aria-hidden={scene !== 2}
      >
        <div className='relative hidden h-full w-2/5 shrink-0 overflow-hidden rounded-2xl sm:block'>
          {photoLayer}
          {credit}
        </div>
        <div className='min-w-0'>
          <p className='text-xs font-bold tracking-widest text-white/75'>Cafe Shares</p>
          <p className='mt-1 text-xl font-bold leading-tight sm:text-3xl'>{cafe.name}</p>
          <dl className='mt-4 space-y-1.5 text-sm sm:text-base'>
            {cafe.budgetLabel ? (
              <div className='flex gap-3'><dt className='w-20 shrink-0 text-white/75'>予算</dt><dd className='font-bold'>{cafe.budgetLabel}</dd></div>
            ) : null}
            {cafe.openingHours ? (
              <div className='flex gap-3'><dt className='w-20 shrink-0 text-white/75'>営業時間</dt><dd className='min-w-0 break-words'>{cafe.openingHours}</dd></div>
            ) : null}
            <div className='flex gap-3'>
              <dt className='w-20 shrink-0 text-white/75'>アクセス</dt>
              <dd>{cafe.areaLabel}{cafe.stationName ? `・${cafe.stationName}駅` : ''}</dd>
            </div>
          </dl>
          <p className='mt-4 text-xs text-white/75'>最新の情報は店舗ページでご確認ください。</p>
        </div>
      </div>

      {/* 制作表示（動画全体が提供情報と誤認されないため常時表示） */}
      <span className='absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm'>
        Cafe Shares 紹介動画
      </span>

      {/* 操作・進捗 */}
      <div className='absolute inset-x-0 bottom-0 flex items-center gap-3 p-3'>
        <button
          type='button'
          onClick={playing ? pause : () => play('manual')}
          aria-label={finished ? 'もう一度再生' : playing ? '一時停止' : '再生'}
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/75'
        >
          {playing ? (
            <svg className='h-4 w-4' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><rect x='5' y='4' width='5' height='16' rx='1' /><rect x='14' y='4' width='5' height='16' rx='1' /></svg>
          ) : (
            <svg className='ml-0.5 h-4 w-4' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M7 4.5v15l13-7.5-13-7.5Z' /></svg>
          )}
        </button>
        <div className='flex flex-1 gap-1.5' aria-hidden='true'>
          {[0, 1, 2].map((index) => {
            const start = SHORT_VIDEO_SCENE_BOUNDARIES_MS[index];
            const end = SHORT_VIDEO_SCENE_BOUNDARIES_MS[index + 1];
            const fill = Math.max(0, Math.min(1, (elapsed - start) / (end - start)));
            return (
              <span key={index} className='h-1 flex-1 overflow-hidden rounded-full bg-white/35'>
                <span className='block h-full rounded-full bg-white' style={{ width: `${fill * 100}%` }} />
              </span>
            );
          })}
        </div>
        <span className='shrink-0 text-xs font-medium text-white/90'>
          {Math.floor(elapsed / 1000)} / 15秒
        </span>
      </div>
    </div>
  );
};
