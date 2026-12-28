// 공법 소개 자료 — 한길특수건설 홈페이지(hangil-site/src/pages/method) 글·그림을 발췌하고, 2026-10-31 전문 용어로 다시 씀.
// 홈페이지 공법 페이지와 나중에 카탈로그가 같은 자료를 쓴다.
// 그림은 public/img/method/ (tools/web-images/compress_method_images.py로 줄인 사본)

export type Step = { img: string; cap: string };
export type Block =
  | { type: 'text'; title: string; paras: string[] }
  | { type: 'list'; title: string; items: string[] }
  | { type: 'steps'; title: string; items: Step[]; cols?: 3 | 4; contain?: boolean }
  // compare: 웹에서 두 캡션(a, b)이 번갈아 나오는 그림을 「바꿔 보기」 스위치로 묶음(카탈로그 인쇄는 그대로 격자)
  | { type: 'figures'; title: string; items: Step[]; cols?: number; compare?: { a: string; b: string } }
  | { type: 'dl'; title: string; items: { dt: string; dd?: string[] }[] }
  // video: 유튜브(youtubeId) 또는 홈페이지에 직접 올린 영상(src, poster). cap은 영상 아래 작은 글(출처 등)
  | { type: 'video'; title: string; youtubeId?: string; src?: string; poster?: string; cap?: string };

export type Method = {
  group: 'reinforce' | 'pile';
  slug: string;
  title: string;
  short: string;
  patent?: { no: string; name: string; registered: string; cert: string };
  thumb: string;
  blocks: Block[];
};

export const groups = {
  reinforce: {
    title: '구조보강',
    lead: '철근량 부족, 사용하중 증가, 노후화로 내력이 부족한 보·기둥·슬래브를 강판·H형강(H빔)·탄소섬유로 보강합니다.',
  },
  pile: {
    title: '소구경파일',
    lead: '협소하거나 층고가 낮은 현장에서 소구경 천공 장비로 기존 건물의 기초를 보강하고, 하중을 지지층까지 전달합니다.',
  },
} as const;

const im = (name: string) => `/img/method/${name}.webp`;

export const methods: Method[] = [
  // ───── 구조보강 ─────
  {
    group: 'reinforce',
    slug: 'smart-frp',
    title: '탄소섬유 박리억제공법(ADF)',
    short: 'FRP 스파이크 앵커로 FRP 보강재의 단부 박리를 억제하는 특허 보강공법',
    patent: { no: '제10-1789032호', name: 'FRP 스파이크 앵커용 접착제 조성물 및 이를 이용한 콘크리트 구조물의 보강 공법', registered: '2017-10-17', cert: '/img/patent/10-1789032.webp' },
    thumb: im('construct_1_img04'),
    blocks: [
      // 2026-12-01 수민이앤씨판 ADF 영상(HNC 영상 틀, 2017 한미약품 평택 현장 사진 6단계, 얼굴 가림). 한길 원본엔 ADF 영상이 없었음
      { type: 'video', title: '공법 영상', src: '/video/adf.mp4', poster: '/img/method/adf_video_poster.webp' },
      {
        type: 'text',
        title: '개요',
        paras: [
          '탄소섬유 시트·판을 콘크리트 표면에 붙이는 외부부착 보강은 시공성이 우수하지만, 보강재 단부에서 계면 박리가 먼저 일어나 보강재의 인장강도를 충분히 활용하지 못하는 한계가 있습니다.',
          'ADF(Anti-Debonding Fiber) 공법은 보강재 단부와 중간부에 FRP 스파이크 앵커를 천공·정착해 조기 박리를 억제하고, 취성적인 박리파괴를 연성적인 거동으로 유도하는 특허 공법입니다.',
          '한길특수건설 시절의 이름은 SMART섬유보강공법이며, 같은 특허(제10-1789032호)입니다.',
          '미국콘크리트학회 지침 ACI PRC-440.2-23에는 U형 전단보강재를 섬유앵커로 정착하는 설계·상세 조항이 추가되었습니다. 실제 보강 효과는 재료·배치·정착 상세에 따라 현장마다 구조 검토로 정합니다.',
          '탄소섬유시트(전단·횡구속 보강), 탄소판(휨 보강), 탄소판+탄소섬유시트(휨·전단 동시 보강)의 세 가지 형식으로 적용합니다.',
        ],
      },
      {
        type: 'steps',
        title: '탄소섬유시트',
        contain: true,
        items: [
          { img: im('construct_1_img01'), cap: '섬유시트 시공' },
          { img: im('construct_1_img02'), cap: '천공 후 케미컬앵커 주입' },
          { img: im('construct_1_img03'), cap: '상도레진 도포 및 FRP 스파이크 앵커 부착' },
          { img: im('construct_1_img04'), cap: '작업 완료' },
        ],
      },
      {
        type: 'steps',
        title: '탄소판',
        contain: true,
        items: [
          { img: im('construct_1_img05'), cap: '보강판넬 부착' },
          { img: im('construct_1_img06'), cap: '천공 후 케미컬앵커 주입' },
          { img: im('construct_1_img07'), cap: 'FRP 스파이크 앵커 부착' },
          { img: im('construct_1_img08'), cap: '작업 완료' },
        ],
      },
      {
        type: 'text',
        title: '탄소판 + 탄소섬유시트',
        paras: ['보 하면에는 탄소판으로 휨을, 보 측면에는 탄소섬유시트로 전단을 보강해 부재의 휨·전단 내력을 함께 증진합니다.'],
      },
      {
        type: 'steps',
        title: '탄소판 + 탄소섬유시트 시공 순서',
        contain: true,
        items: [
          { img: im('construct_1_img09'), cap: '보강판넬 부착' },
          { img: im('construct_1_img10'), cap: '천공 후 케미컬앵커 주입' },
          { img: im('construct_1_img11'), cap: 'FRP 스파이크 앵커 부착' },
          { img: im('construct_1_img12'), cap: '휨 보강 완료' },
          { img: im('construct_1_img13'), cap: '섬유시트 시공' },
          { img: im('construct_1_img14'), cap: '천공 후 케미컬앵커 주입' },
          { img: im('construct_1_img15'), cap: '상도레진 도포 및 FRP 스파이크 앵커 부착' },
          { img: im('construct_1_img16'), cap: '전단 보강 완료' },
        ],
      },
    ],
  },
  {
    group: 'reinforce',
    slug: 'steel-plate',
    title: '철판 보강공법',
    short: '강판을 앵커로 고정하고 에폭시를 주입·접착해 보·슬래브의 휨·전단 내력을 증진하는 공법',
    thumb: im('construct_3_img06'),
    blocks: [
      {
        type: 'text',
        title: '공법 개요',
        paras: [
          '철근량 부족, 사용하중 증가, 노후화 등으로 내력이 부족한 보·슬래브의 인장면에 강판을 붙여 휨 내력을, 보 측면에 붙여 전단 내력을 높이고 강성을 증진하는 공법입니다.',
          '강판과 콘크리트 사이에 일정한 주입 간격을 두고 앵커볼트로 고정한 뒤 에폭시 수지를 주입해 일체화합니다. 앵커가 접착을 보조해 강판 단부의 박리를 억제합니다.',
          '강재의 재료 특성이 명확해 보강 설계가 용이하고, 부재 형상에 맞춘 가공과 현장 용접 이음이 가능합니다.',
        ],
      },
      {
        type: 'steps',
        title: '시공 사진',
        cols: 3,
        items: [
          { img: im('construct_3_img01'), cap: '착공 전' },
          { img: im('construct_3_img02'), cap: '현장 가공' },
          { img: im('construct_3_img03'), cap: '강판 압착' },
          { img: im('construct_3_img04'), cap: '강판 용접' },
          { img: im('construct_3_img05'), cap: '에폭시 주입 완료' },
          { img: im('construct_3_img06'), cap: '보강 완료' },
        ],
      },
      {
        type: 'dl',
        title: '시공 순서',
        items: [
          { dt: '1. 바탕 처리', dd: ['콘크리트 표면의 레이턴스와 열화부를 그라인더로 제거하고, 단면 결손부는 에폭시 퍼티로 평탄하게 보수합니다.'] },
          { dt: '2. 강판 가공·표면 처리', dd: ['설계 치수로 절단·천공한 강판의 접착면을 블라스팅해 녹과 이물질을 제거합니다.'] },
          { dt: '3. 앵커 천공·설치', dd: ['철근 탐지기로 기존 철근과 매설물을 확인해 피한 뒤 천공하고 앵커볼트를 설치합니다.'] },
          { dt: '4. 강판 설치', dd: ['스페이서로 주입 간격을 확보하며 강판을 압착·고정하고, 필요하면 이음부를 현장 용접합니다.'] },
          { dt: '5. 실링', dd: ['강판 둘레를 에폭시 실링재로 밀봉하고 주입구와 배기구를 설치한 뒤, 실링재가 충분히 경화될 때까지 양생합니다.'] },
          { dt: '6. 에폭시 주입', dd: ['에폭시를 낮은 쪽에서 높은 쪽으로 저압 연속 주입하고, 배기구로 수지가 기포 없이 나오는 것을 확인하며 순차적으로 마감합니다.'] },
          { dt: '7. 마감·방청', dd: ['경화 후 주입구·배기구를 정리하고 강판 노출면에 방청 도장을 합니다.'] },
        ],
      },
    ],
  },
  {
    group: 'reinforce',
    slug: 'steel-section',
    title: 'H형강(H빔) 보강공법',
    short: 'H형강(H빔) 강재로 보·기둥을 보강하거나 보조 지지점을 만들어 내력을 증진하는 공법',
    thumb: im('construct_4_img06'),
    blocks: [
      {
        type: 'steps',
        title: 'H형강(H빔) 보강 시공 사진',
        cols: 3,
        items: [
          { img: im('construct_4_img01'), cap: '강재 제작' },
          { img: im('construct_4_img02'), cap: '강재 설치' },
          { img: im('construct_4_img03'), cap: 'H형강(H빔) 베이스판 고정' },
          { img: im('construct_4_img04'), cap: '에폭시퍼티 실링' },
          { img: im('construct_4_img05'), cap: '방청 작업' },
          { img: im('construct_4_img06'), cap: '보강 완료 후 전경' },
        ],
      },
      {
        type: 'dl',
        title: 'H형강(H빔) 보강 시공 순서',
        items: [
          { dt: '1. 실측·제작도 작성', dd: ['기존 부재 치수와 설비·배관 간섭을 실측해 제작도를 작성합니다.'] },
          { dt: '2. 강재 제작', dd: ['H형강(H빔)과 베이스 플레이트를 절단·천공·용접해 제작합니다. 절단면은 부재 축에 직각으로 하고, 용접은 수축·변형을 고려해 치수를 정합니다.'] },
          { dt: '3. 먹매김·앵커 천공', dd: ['설치 위치를 먹매김하고 철근 탐지 후 앵커 구멍을 천공·청소합니다.'] },
          { dt: '4. 케미컬앵커 설치', dd: ['케미컬앵커를 설치하고 제조사가 정한 경화 시간을 확보합니다.'] },
          { dt: '5. 강재 설치·접합', dd: ['강재를 가설치해 수직·수평을 맞춘 뒤 베이스 플레이트를 앵커에 체결하고, 강재 사이는 고력볼트 또는 용접으로 접합합니다.'] },
          { dt: '6. 틈새 충전', dd: ['기존 콘크리트와 강재 사이의 틈은 에폭시 퍼티+주입 또는 무수축 몰탈로 충전해 하중이 고르게 전달되게 합니다.'] },
          { dt: '7. 방청·마감', dd: ['녹·슬래그를 제거하고 용접부와 손상된 도막을 보수한 뒤 전면에 방청 도장을 합니다.'] },
        ],
      },
    ],
  },
  {
    group: 'reinforce',
    slug: 'carbon-sheet',
    title: '탄소섬유시트 보강공법',
    short: '일방향 탄소섬유시트를 현장 함침·부착해 휨·전단 보강과 기둥 횡구속을 하는 공법',
    thumb: im('construct_5_img04'),
    blocks: [
      {
        type: 'text',
        title: '공법 개요',
        paras: [
          '고강도·고탄성 일방향 탄소섬유시트(Carbon Fiber Sheet)를 에폭시 수지로 현장 함침해 콘크리트 표면에 부착하는 외부부착 보강공법입니다.',
          '보·슬래브 인장면에 부재 축 방향으로 붙이면 휨 보강, 보 측면을 U형으로 감싸면 전단 보강, 기둥을 둘러 감으면 콘크리트를 구속해 압축강도와 연성이 증진됩니다.',
          '자중이 매우 가볍고 두께가 얇아 단면과 층고가 거의 변하지 않으며, 부식이 없고 곡면이나 복잡한 형상에도 시공할 수 있습니다.',
        ],
      },
      {
        type: 'steps',
        title: '시공 순서',
        cols: 3,
        items: [
          { img: im('construct_5_img01'), cap: '표면 처리' },
          { img: im('construct_5_img02'), cap: '프라이머 도포 및 불량면 수정' },
          { img: im('construct_5_img03'), cap: '하도레진 도포' },
          { img: im('construct_5_img04'), cap: '탄소섬유시트 부착 및 함침' },
          { img: im('construct_5_img05'), cap: '상도레진 도포' },
          { img: im('construct_5_img06'), cap: '작업 완료' },
        ],
      },
      {
        type: 'list',
        title: '적용 부위 및 효과',
        items: [
          '보·슬래브 휨 보강: 인장 철근 부족을 보완하고 처짐과 균열 폭을 억제',
          '보 전단 보강: U형 감싸기로 전단 내력 증진',
          '기둥 횡구속: 내진 보강, 압축강도와 연성 증진',
          '사일로·수조 등 원통형 구조물의 원주 방향 보강',
          '균열 진전 억제와 열화 부재의 내구성 향상',
        ],
      },
    ],
  },
  {
    group: 'reinforce',
    slug: 'carbon-plate',
    title: '탄소섬유판 보강공법',
    short: '공장 인발성형한 탄소판을 에폭시로 부착해 슬래브·보의 휨 내력을 증진하는 공법',
    thumb: im('construct_6_img04'),
    blocks: [
      {
        type: 'text',
        title: '공법 개요',
        paras: [
          '탄소섬유를 일방향으로 배열해 에폭시 수지로 인발성형(Pultrusion)한 탄소판(CFRP Plate)을 에폭시 접착제로 콘크리트 인장면에 부착하는 휨 보강공법입니다.',
          '공장 생산 제품이라 섬유 함유율과 두께가 일정해 품질 편차가 작고, 현장 함침 공정이 없어 시공이 빠릅니다.',
        ],
      },
      {
        type: 'steps',
        title: '시공 순서',
        cols: 3,
        items: [
          { img: im('construct_6_img01'), cap: '표면 처리' },
          { img: im('construct_6_img02'), cap: '프라이머 도포 및 불량면 수정' },
          { img: im('construct_6_img03'), cap: '탄소섬유판 부착' },
          { img: im('construct_6_img04'), cap: '탄소섬유판 가압' },
          { img: im('construct_6_img05'), cap: '작업 완료' },
        ],
      },
      {
        type: 'list',
        title: '탄소판의 특성',
        items: [
          '높은 인장강도와 탄성계수: 적은 단면적으로 큰 휨 보강 효과',
          '현장 함침이 없어 함침 불량 위험이 낮음',
          '띠 형태로 부분 부착해 보강 후에도 콘크리트 균열·누수 상태를 육안으로 점검 가능',
          '경량·무부식으로 장기 내구성이 우수하고, 경화된 제품이라 보관·운반이 쉬움',
        ],
      },
      {
        type: 'dl',
        title: '적용 부위 및 효과',
        items: [
          { dt: '사용하중 증가', dd: ['용도 변경, 설비 증설, 활하중 증가 구간의 슬래브·보'] },
          { dt: '성능 저하 부재', dd: ['노후화, 철근 부식, 화재·지진 손상으로 내력이 저하된 부재'] },
          { dt: '설계·시공 결함', dd: ['철근량 부족, 단면 부족 등 설계 또는 시공 오류가 있는 부재'] },
          { dt: '사용성 개선', dd: ['철근 응력 저감, 처짐과 균열 폭 억제'] },
          { dt: '기준 변경 대응', dd: ['내진·구조 기준 강화에 따른 성능 보강'] },
        ],
      },
    ],
  },

  // ───── 소구경파일 ─────
  {
    group: 'pile',
    slug: 'hnc',
    title: '마이크로파일 상부정착공법(HNC)',
    short: '기존 기초 안에서 파일을 정착해 층고 변화 없이 기초를 보강하는 상부정착 특허 공법',
    patent: { no: '제10-0982951호', name: '기시공된 기초 콘크리트체의 보강방법', registered: '2010-09-13', cert: '/img/patent/10-0982951.webp' },
    thumb: im('civilEngineering_1_img16'),
    blocks: [
      // 2026-11-30 옛 한길 유튜브(2PX2wEMOWxA) → 수민이앤씨판 HNC 영상(대표님 11-03 제작, 현장 사진 얼굴 가림)
      { type: 'video', title: '공법 영상', src: '/video/hnc.mp4', poster: '/img/method/hnc_video_poster.webp' },
      {
        type: 'text',
        title: '기술 개요',
        paras: [
          '기존 건물의 기초 보강이나 수직 증축을 위해 마이크로파일을 시공할 때, 파일 두부와 기존 기초 콘크리트의 정착이 하중 전달의 관건입니다.',
          'HNC(Head Nut in Core) 공법은 기존 기초를 코어 천공해 마이크로파일을 시공한 뒤, 코어 구멍 안의 강봉에 정착 플레이트·커플러·록너트로 이루어진 정착부재를 설치하고 무수축 몰탈을 충전해 파일과 기초를 일체화합니다.',
          '정착이 기존 기초 두께 안에서 끝나 기초 위로 덧대는 구조물이 없으므로 바닥 높이와 층고가 그대로 유지됩니다. 적용 전 기존 기초의 두께·강도·배근을 검토합니다.',
          '기초를 철거·재타설하지 않아 철거 장비와 공사 기간이 줄고, 정착부재의 지압 저항으로 압축·인발 하중을 기초에 전달합니다.',
        ],
      },
      {
        type: 'steps',
        title: '공사 진행 도면',
        cols: 3,
        contain: true,
        items: [
          { img: im('civil_1_img01'), cap: '코어 천공' },
          { img: im('civil_1_img02'), cap: '케이싱 근입 및 천공' },
          { img: im('civil_1_img03'), cap: '마이크로파일 삽입' },
          { img: im('civil_1_img04'), cap: '1차 그라우팅' },
          { img: im('civil_1_img05'), cap: '정착부재 설치' },
          { img: im('civil_1_img06'), cap: '2차 그라우팅' },
        ],
      },
      {
        type: 'figures',
        title: '시공 모식도',
        cols: 1,
        items: [{ img: im('civil_1_big'), cap: 'HNC 공법 시공 모식도' }],
      },
      {
        type: 'figures',
        title: '기존 공법과의 비교',
        compare: { a: 'HNC 공법', b: '기존 공법' },
        items: [
          { img: im('civil_li2_img01'), cap: 'HNC 공법' },
          { img: im('civil_li2_img04'), cap: '기존 공법' },
          { img: im('civil_li2_img02'), cap: 'HNC 공법' },
          { img: im('civil_li2_img05'), cap: '기존 공법' },
          { img: im('civil_li2_img03'), cap: 'HNC 공법' },
          { img: im('civil_li2_img06'), cap: '기존 공법' },
        ],
      },
      {
        type: 'dl',
        title: '시공 순서',
        items: [
          { dt: '1. 기초 코어 천공', dd: ['기존 기초 콘크리트를 관통하는 코어를 천공합니다.'] },
          { dt: '2. 케이싱 설치·지반 천공', dd: ['케이싱으로 공벽 붕괴를 막으며 설계 깊이까지 천공합니다.'] },
          { dt: '3. 강봉 조립·삽입', dd: ['커플러로 이은 강봉(Thread Bar)에 센트럴라이저를 달아 천공 구멍 중앙에 삽입합니다.'] },
          { dt: '4. 1차 그라우팅', dd: ['공 바닥부터 시멘트 그라우트를 주입해 정착장을 형성합니다.'] },
          { dt: '5. 정착부재(HNC) 설치', dd: ['코어 구간의 강봉에 정착 플레이트를 커플러·록너트로 간격을 두어 체결합니다.'] },
          { dt: '6. 2차 충전', dd: ['코어 내부를 청소한 뒤 무수축(폴리머·에폭시) 몰탈을 충전해 파일과 기초를 일체화합니다.'] },
        ],
      },
      {
        type: 'steps',
        title: '시공 사진',
        items: [
          { img: im('civilEngineering_1_img09'), cap: '파일 위치 확인' },
          { img: im('civilEngineering_1_img10'), cap: '코어 천공' },
          { img: im('civilEngineering_1_img11'), cap: '케이싱 타격 근입' },
          { img: im('civilEngineering_1_img12'), cap: '정착장 천공' },
          { img: im('civilEngineering_1_img13'), cap: '강봉 조립 및 설치' },
          { img: im('civilEngineering_1_img14'), cap: '1차 그라우팅 믹싱(시멘트)' },
          { img: im('civilEngineering_1_img15'), cap: '상부정착 모형' },
          { img: im('civilEngineering_1_img16'), cap: '상부정착 설치' },
          { img: im('civilEngineering_1_img17'), cap: '2차 그라우팅(무수축몰탈)' },
          { img: im('civilEngineering_1_img18'), cap: '시공 완료' },
          { img: im('civilEngineering_1_img19'), cap: '시공 완료 전경' },
          { img: im('civilEngineering_1_img20'), cap: '정재하시험' },
        ],
      },
      {
        type: 'figures',
        title: '성능 실험',
        items: [
          { img: im('civil_1_plus01'), cap: '무보강 실험 사진' },
          { img: im('civil_1_plus02'), cap: 'HNC 공법 실험 사진' },
          { img: im('graph1'), cap: '무보강' },
          { img: im('graph3'), cap: 'HNC 공법' },
          { img: im('graph2'), cap: '무보강 실험 분석 그래프' },
          { img: im('graph4'), cap: 'HNC 공법 실험 분석 그래프' },
        ],
      },
      {
        type: 'figures',
        title: '무보강 대비 인장력 증가',
        cols: 1,
        items: [{ img: im('tbl_img'), cap: '무보강 대비 인장력 증가' }],
      },
    ],
  },
  {
    group: 'pile',
    slug: 'fip',
    title: '마이크로파일 마찰저항증대공법(FIP)',
    short: '응력 구속구로 그라우트 구근의 마찰저항과 부착력을 높이는 마이크로파일 특허 공법',
    patent: { no: '제10-2054157호', name: '응력 구속구가 구비된 마이크로 파일과 마찰 저항이 향상된 마이크로 파일 기초 및 그 시공방법', registered: '2019-12-04', cert: '/img/patent/10-2054157.webp' },
    thumb: im('civil_2_04'),
    blocks: [
      // 2026-11-30 옛 한길 유튜브(ZpyIObkMhVk) → 수민이앤씨판 FIP 영상(HNC 수민판과 같은 방식, 현장 사진 얼굴 가림)
      { type: 'video', title: '공법 영상', src: '/video/fip.mp4', poster: '/img/method/fip_video_poster.webp' },
      {
        type: 'list',
        title: '공법 특징',
        items: [
          'FIP(Friction Improved Pile) 공법은 강봉에 응력 구속구를 조립해 그라우트 구근의 응력 분포를 개선',
          '강봉과 그라우트의 부착 저항, 그라우트와 지반의 주면마찰 저항 증대',
          '지반 조건과 설계에 따라 정착장을 줄이거나 본수를 줄일 수 있어 경제적',
          '기존 마이크로파일 장비와 시공 순서를 그대로 쓰며 조립이 간단',
        ],
      },
      {
        type: 'steps',
        title: '공사 진행 도면',
        contain: true,
        items: [
          { img: im('civil_2_img01'), cap: '작업 전' },
          { img: im('civil_2_img02'), cap: '케이싱 근입' },
          { img: im('civil_2_img03'), cap: '정착장 천공' },
          { img: im('civil_2_img04'), cap: '마이크로파일(FIP 적용) 삽입' },
          { img: im('civil_2_img05'), cap: '그라우팅 주입' },
        ],
      },
      {
        type: 'figures',
        title: '시공 모식도',
        cols: 1,
        items: [{ img: im('civil_2_big'), cap: 'FIP 공법 시공 모식도' }],
      },
      {
        type: 'figures',
        title: '기존 공법과의 비교',
        cols: 3,
        compare: { a: 'FIP 공법', b: '기존 공법' },
        items: [
          { img: im('civil_li2_img07'), cap: '구성' },
          { img: im('civil_li2_img08'), cap: 'FIP 공법' },
          { img: im('civil_li2_img10'), cap: '기존 공법' },
          { img: im('civil_li2_img09'), cap: 'FIP 공법' },
          { img: im('civil_li2_img11'), cap: '기존 공법' },
        ],
      },
      {
        type: 'steps',
        title: '시공 사진',
        cols: 3,
        items: [
          { img: im('civil_2_01'), cap: '작업 전' },
          { img: im('civil_2_02'), cap: '케이싱 근입' },
          { img: im('civil_2_03'), cap: '정착장 천공' },
          { img: im('civil_2_04'), cap: '마이크로파일(FIP 적용) 삽입' },
          { img: im('civil_2_05'), cap: '그라우팅 주입' },
          { img: im('civil_2_06'), cap: '재하판 설치' },
        ],
      },
    ],
  },
  {
    group: 'pile',
    slug: 'micropile',
    title: '마이크로파일 공법',
    short: '직경 300mm 이하의 소구경 천공·강봉·그라우트로 압축·인장 하중을 지지하는 말뚝',
    thumb: im('civilEngineering_2_img05'),
    blocks: [
      {
        type: 'list',
        title: '주요 적용 분야',
        items: [
          '기존 건물의 기초 보강과 언더피닝(Underpinning)',
          '수직 증축·리모델링으로 늘어난 기초 하중 대응',
          '층고가 낮거나 협소해 대형 천공 장비가 들어갈 수 없는 실내·지하 현장',
          '송전탑·타워 등 압축과 인발을 함께 받는 기초',
          '연약지반 기초와 사면 보강',
          '소음·진동 규제가 있는 도심·정밀시설 인접 현장',
        ],
      },
      {
        type: 'list',
        title: '특징',
        items: [
          '소형 천공기로 콘크리트와 암반을 관통 시공하며, 장비 높이와 작업 공간의 제약이 작습니다.',
          '강봉을 커플러로 이어 필요한 길이를 확보하므로 층고가 낮은 곳에서도 시공할 수 있습니다.',
          '그라우트 구근의 주면마찰로 지지하며 압축과 인장(인발) 하중에 모두 저항합니다.',
          '경사 시공이 가능해 수평 하중에도 대응합니다.',
          '강봉 둘레의 그라우트 피복이 강봉의 부식을 줄입니다.',
          '단본 또는 군말뚝(Group)으로 배치합니다.',
        ],
      },
      {
        type: 'steps',
        title: '시공 순서',
        items: [
          { img: im('civilEngineering_2_img01'), cap: '착수 전 전경' },
          { img: im('civilEngineering_2_img02'), cap: '장비 반입' },
          { img: im('civilEngineering_2_img03'), cap: '케이싱 설치' },
          { img: im('civilEngineering_2_img04'), cap: '용접 이음' },
          { img: im('civilEngineering_2_img05'), cap: '수직도 확인' },
          { img: im('civilEngineering_2_img06'), cap: '천공' },
          { img: im('civilEngineering_2_img07'), cap: '파일 조립(간격재)' },
          { img: im('civilEngineering_2_img08'), cap: '파일 설치' },
          { img: im('civilEngineering_2_img09'), cap: '그라우트 배합' },
          { img: im('civilEngineering_2_img10'), cap: '그라우트 주입' },
          { img: im('civilEngineering_2_img11'), cap: '공사 완료 후 전경' },
          { img: im('civilEngineering_2_img12'), cap: '인장 시험' },
        ],
      },
      {
        type: 'dl',
        title: '시공 기준',
        items: [
          {
            dt: '01. 천공(Drilling)',
            dd: [
              '천공 직경은 설계도서에 명시된 치수 이상으로 합니다.',
              '공마다 천공 기록(Drilling Log)을 작성해 설계 지반조건과 대조하고 정착층을 확인합니다.',
              '파일 삽입과 그라우팅을 마칠 때까지 공벽이 교란되지 않도록 조치합니다.',
              '슬라임 퇴적에 대비해 설계 깊이보다 약 0.5m 더 천공합니다.',
              '천공 축의 오차는 설계도서·시방서 기준 이내로 관리합니다.',
              '벤토나이트 안정액은 사용하지 않습니다.',
            ],
          },
          {
            dt: '02. 마이크로파일 조립 및 설치',
            dd: [
              '조립·설치 방법은 파일 길이와 현장 여건을 고려해 정합니다.',
              '천공 완료 후 지체 없이 삽입합니다.',
              '설치는 인력 또는 크레인 등 장비로 합니다.',
              '강봉(Thread Bar)은 커플러로 잇고, 전 길이에 일정 간격으로 센트럴라이저를 달아 공 중앙에 위치시킵니다.',
            ],
          },
          {
            dt: '03. 그라우팅',
            dd: [
              '그라우트는 공 바닥부터 트레미 방식으로 주입합니다.',
              '밀실하고 균질하게 충전되도록 중단 없이 연속 주입하며, 공 상부로 넘칠(Over Flow) 때까지 계속합니다.',
              '책임기술자는 그라우트 배합과 주입량을 기록·보존합니다.',
            ],
          },
          {
            dt: '04. 스틸 플레이트 설치(두부 마감)',
            dd: [
              '기초 콘크리트 타설 전에 설계도서에 따라 지압판(Steel Plate)을 설치합니다.',
              '지압판과 록너트는 도면에 표시된 규격을 사용합니다.',
              '설치 후 파일에 충격이나 손상을 줄 요인이 없도록 관리합니다.',
            ],
          },
        ],
      },
      {
        type: 'list',
        title: '시험 및 품질 확인',
        items: [
          '정재하·인발 시험으로 설계 지지력과 변위를 확인합니다.',
          '그라우트 공시체를 채취해 압축강도를 확인합니다.',
          '말뚝마다 천공·주입 기록을 남겨 시공 이력을 관리합니다.',
        ],
      },
    ],
  },
  {
    group: 'pile',
    slug: 'press-in',
    title: '압입파일 공법',
    short: '기존 구조물 하중을 반력으로 강관을 압입하는 저소음·무진동 기초 보강 공법',
    thumb: im('civilEngineering_4_img05'),
    blocks: [
      // 2026-11-30 수민이앤씨판 PPP 영상(HNC 영상 틀). 수민이앤씨 유튜브 채널이 없어 홈페이지에 직접 올림
      { type: 'video', title: '공법 영상', src: '/video/ppp.mp4', poster: '/img/method/ppp_video_poster.webp', cap: '3D 시공 영상: ㈜센구조연구소 제공. 압입강관말뚝(PPP)공법은 ㈜센구조연구소 특허공법으로, 수민이앤씨가 협업 시공합니다.' },
      {
        type: 'list',
        title: '공법 개요',
        items: [
          '기존 기초를 코어 천공하고 앵커로 반력 장치를 고정한 뒤, 건물 자중을 반력으로 삼아 유압잭으로 강관을 단계적으로 압입합니다.',
          '말뚝마다 설계 하중보다 큰 압입력으로 눌러 시공 중에 지지력을 확인하고, 압입력과 관입량을 기록합니다. 그래서 원칙적으로 별도 재하시험은 하지 않습니다.',
          '타격·진동이 없어 거주·영업 중인 건물에서도 시공할 수 있습니다.',
          '장비를 인력으로 조립·운반할 수 있어 협소하고 층고가 낮은 공간에 적합합니다.',
          '굴착토와 슬라임이 거의 생기지 않아 작업 환경이 깨끗합니다.',
        ],
      },
      {
        type: 'figures',
        title: '공법 구성',
        items: [
          { img: im('civilEngineering_4_img01_png'), cap: '압입 장치 구성(유압잭·누름판·강봉)' },
          { img: im('civilEngineering_4_img02_png'), cap: '시공 단계(코어 천공 → 강관 관입 → 정착판 설치)' },
        ],
      },
      {
        type: 'steps',
        title: '시공 순서',
        items: [
          { img: im('civilEngineering_4_img01'), cap: '작업 전' },
          { img: im('civilEngineering_4_img02'), cap: '코어 천공' },
          { img: im('civilEngineering_4_img03'), cap: '코어 천공 완료' },
          { img: im('civilEngineering_4_img04'), cap: '앵커볼트 설치' },
          { img: im('civilEngineering_4_img05'), cap: '강관 압입' },
          { img: im('civilEngineering_4_img06'), cap: '강관 압입 완료' },
          { img: im('civilEngineering_4_img07'), cap: '무수축 타설' },
          { img: im('civilEngineering_4_img08'), cap: '공사 완료' },
        ],
      },
      {
        type: 'dl',
        title: '시공 관리 기준',
        items: [
          { dt: '01. 사전 조사', dd: ['기존 기초 도면과 현장 실측으로 기초 두께와 철근 배근을 확인하고, 기존 구조물의 균열 상태를 사전에 조사·기록합니다.'] },
          { dt: '02. 코어 천공·앵커 설치', dd: ['철근 탐지 후 기초를 코어 천공하고, 반력 장치를 고정할 앵커볼트를 설치해 정착력을 확보합니다.'] },
          { dt: '03. 강관 압입', dd: ['유압잭으로 강관을 단계적으로 압입하고, 단위 강관은 용접으로 이어 연직도를 유지합니다. 이음 용접부는 육안·치수 검사로 품질을 확인합니다.', '압입 중 기존 구조물의 변위를 계측해 들뜸이 생기지 않도록 압입력을 관리합니다.'] },
          { dt: '04. 지지력 확인', dd: ['말뚝마다 압입력과 관입량을 기록하고, 설계 지지력 이상에서 관입이 수렴하는 것을 확인한 뒤 압입을 마칩니다.'] },
          { dt: '05. 두부 정착·마감', dd: ['강관 내부를 무수축 몰탈로 충전하고 두부를 기존 기초에 정착한 뒤, 코어부를 무수축 몰탈로 마감합니다.'] },
        ],
      },
      {
        type: 'list',
        title: '적용 대상',
        items: [
          '거주·영업 중이라 사용을 멈출 수 없는 건물의 기초 보강',
          '수직 증축·용도 변경으로 기초 하중이 늘어난 건물',
          '지하주차장·기계실처럼 층고가 낮고 좁아 천공 장비가 들어가기 어려운 공간',
          '부등침하로 균열이 생긴 건물의 침하 억제',
        ],
      },
    ],
  },
];

export const byGroup = (g: Method['group']) => methods.filter((m) => m.group === g);
export const patents = methods.filter((m) => m.patent);
