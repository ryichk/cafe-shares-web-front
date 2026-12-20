import { useEffect, useRef, useState } from 'react';

import * as gtag from '../lib/gtag';

type Props = {
  name: string;
  areaLabel: string;
  url: string;
};

export const shareText = (name: string, areaLabel: string) =>
  areaLabel ? `${name}（${areaLabel}）| Cafe Shares` : `${name} | Cafe Shares`;

export const shareUrls = (name: string, areaLabel: string, url: string) => {
  const text = shareText(name, areaLabel);
  return {
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    line: `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  };
};

const buttonClass =
  'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink transition hover:border-brand-strong hover:text-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong';

export const ShareButtons = ({ name, areaLabel, url }: Props) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const urls = shareUrls(name, areaLabel, url);

  const track = (method: string) =>
    gtag.event({ action: 'share', category: 'Share', label: `${method}: ${name}` });

  const copy = async () => {
    track('copy');
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='flex flex-wrap items-center gap-2' aria-label='この店舗をシェア'>
      <span className='text-sm font-medium text-muted'>シェア</span>
      <a
        href={urls.x}
        target='_blank'
        rel='noopener noreferrer'
        className={buttonClass}
        onClick={() => track('x')}
        aria-label={`${name}をXでシェア`}
      >
        X
      </a>
      <a
        href={urls.line}
        target='_blank'
        rel='noopener noreferrer'
        className={buttonClass}
        onClick={() => track('line')}
        aria-label={`${name}をLINEでシェア`}
      >
        LINE
      </a>
      <button type='button' className={buttonClass} onClick={copy}>
        {copied ? 'コピーしました' : 'リンクをコピー'}
      </button>
    </div>
  );
};
