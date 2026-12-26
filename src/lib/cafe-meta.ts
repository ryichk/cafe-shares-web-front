import type { Cafe } from './cafes/types';

/**
 * 店舗詳細のtitle/description。
 * 店名クエリで見つけてもらうため店名を先頭に置き、エリア・駅・条件を
 * すぐ後ろに出して、検索結果で「どこで何ができる店か」が分かる形にする。
 * 属性が不明（null）・不可（false）の条件は出さない。
 */
export const cafeAttributeLabels = (cafe: Cafe): Array<string> => {
  const labels: Array<string> = [];
  if (cafe.attributes.wifi) labels.push('Wi-Fi');
  if (cafe.attributes.nonSmoking) labels.push('禁煙');
  if (cafe.attributes.privateRoom) labels.push('個室');
  if (cafe.attributes.petAllowed) labels.push('ペット可');
  return labels;
};

export const cafeDetailTitle = (cafe: Cafe): string => {
  const place = cafe.areaLabel ? `（${cafe.areaLabel}）` : '';
  const attributes = cafeAttributeLabels(cafe);
  const condition = attributes.length > 0 ? `｜${attributes.join('・')}のカフェ` : '';
  return `${cafe.name}${place}${condition} | Cafe Shares`;
};

export const cafeDetailDescription = (cafe: Cafe): string => {
  const placeParts = [
    cafe.areaLabel,
    cafe.stationName ? `${cafe.stationName}駅` : '',
  ].filter(Boolean);
  const attributes = cafeAttributeLabels(cafe);
  const head = placeParts.length > 0 ? `${cafe.name}（${placeParts.join('・')}）` : cafe.name;
  const condition =
    attributes.length > 0 ? `${attributes.join('・')}に対応したカフェです。` : 'カフェです。';
  const budget = cafe.budgetLabel ? `予算の目安は${cafe.budgetLabel}。` : '';
  const catchCopy = cafe.catchCopy ? `${cafe.catchCopy}` : '';
  return `${head}は${condition}${budget}営業時間・住所・予約情報はこちら。${catchCopy}`.trim();
};
