import {
  sceneIndexAt,
  SHORT_VIDEO_DURATION_MS,
} from '../src/components/CafeShortVideo';

describe('短尺紹介動画のシーン判定', () => {
  it('15秒で3シーンに切り替わる', () => {
    expect(SHORT_VIDEO_DURATION_MS).toBe(15_000);
    expect(sceneIndexAt(0)).toBe(0);
    expect(sceneIndexAt(4_999)).toBe(0);
    expect(sceneIndexAt(5_000)).toBe(1);
    expect(sceneIndexAt(9_999)).toBe(1);
    expect(sceneIndexAt(10_000)).toBe(2);
    expect(sceneIndexAt(15_000)).toBe(2);
  });
});
