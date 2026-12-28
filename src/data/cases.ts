// 시공 사례 — 현장마다 하나씩 더한다(2026-12-28 대표님 「홈페이지에 시공사례 카테고리를 신설」).
// 「직접 시공」이라고 쓰지 않는다. 글과 사진 설명은 발행한 블로그 글과 같은 낱말을 쓴다.
export type Case = {
  slug: string; title: string; place: string; ym: string; short: string; intro: string[]; blog?: string;
  model?: { src: string; poster: string; note: string };
  drawings: { src: string; cap: string; text: string; w: number; h: number }[];
  photos: { src: string; cap: string }[];
};
const dir = '/img/case/cheolsan-stair-opening';

export const cases: Case[] = [
  {
    slug: 'cheolsan-stair-opening',
    title: '내부계단 설치를 위한 슬래브 H형강(H빔) 보강공사',
    place: '광명시 철산동',
    ym: '2026.12',
    short: '지상 1층 슬래브 개구부 양측에 보강H형강(H빔) 총 4개소 신설. 보강 전후를 3D로 볼 수 있습니다.',
    intro: [
      '지상 1층 바닥 슬래브에 개구부를 내고 지하 1층으로 연결되는 내부계단을 신설하는 대수선 현장입니다. 구조설계에 따라 지상 1층과 지하 1층 슬래브 하부에 보강H형강(H빔)을 각 2개소, 총 4개소 신설하였습니다.',
      '슬래브 철거는 원청사에서 시행하였고, 수민이앤씨는 구조보강 물량 및 치수 검토, 자재 발주, 공정 관리를 담당하였습니다.',
    ],
    blog: 'https://blog.naver.com/suminenc/224524035983',
    model: {
      src: '/3d/cheolsan-stair-opening/',
      poster: `${dir}/3d-compare.webp`,
      note: '구조도면과 발주도면의 치수로 작성한 설명용 3D입니다. 지하 2층 층고와 기존 RC보 춤, 이음부 위치는 추정값입니다.',
    },
    drawings: [
      { src: `${dir}/draw-plan.webp`, cap: '보강평면도와 보강개념도', text: '보강H형강(H빔)은 계단 개구부 양측에 배치하였습니다.', w: 1600, h: 2088 },
      { src: `${dir}/draw-splice.webp`, cap: '이음부 상세도', text: '반입과 거치를 고려하여 1개소당 3본으로 분할하고, 웨브 이음판과 고장력볼트로 체결하였습니다.', w: 1600, h: 571 },
      { src: `${dir}/draw-skew.webp`, cap: '사선 접합부 상세도', text: 'SB2A의 한쪽 단부는 기존 RC보와 28.6° 사선으로 접합됩니다. 엔드플레이트 폭을 430mm에서 480mm로 변경하였습니다.', w: 1600, h: 571 },
      { src: `${dir}/draw-endplate.webp`, cap: '엔드플레이트 및 케미컬앵커 상세도', text: 'H형강(H빔)의 간섭으로 인해 앵커 간격을 조정하고, 건축사 확인을 받은 후 제작도면에 반영하였습니다.', w: 1600, h: 571 },
    ],
    photos: [
      { src: `${dir}/p01.webp`, cap: '지하 2층 작업 전' },
      { src: `${dir}/p02.webp`, cap: '지하 1층 작업 전' },
      { src: `${dir}/p03.webp`, cap: '지상 1층 슬래브 개구부' },
      { src: `${dir}/p08.webp`, cap: '지하 2층 거치 완료' },
      { src: `${dir}/p11.webp`, cap: '지하 1층 거치 완료' },
      { src: `${dir}/p17.webp`, cap: '에폭시 씰링' },
      { src: `${dir}/p21.webp`, cap: '지하 2층 보강 완료' },
      { src: `${dir}/p23.webp`, cap: '지하 1층 보강 완료' },
    ],
  },
];
