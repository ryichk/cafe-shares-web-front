import {
  areaVideoDurationMs,
  areaVideoSceneAt,
} from '../src/components/AreaVideo';

describe('エリア紹介動画のシーン判定', () => {
  it('冒頭2秒＋5店×5秒＋締め3秒で30秒になる', () => {
    expect(areaVideoDurationMs(5)).toBe(30_000);
    expect(areaVideoSceneAt(0, 5)).toBe(0);
    expect(areaVideoSceneAt(1_999, 5)).toBe(0);
    expect(areaVideoSceneAt(2_000, 5)).toBe(1);
    expect(areaVideoSceneAt(6_999, 5)).toBe(1);
    expect(areaVideoSceneAt(7_000, 5)).toBe(2);
    expect(areaVideoSceneAt(26_999, 5)).toBe(5);
    expect(areaVideoSceneAt(27_000, 5)).toBe(6);
    expect(areaVideoSceneAt(30_000, 5)).toBe(6);
  });

  it('店舗が少ない場合は尺が短くなり、上限は5店', () => {
    expect(areaVideoDurationMs(1)).toBe(10_000);
    expect(areaVideoDurationMs(10)).toBe(30_000);
    expect(areaVideoSceneAt(7_000, 1)).toBe(2);
  });
});
