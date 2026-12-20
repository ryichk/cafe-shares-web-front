import { shareText, shareUrls } from '../src/components/ShareButtons';

describe('shareText', () => {
  it('店名とエリアを含む', () => {
    expect(shareText('カフェA', '渋谷')).toBe('カフェA（渋谷）| Cafe Shares');
  });

  it('エリアが空なら店名のみ', () => {
    expect(shareText('カフェA', '')).toBe('カフェA | Cafe Shares');
  });
});

describe('shareUrls', () => {
  it('XとLINEの共有URLをエンコードして作る', () => {
    const urls = shareUrls('カフェ A&B', '渋谷', 'https://cafe-shares.com/cafe/J1');
    expect(urls.x).toContain('https://twitter.com/intent/tweet?text=');
    expect(urls.x).toContain(encodeURIComponent('カフェ A&B（渋谷）| Cafe Shares'));
    expect(urls.x).toContain(encodeURIComponent('https://cafe-shares.com/cafe/J1'));
    expect(urls.line).toContain('https://social-plugins.line.me/lineit/share?url=');
    expect(urls.line).toContain(encodeURIComponent('https://cafe-shares.com/cafe/J1'));
  });
});
