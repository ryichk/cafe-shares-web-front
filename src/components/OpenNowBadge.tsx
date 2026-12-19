import React, { useEffect, useState } from 'react';

import { currentOpenStatus, type OpenStatus } from '../lib/open-now';

/**
 * 「営業中／営業時間外」バッジ。
 * SSR結果はCDNキャッシュ（s-maxage=300）で時刻がずれるため、
 * 判定はクライアント側で日本時間の現在時刻を使って行い、1分ごとに更新する。
 * 判定できない店舗では何も表示しない。
 */
export const OpenNowBadge: React.FC<{
  openingHours: string;
  closedDays: string;
  size?: 'sm' | 'md';
}> = ({ openingHours, closedDays, size = 'sm' }) => {
  const [status, setStatus] = useState<OpenStatus>(null);

  useEffect(() => {
    const update = () => setStatus(currentOpenStatus(openingHours, closedDays));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [openingHours, closedDays]);

  if (!status) return null;
  const isOpen = status === 'open';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold ${
        isOpen ? 'bg-brand-strong text-on-brand' : 'bg-surface-muted text-muted'
      } ${size === 'md' ? 'px-3 py-1 text-sm' : 'px-2.5 py-0.5 text-xs'}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isOpen ? 'bg-emerald-300' : 'bg-muted'}`}
        aria-hidden='true'
      />
      {isOpen ? '営業中' : '営業時間外'}
    </span>
  );
};
