import type { APIRoute } from 'astro';
import { info } from '../lib/data';
import { getMenu } from '../lib/menu';

const { sections, options, decafPrice, formatPrice } = getMenu('ko');

const lines: string[] = [
  '# 마켓메이 (market may)',
  '',
  '> 구미 금오산 공원로에 자리한 로스터리 카페. 직접 로스팅한 원두로 커피를 내리고, 빵과 브런치를 즐길 수 있습니다. 원두와 드립백도 판매합니다.',
  '',
  '## 기본 정보',
  '',
  `- 이름: ${info.localName} (${info.name})`,
  `- 주소: ${info.address}`,
  `- 전화: ${info.phone}`,
  `- 영업시간: ${info.hours.weekday}`,
  `- 휴무: ${info.hours.closed}`,
  '- 브런치 주문: 오후 3시(15:00)까지',
  '- 주차: 가능 (매장 앞 무료 주차 6대, 만차 시 금오산 제2·제3주차장 이용)',
  '- 와이파이: 있음',
  '- 반려동물: 외부 좌석 한정 동반 가능 (실내 출입 불가)',
  `- 시즌 메뉴: ${info.seasonal.join(', ')}`,
  `- Instagram: ${info.instagram}`,
  `- 네이버 지도: ${info.naverPlace}`,
  `- 카카오맵: ${info.kakaoMap.directionsUrl}`,
  `- 구글 지도: ${info.googleMaps}`,
  '',
  '## 페이지',
  '',
  '- [홈](https://marketmay.com/): 마켓메이 공식 홈페이지 (매장 정보·위치·FAQ)',
  '- [로스터리](https://marketmay.com/roastery/): 직접 로스팅한 원두·드립백 소개와 구매 안내, 보관·추출 FAQ',
  '- [메뉴(한국어)](https://marketmay.com/menu/): 커피·음료·브런치·원두·드립백 메뉴와 가격',
  '- [Menu (English)](https://marketmay.com/menu/en/): English menu and prices',
  '- [사이트맵](https://marketmay.com/sitemap.xml): 전체 페이지 목록',
  '- [llms.txt](https://marketmay.com/llms.txt): 이 문서',
  '',
  '## 메뉴 (한국어, 가격 단위: 원)',
  '',
];

for (const section of sections) {
  lines.push(`### ${section.name}`, '');
  if (section.note) lines.push(`- 안내: ${section.note}`);
  for (const item of section.items) {
    lines.push(`- ${item.name}: ${formatPrice(item.price)}${item.detail ? ` — ${item.detail}` : ''}`);
  }
  if (section.id === 'coffee' && decafPrice !== undefined) {
    lines.push(`- 모든 커피 디카페인 변경: ${decafPrice === 0 ? '무료' : '+' + formatPrice(decafPrice)}`);
  }
  lines.push('');
}

if (options.length > 0) {
  lines.push('### 커피 추가 옵션', '');
  for (const option of options) {
    const price = option.price === 0 ? '무료' : option.refill ? formatPrice(option.price) : '+' + formatPrice(option.price);
    lines.push(`- ${option.name}: ${price}${option.detail ? ` — ${option.detail}` : ''}`);
  }
  lines.push('');
}

lines.push('## 자주 묻는 질문', '');
for (const item of info.faq) {
  lines.push(`### ${item.q}`, '', item.a, '');
}

lines.push('> 가격은 사전 공지 없이 변동될 수 있습니다.');

export const GET: APIRoute = () =>
  new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
