// 작업 상세 페이지 데이터 (시안용 초안 문구 — 실제 내용으로 교체)
// accent: 태그·버튼 강조색(브랜드 색), name: 히어로 가운데 큰 글자
window.WORKS = [
  { id: '01', name: 'AKEI', title: '아케이', line: '굵은 글자 하나, 파란 색 하나', tags: ['Branding', 'Package', 'Web', 'AI', '3D'], accent: '#5C7CFF', heroBg: '#032BDE',
    lead: '아케이는 일상 속 작은 불편을 해결하는 라이프스타일 브랜드입니다.<br>생활용품부터 화장품까지 아우르는 브랜드 정체성을 <b>힘 있는 워드마크</b>와 <b>선명한 시그니처 블루</b>로 구현했습니다.',
    body: '로고와 컬러 시스템을 기반으로 패키지, 굿즈, 3D 비주얼, 디지털 콘텐츠까지 디자인의 영역을 확장했습니다. 다양한 브랜드 접점에서 일관된 시각적 경험과 아케이만의 선명한 존재감을 전달합니다.',
    creditsLabel: 'AKEI',
    social: [['Instagram', '@akei_official', 'https://www.instagram.com/akei_official/']],  // 아케이몰 하단 링크에서 확인한 공식 계정
    credits: 'A lifestyle brand that solves the small inconveniences of everyday life. From household goods to cosmetics, a bold wordmark and a vivid signature blue carry one clear identity across packaging, goods, 3D visuals, and digital content.' },
  { id: '02', name: 'POOH LOVEL', title: '푸러블', line: '진열대에서 눈이 마주치는 곰', tags: ['Branding', 'Character', 'Package', 'Web Design', 'Space Design'], accent: '#F48BB4', heroBg: '#5ACDFE', panelBg: '#FFFFFF', heroBubbles: true, row2: 'sq3', row3: { slides: 6 }, bigSlider: 'fixed2',
    detail: { n: 9, ext: 'webp', product: '푸러블 향기부스터 핑크 플라워', bg: '#FDE9F0', bar: '#F48BB4' },
    roll: { n: 6, contain: true }, guideAfter: 'g04',
    calendar: { n: 13, title: '2027 Calendar', desc: '열두 달의 계절과 기념일을 푸러블 곰의 하루로 담은 2027 탁상 달력' },  // 맨 아래 넘겨 보는 달력 슬라이드 (assets/work/02/cal/01~13.jpg)
    popup: { pill: 'Pop-up', title: '세탁실을 그대로 옮겨 온 팝업 부스', desc: '서울디자인페스티벌에 차린 푸러블 부스. 깅엄 체크 벽과 세탁기 창, 빨래 바구니를 든 곰 등신대로 브랜드의 세탁실을 공간으로 옮기고, 뽑기·팔로우 이벤트로 굿즈와 제품 체험까지 이어지게 구성했습니다.' },
    lead: '푸러블은 일상에 사랑스러운 감성을 더하는<br>세탁·리빙 브랜드입니다.<br>브랜드 고유의 <b>곰 캐릭터</b>와 <b>부드러운 파스텔 컬러</b>를 중심으로 친근하고 차별화된 비주얼 아이덴티티를 구축했습니다.',
    body: '캐릭터, 비주얼 체크 패턴, 패키지 디자인부터 전시 공간까지 일관된 디자인 언어를 적용하여 푸러블만의 브랜드 세계관을 완성했습니다.',
    creditsLabel: 'PoohLovel',
    social: [['Instagram', '@poohlovel_official', 'https://www.instagram.com/poohlovel_official/'], ['Threads', '@poohlovel_couple', 'https://www.threads.net/@poohlovel_couple']],  // 설명 칸 영문 소개 밑 브랜드 계정
    credits: 'A laundry and lifestyle brand that brings warmth and playfulness to everyday life. Through signature characters, soft pastel tones, and gingham patterns, we created a cohesive visual identity across packaging and spatial experiences.' },
  { id: '03', name: 'SAMURE × WEJI', title: '사뮤르 × WEJI', line: '받고 싶은 홍삼', tags: ['Package', 'Art Collab', 'Web', 'Animation'], accent: '#E0899F', row3: 'pair', heroBg: '#EE9CC8', heroSparkle: true, guideAfter: 'g04', bigSlider: 'fixed3', roll: { n: 6 }, detail: { n: 20, ext: 'webp', product: '사뮤르 이너뷰티 홍삼스틱', bg: '#FBE6EE', bar: '#E0899F' }, pos: { s1: '50% 60%', s2: '50% 55%', s3: '50% 88%', g09: '50% 45%', g10: '50% 55%', g11: '42% 50%', g14: '50% 55%' },
    lead: '사뮤르는 건강과 아름다움을 담은 <b>이너뷰티 홍삼 브랜드</b>입니다. 감각적인 컬러와 아티스트 WEJI의 일러스트를 통해 기존 홍삼의 이미지를 현대적으로 재해석했습니다.',
    body: '아트 패키지부터 오브제백, 비주얼 콘텐츠까지 일관된 디자인 언어를 적용하여 선물의 가치를 높였습니다.',
    creditsLabel: 'SAMURE',
    stores: ['홍대 무신사 × 온누리뷰티', '성수 무신사 × 온누리뷰티'],  // 오프라인 입점 매장 (계정 줄 위에 같은 모양으로)
    social: [['Instagram', '@samure__official', 'https://www.instagram.com/samure__official/'], ['Threads', '@samure__official', 'https://www.threads.net/@samure__official']],  // 쓰레드는 인스타 아이디를 그대로 씀
    credits: 'A modern inner beauty brand reimagining traditional Korean red ginseng through art, refined aesthetics, and thoughtful packaging. Designed to elevate the gifting experience.' },
  // 04 아케이바이: 문구는 브랜드 필름(매일 쓰는 것들을, 더 간편하게) 기준 초안 → 확정 문구 받으면 교체
  { id: '04', name: 'AKEIBY', title: '아케이바이', line: '매일 쓰는 것들을, 더 간편하게', tags: ['Branding', 'Package', 'Illustration'], accent: '#F46F2E', heroBg: '#F46F2E',
    detail: { n: 11, ext: 'jpg', product: '아케이바이 오일 스프레이 용기', bg: '#FBF1EC', bar: '#F46F2E' },
    // 마지막 사진 줄 대신: 패키지 오브젝트 일러스트를 얇은 띠로 흘림 (폰은 손가락으로 넘김)
    drop: ['row3', 'slider'],  // 05~07 줄과 큰 슬라이드는 사진이 없어 뺌
    objRoll: { icons: ['kettle', 'lamp', 'mug', 'plant', 'pump', 'chair', 'pot', 'dispenser', 'brush'], bg: '#FBF6F3' },
    lead: '아케이바이는 <b>매일 쓰는 생활용품</b>을 더 간편하게 만드는 리빙 브랜드입니다. 다양한 생활용품을 <b>일러스트 오브제</b>로 풀어내 브랜드의 폭넓은 쓰임을 표현했습니다.',
    body: '워드마크와 컬러, 제품 하나하나를 담은 일러스트 오브제까지 한 흐름으로 디자인했습니다.',
    creditsLabel: 'AKEIBY',
    credits: 'A living brand that makes everyday essentials simpler to use. A series of illustrated objects captures the wide range of everyday goods it offers.' },
  // 05 살룸: 사뮤르 오브제백 자리를 바꿈. 문구는 상세페이지 툴의 카피(삶을 담는 작은 공간) 기준 초안 → 확정 문구 받으면 교체
  { id: '05', name: 'SALOOM', title: '살룸', line: '삶을 담는 작은 공간', tags: ['Branding', 'Character', 'Motion'], accent: '#F6D429', heroBg: '#F6D429', panelBg: '#FFFFFF', row2: 'sq3', extraSlots: [{ slot: 'pkg', before: 'g04', cls: 'g-16x9' }], heroTwinkle: { pc: [2400, 1350, 1203, 611, 180], m: [900, 1950, 453, 917, 163] },
    drop: ['row3', 'slider', 'detail'],  // 사진·상세페이지가 아직 없어 05~07 줄, 큰 슬라이드, 상세페이지 칸은 뺌
    pen: '.gallery-rest .g',  // 사인펜 테두리를 두를 칸: 정사각 세 칸 · 패키지 · 가이드 · 6칸 슬라이드 (노란 달걀 띠는 제외)
    frames: { n: 6, after: 'g04' },  // 브랜드 가이드 아래 옆으로 넘기는 정사각 6칸 (f01~f06)
    alts: { f01: '살룸 캐릭터가 자는 모습', f02: '살룸 캐릭터가 청소하는 모습', f03: '살룸 캐릭터가 국수를 먹는 모습', f04: '살룸 캐릭터가 요리하는 모습', f05: '살룸 캐릭터가 빨래하는 모습', f06: '살룸 캐릭터가 목욕하는 모습' },
    eggRoll: { eggs: ['sleepy', 'smile', 'kiss'], bg: '#F6D429', after: 'pkg' },  // after: 패키지 이미지 바로 아래
    eggFx: { g02: 'sleep', g03: 'blush', g03b: 'hearts' },  // 정사각 세 칸: 마우스를 올리면(폰은 화면에 보이면) 자기 · 볼터치 · 하트 뿅뿅  // 맨 끝: mode 'drop' = 떨어져 쌓이는 달걀(잡아 던지기) · mode 지우면 = 워드마크 사이로 굴러가는 띠(스크롤 반응)
    lead: '살룸은 <b>일상의 작은 공간</b>에 편안함을 더하는 라이프스타일 브랜드입니다. 달걀을 모티브로 한 캐릭터와 <b>시그니처 옐로우</b> 컬러를 통해 친근하고 유쾌한 브랜드 아이덴티티를 구축했습니다.',
    body: '볼드한 라인과 다양한 표정의 캐릭터를 활용하여 브랜드 특유의 위트를 표현하고, 그래픽부터 모션 콘텐츠까지 일관된 디자인으로 확장했습니다.',
    creditsLabel: 'SALOOM',
    credits: 'A lifestyle brand that brings comfort and joy to everyday spaces. An egg-inspired character, expressive illustrations, and a signature yellow palette create a playful and approachable visual identity across graphic and motion design.' },
  // 06 캐리에어: 아케이 리유저블 백 자리를 바꿈. 제품 누끼 9장 + 로고(택에서 따서 공식 로고 색으로 칠함) · 문구는 초안
  { id: '06', name: 'KARRI AIR', title: '캐리에어', line: '여행을 더 가볍게', tags: ['Branding', 'Package', 'Travel'], accent: '#1D3274', accentFg: '#FFFFFF', heroBg: '#BFE4F7', panelBg: '#FFFFFF', heroTall: 'hero-m.mp4',
    drop: ['slider'],  // 큰 슬라이드 칸은 아직 없어 뺌
    detail: { n: 12, ext: 'jpg', product: '캐리에어 여행용 접이식 경량 쇼퍼백', bg: '#EEF7FD', bar: '#1D3274' },  // akei.shop 상세 이미지 2장을 1400px씩 잘라 넣음
    lead: '캐리에어는 <b>더 가볍고 편리한 여행</b>을 제안하는 트래블 기어 브랜드입니다. 항공 모티브의 그래픽과 <b>시그니처 블루</b> 컬러를 통해 여행의 자유로움과 설렘을 시각화했습니다.',
    body: '워드마크부터 탑승권을 모티브로 한 태그, 항공 그래픽을 적용한 패키지까지 일관된 디자인 언어로 브랜드 아이덴티티를 구축했습니다.',
    creditsLabel: 'KARRI AIR',
    credits: 'A travel gear brand designed to make every journey lighter and easier. Aviation-inspired graphics, signature blue tones, and boarding pass motifs capture the freedom and excitement of travel, creating a cohesive visual identity.' },
  // 07 심플리프: WEJI 원화 자리를 바꿈. 로고(받은 로고에서 모양만 따 3색) + 계란보관함 단상자 사진 1장 · 문구는 초안
  { id: '07', name: 'SIMPLEEF', title: '심플리프', line: '일상에 작은 편안함을', tags: ['Branding', 'Package', 'Living'], accent: '#1B7F45', accentFg: '#FFFFFF', heroBg: '#1B7F45', panelBg: '#FFFFFF',
    logoJump: { slot: 'g03', bg: '#FF7128', alt: '#F5E9D5', w: 1800, cuts: [[54,307],[315,452],[461,815],[823,1053],[1061,1176],[1183,1357],[1364,1538],[1545,1747]] },  // 03 칸: 마우스를 올리면 배경이 바뀌고 로고 글자가 크게 튀어오름
    drop: ['row3', 'slider', 'detail', 'roll'],  // 사진이 아직 1장이라 05~07 줄, 큰 슬라이드, 상세페이지, 흐르는 사진 줄은 뺌
    lead: '심플리프는 <b>일상에 작은 편안함</b>을 더하는 리빙 브랜드입니다. <b>잎사귀 모티브</b>를 담은 워드마크와 감각적인 컬러 조합으로 자연의 싱그러움을 표현했습니다.',
    body: '자연을 모티브로 한 세리프 로고와 그린·오렌지의 선명한 컬러 대비, 과감한 타이포그래피를 통해 심플리프만의 차별화된 패키지 디자인을 완성했습니다.',
    creditsLabel: 'SIMPLEEF',
    credits: 'A living brand that adds a little comfort to everyday life. A leaf-inspired wordmark and a refined color palette capture the freshness of nature, while a nature-inspired serif logo, a vivid green-and-orange contrast, and bold typography shape a distinctive package design.' },
  // 08 포르만: 제안서 자리를 바꿈. 로고(받은 방패 로고 그대로) + 아케이몰 차량용 세차 압축분무기 사진·상세페이지 · 문구는 초안
  { id: '08', name: 'PORMANN', title: '포르만', line: '독일 장인의 정신을 차에', tags: ['Branding', 'Package', 'Car Care'], accent: '#D9B160', accentFg: '#1F1E1C', heroBg: '#1F1E1C', panelBg: '#202020', panelDark: true,
    drop: ['wide', 'row3', 'slider', 'roll'], heroGlow: { pc: [2400, 1350, 1200, 675, 526.6, 597.2], m: [900, 1950, 450, 975, 543.0, 615.9] },  // 맨 위 가로 칸, 정사각 3칸 줄, 큰 슬라이드, 흐르는 사진 줄은 뺌
    detail: { n: 20, ext: 'webp', product: '포르만 차량용 세차 압축분무기', bg: '#1A1815', bar: '#D9B160', dark: true },  // 어두운 배경 + 흰 글씨
    lead: '포르만은 <b>독일 마이스터 정신</b>을 담은 카케어 브랜드입니다. 방패 형태의 <b>골드 엠블럼</b>과 독일을 상징하는 삼색 컬러를 통해 전문적이고 강인한 브랜드 아이덴티티를 구축했습니다.',
    body: '상징적인 엠블럼과 블랙·골드 중심의 컬러 시스템을 제품 라벨, 패키지, 상세페이지에 일관되게 적용하여 프리미엄 이미지를 강화했습니다.',
    creditsLabel: 'PORMANN',
    credits: 'A car care brand inspired by the spirit of German craftsmanship. A distinctive golden shield emblem, German tricolor accents, and a refined black-and-gold palette establish a visual identity that embodies strength, precision, and professionalism.' },
];
