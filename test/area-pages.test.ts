import '@jest/globals';
import { readFileSync } from 'fs';
import { join } from 'path';

import {
  areaConditions,
  areaPagePath,
  areaPages,
  areaSearchParams,
  getAreaCondition,
  getAreaPage,
  serializeAreaCondition,
  shouldNoindexConditionPage,
  sitemapPaths,
  thinConditionPagePaths,
} from '../src/data/areaPages';
import { areaGuidePath, areaGuides, getAreaGuide } from '../src/data/areaGuides';

describe('areaPages', () => {
  test('slugが重複していない', () => {
    const slugs = areaPages.map((area) => area.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const conditionSlugs = areaConditions.map((condition) => condition.slug);
    expect(new Set(conditionSlugs).size).toBe(conditionSlugs.length);
  });

  test('全エリアに紹介文とキーワードがある', () => {
    for (const area of areaPages) {
      expect(area.intro.length).toBeGreaterThan(30);
      expect(area.keyword).not.toBe('');
    }
  });

  test('エリア検索条件はキーワードと都道府県コードを持つ', () => {
    const ebisu = getAreaPage('ebisu');
    expect(ebisu).toBeDefined();
    const params = areaSearchParams(ebisu!);
    expect(params.keyword).toBe('恵比寿');
    expect(params.areaCode).toBe('Z011');
    expect(params.wifi).toBe(false);
  });

  test('条件ページは対応フラグだけが立つ', () => {
    const ebisu = getAreaPage('ebisu')!;
    const wifi = getAreaCondition('wifi')!;
    const params = areaSearchParams(ebisu, wifi);
    expect(params.wifi).toBe(true);
    expect(params.privateRoom).toBe(false);
    expect(params.nonSmoking).toBe(false);
    expect(params.petAllowed).toBe(false);
  });

  test('作業向きはWi-Fiと禁煙の複合条件', () => {
    const ebisu = getAreaPage('ebisu')!;
    const params = areaSearchParams(ebisu, getAreaCondition('work'));
    expect(params.wifi).toBe(true);
    expect(params.nonSmoking).toBe(true);
    expect(params.privateRoom).toBe(false);
    expect(params.petAllowed).toBe(false);
  });

  test('条件定義はSSR propsとしてJSON化しても欠けない', () => {
    for (const condition of areaConditions) {
      const serialized = serializeAreaCondition(condition);
      expect(JSON.parse(JSON.stringify(serialized))).toEqual(serialized);
      expect(serialized).not.toHaveProperty('description');
      // 表示側はslugから定義を引き直して説明文を使う
      expect(getAreaCondition(serialized.slug)?.description('恵比寿')).toContain('恵比寿');
    }
  });

  test('不明なslugはundefined', () => {
    expect(getAreaPage('unknown')).toBeUndefined();
    expect(getAreaCondition('unknown')).toBeUndefined();
  });

  test('パス生成', () => {
    const ebisu = getAreaPage('ebisu')!;
    expect(areaPagePath(ebisu)).toBe('/area/ebisu');
    expect(areaPagePath(ebisu, getAreaCondition('wifi'))).toBe('/area/ebisu/wifi');
  });

  test('sitemap.xmlがsitemapPaths()と一致する', () => {
    const xml = readFileSync(join(process.cwd(), 'public/sitemap.xml'), 'utf-8');
    const locs = [...xml.matchAll(/<loc>https:\/\/cafe-shares\.com([^<]*)<\/loc>/g)].map(
      (match) => match[1],
    );
    expect(locs).toEqual(sitemapPaths());
  });

  test('薄い条件ページはsitemapに含まれず、ガイドが含まれる', () => {
    const paths = sitemapPaths();
    for (const thin of thinConditionPagePaths) {
      expect(paths).not.toContain(thin);
    }
    expect(paths).toContain('/guide');
    expect(paths).toContain('/guide/work-cafe');
    expect(paths).toContain('/guide/conditions');
    for (const area of areaPages) {
      expect(paths).toContain(areaGuidePath(area.slug));
    }
  });

  test('全エリアに固有のガイド解説がある', () => {
    expect(Object.keys(areaGuides)).toHaveLength(areaPages.length);
    const scenes = new Set<string>();
    for (const area of areaPages) {
      const guide = getAreaGuide(area.slug);
      expect(guide).toBeDefined();
      expect(guide!.scene.length).toBeGreaterThan(50);
      expect(guide!.timing.length).toBeGreaterThan(30);
      expect(guide!.choose.length).toBeGreaterThan(30);
      scenes.add(guide!.scene);
    }
    // 地名置換だけの量産になっていないこと
    expect(scenes.size).toBe(areaPages.length);
  });

  test('掲載2件以下の条件ページだけnoindex判定になる', () => {
    const pet = getAreaCondition('pet')!;
    expect(shouldNoindexConditionPage(pet, 0, false)).toBe(true);
    expect(shouldNoindexConditionPage(pet, 2, false)).toBe(true);
    expect(shouldNoindexConditionPage(pet, 3, false)).toBe(false);
    expect(shouldNoindexConditionPage(pet, 0, true)).toBe(false);
    expect(shouldNoindexConditionPage(null, 0, false)).toBe(false);
  });
});
