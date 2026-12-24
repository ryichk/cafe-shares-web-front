import Image from 'next/image';
import Link from 'next/link';

import cafeSharesImgForDarkMode from '../../assets/images/cafe-shares-for-dark.png';
import hotpepperImg from '../../assets/images/hotpepper-s.gif';
import { areaPagePath, areaPages } from '../../data/areaPages';

/**
 * フッター。データ提供元のクレジット表示はここに集約する
 * （検索結果・詳細ページの本文中には置かない）。
 */
export const Footer: React.FC = () => (
  <footer className='mt-16 bg-[#2f5d46] text-[#f4f1de] dark:bg-[#1b2a21]'>
    <div className='mx-auto max-w-6xl px-4 py-10'>
      <div className='flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <Link href='/' aria-label='Cafe Shares トップ' className='block w-44'>
            <Image src={cafeSharesImgForDarkMode} alt='Cafe Shares' />
          </Link>
          <p className='mt-3 max-w-sm text-sm leading-relaxed text-[#f4f1de]/80'>
            エリアと条件で、目的に合うカフェを探せる検索サイトです。
          </p>
        </div>
        <div className='space-y-3 text-sm'>
          <p className='flex items-center gap-2'>
            <span className='inline-block rounded bg-white px-1.5 py-1'>
              {/* リクルートWEBサービス指定のクレジット（公式バナーへのリンク） */}
              <a href='http://webservice.recruit.co.jp/'>
                <Image
                  src={hotpepperImg}
                  alt='ホットペッパーグルメ Webサービス'
                  title='ホットペッパーグルメ Webサービス'
                />
              </a>
            </span>
          </p>
          <p className='text-xs leading-relaxed text-[#f4f1de]/70'>
            当サイトはアフィリエイト広告を利用しています。
            <br />
            店舗画像【画像提供：ホットペッパー グルメ】
            <br />
            店舗情報はデータ提供元の表示に基づきます。
            <br />
            営業時間・空席状況等は店舗へご確認ください。
          </p>
        </div>
      </div>
      <div className='mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-[#f4f1de]/80'>
        <p>
          © {new Date().getFullYear()}{' '}
          <a
            href='https://github.com/ryichk'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-[#f4f1de] underline-offset-4 hover:underline'
          >
            ryichk
          </a>
        </p>
        <span className='flex gap-4'>
          <Link href='/guide' className='underline-offset-4 hover:underline'>
            カフェ選びガイド
          </Link>
          <Link href='/privacy' className='underline-offset-4 hover:underline'>
            プライバシーポリシー
          </Link>
          <Link href='/' className='underline-offset-4 hover:underline'>
            カフェを探す
          </Link>
        </span>
      </div>
      <nav aria-label='エリア別カフェ一覧' className='mt-6 border-t border-white/15 pt-5'>
        <p className='text-sm font-bold text-[#f4f1de]'>エリアから探す</p>
        <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#f4f1de]/80'>
          {areaPages.map((area) => (
            <li key={area.slug}>
              <Link href={areaPagePath(area)} className='underline-offset-4 hover:underline'>
                {area.name}のカフェ
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);
