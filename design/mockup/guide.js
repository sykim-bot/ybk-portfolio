// 브랜드 가이드 카드: GUIDES[작업번호]가 있으면 갤러리 04 칸(가로 4:3)을 로고·폰트·컬러 가이드로 채움
// 참고: 폰트·컬러를 카드로 보여주는 스타일 가이드 레이아웃
// ※ 값은 시안용. AKEI Blue만 받은 로고 파일에서 뽑은 실제 값이고, 나머지 색·폰트는 실제 아케이 가이드로 교체할 것.
(function () {
  const LOGO = '../../assets/brand/akei-logo.png';
  window.GUIDES = {
    '01': {
      name: 'AKEI',
      logos: [
        { label: 'Primary', bg: '#FFFFFF', fg: '#0002D6' },
        { label: 'Reverse', bg: '#0002D6', fg: '#FFFFFF' },
        { label: 'Mono', bg: '#0F0F0F', fg: '#FFFFFF' },
      ],
      font: {
        family: 'Archivo', css: '"Archivo", "Inter", sans-serif', stretch: '125%',
        role: 'Display Font', weights: [['Bold', 700], ['ExtraBold', 800], ['Black', 900]],
        desc: '<b>Archivo Expanded</b> 넓고 단단한 비례가 아케이 로고와 맞닿는<br>영문 디스플레이 서체.<br><b>한글은 Pretendard</b>로 같은 무게감을 맞춥니다.',
      },
      colors: [
        { name: 'AKEI Blue', hex: '0002D6', fg: '#fff', grow: 1.6 },
        { name: 'Ink Black', hex: '0F0F0F', fg: '#fff', grow: 1.3 },
        { name: 'Slate Gray', hex: '3A3A3C', fg: '#fff', grow: 1 },
        { name: 'Paper White', hex: 'F7F7F5', fg: '#111', grow: .9, line: true },
        { name: 'Mist', hex: 'E4E3DE', fg: '#111', grow: .9 },
      ],
    },
    '02': {
      name: 'POOH LOVEL', bg: '#FDE9F0',
      // 로고: 받은 깅엄 배경 로고 이미지 그대로 (투명 로고 파일 받으면 교체)
      logos: [
        { label: 'Wordmark', img: '../../assets/work/02/guide-wordmark.jpg', bg: '#FDE9F0' },
        { label: 'Signature', img: '../../assets/work/02/guide-signature.jpg', bg: '#E6F4FF' },
        { label: 'Character', img: '../../assets/work/02/guide-character.webp', bg: '#FFF7F0', fit: 'auto 90%', pos: 'right 12% bottom' },
      ],
      font: {
        family: 'Sandoll 오동통', css: '"Pretendard Variable", sans-serif', kind: 'Rounded Display Font',  // 산돌 오동통(유료)은 웹폰트로 못 올림 → 살룸 글자 이미지를 핑크로 칠해 씀
        role: 'Logo · Display', weights: [['Basic', 400]], img: '../../assets/work/05/guide-font-odong.png', ratio: '2154 / 310', tint: '#F06EA0',
        desc: '<b>Sandoll 오동통</b> 동글동글 통통한 획이 곰 캐릭터의<br>말랑하고 사랑스러운 인상과 맞닿는 메인 서체.',
      },
      colors: [
        { name: 'Lovel Pink', hex: 'F48BB4', fg: '#fff', grow: 1.6 },
        { name: 'Sky Blue', hex: '5ACDFE', fg: '#fff', grow: 1.3 },
        { name: 'Pink Check', hex: 'FBD5E4', fg: '#4A2E22', grow: 1, check: 'F48BB4' },  // 깅엄 체크: 같은 색을 반투명 가로·세로 줄로 겹침
        { name: 'Sky Check', hex: 'C3EDFE', fg: '#4A2E22', grow: 1, check: '5ACDFE' },
        { name: 'Cream', hex: 'FFF7F0', fg: '#111', grow: .9, line: true },
      ],
    },
    '03': {
      name: 'SAMURE', bg: '#FBE6EE',
      // 로고: 하트 엠블럼·워드마크(받은 로고 파일), 캐릭터(WEJI 일러스트)
      logos: [
        { label: 'Emblem', img: '../../assets/work/03/guide-heart.png', bg: '#FFFFFF', fit: 'auto 78%', pos: '50% 60%' },
        { label: 'Wordmark', img: '../../assets/work/03/guide-wordmark.png', bg: '#FFFFFF', fit: '88% auto' },
        { label: 'Character', img: '../../assets/work/03/g05.png', bg: '#FFFFFF', fit: 'auto 100%', pos: 'center bottom' },
      ],
      font: {
        family: 'Cinzel', kind: 'Serif Font', css: '"Cinzel", "Times New Roman", serif', stretch: '100%', color: '#DE598C',
        role: 'Display Font', weights: [['Regular', 400], ['SemiBold', 600], ['Bold', 700]],
        desc: '<b>Cinzel</b> 비석에 새긴 듯한 대문자 세리프가 사뮤르 로고의 고전적인 인상과 맞닿는<br>영문 디스플레이 서체.<br><b>한글은 Pretendard</b>로 담백하게 받쳐 줍니다.',
      },
      colors: [
        { name: 'Samure Pink', hex: 'DE598C', fg: '#fff', grow: 1.6 },
        { name: 'Rose Red', hex: 'C9364F', fg: '#fff', grow: 1.3 },
        { name: 'Antique Gold', hex: 'C9A063', fg: '#3B2418', grow: 1 },
        { name: 'Tag Lime', hex: 'D4F03C', fg: '#2F3A05', grow: .9 },  // 리유저블백 하트 택 색 (사진에서 뽑음)
        { name: 'White', hex: 'FFFFFF', fg: '#111', grow: .9, line: true },
      ],
    },
    '04': {
      name: 'AKEIBY', bg: '#FBF1EC',
      // 로고: 패키지 사진에서 따온 워드마크(블루·흰색), 오브젝트: 패키지 앞면 생활용품 일러스트 (원본 파일 받으면 교체)
      logos: [
        { label: 'Primary', img: '../../assets/work/04/guide-wordmark.png', bg: '#FFFFFF', fit: '58% auto' },
        { label: 'Reverse', img: '../../assets/work/04/guide-wordmark-white.png', bg: '#1D2FB6', fit: '76% auto', fg: '#fff' },
        { label: 'Object', img: '../../assets/work/04/guide-objects.png', bg: '#FBF6F3', fit: 'auto 84%', pos: '50% 60%' },
      ],
      font: {
        family: 'Archivo', css: '"Archivo", "Inter", sans-serif', stretch: '125%', color: '#1D2FB6',
        role: 'Display Font', weights: [['Bold', 700], ['ExtraBold', 800], ['Black', 900]],
        desc: '<b>Archivo Expanded</b> 넓고 묵직한 비례가 기울어진 아케이바이 워드마크와 맞닿는<br>영문 디스플레이 서체.<br><b>한글은 Pretendard</b>로 담백하게 받쳐 줍니다.',
      },
      colors: [
        { name: 'Akeiby Blue', hex: '1D2FB6', fg: '#fff', grow: 1.6 },
        { name: 'Object Orange', hex: 'F46F2E', fg: '#fff', grow: 1.3 },
        { name: 'Deep Violet', hex: '3F3A9E', fg: '#fff', grow: 1 },
        { name: 'Peach', hex: 'F5B695', fg: '#3B2418', grow: .9 },
        { name: 'Cream', hex: 'FBF6F3', fg: '#111', grow: .9, line: true },
      ],
    },
    '05': {
      name: 'SALOOM', bg: '#FFF8DC',
      // 로고: 받은 로고 이미지에서 배경만 투명하게 딴 것 · 캐릭터: 달걀 3종(졸림·웃음·뽀뽀)
      logos: [
        { label: 'Primary', img: '../../assets/work/05/guide-logo.png', bg: '#FFFFFF', fit: 'auto 80%' },
        { label: 'Symbol', img: '../../assets/work/05/guide-symbol.png', bg: '#F6D429', fit: 'auto 74%' },
        { label: 'Character', img: '../../assets/work/05/guide-eggs.png', bg: '#FFF3C4', fit: '86% auto' },
      ],
      // 서체: 산돌 오동통(로고·디스플레이, 산돌구름 라이선스라 웹폰트로 못 올림 → 글자 이미지) + 페이퍼로지(본문)
      font: {
        family: 'Sandoll 오동통', css: '"Pretendard Variable", sans-serif', kind: 'Rounded Display Font',
        role: 'Logo · Display', weights: [['Basic', 400]], img: '../../assets/work/05/guide-font-odong.png', ratio: '2154 / 310',
        sub: { family: 'Paperlogy', role: 'Body · Copy', img: '../../assets/work/05/guide-font-paper.png', ratio: '1517 / 180' },
        desc: '<b>Sandoll 오동통</b> 통통하고 둥근 획이 달걀 캐릭터와 같은 결의 디스플레이 서체로 로고·타이틀에 씁니다. 자간 -30. <b>Paperlogy</b>는 깔끔한 기하학 산세리프로 제품명·본문 카피를 받칩니다.',
      },
      colors: [
        { name: 'Yolk Yellow', hex: 'F6D429', fg: '#111', grow: 1.6 },
        { name: 'Ink Black', hex: '111111', fg: '#fff', grow: 1.3 },
        { name: 'Butter Cream', hex: 'FFF3C4', fg: '#111', grow: 1 },
        { name: 'Egg White', hex: 'FFFFFF', fg: '#111', grow: .9, line: true },
      ],
    },
    '06': {
      name: 'KARRI AIR', bg: '#EEF7FD',
      // 로고: 택 사진에서 따서 공식 로고 색(남색·빨강·파랑)으로 다시 칠함
      logos: [
        { label: 'Primary', img: '../../assets/work/06/guide-logo.png', bg: '#FFFFFF', fit: '78% auto' },
        { label: 'Reverse', img: '../../assets/work/06/guide-logo-w.png', bg: '#1D3274', fg: '#FFFFFF', fit: '78% auto' },
        { label: 'On Sky', img: '../../assets/work/06/guide-logo.png', bg: '#BFE4F7', fit: '78% auto' },
      ],
      // 서체: 확정 전 임시(Pretendard) → 실제 브랜드 서체 받으면 교체
      font: {
        family: 'Pretendard', css: '"Pretendard Variable", sans-serif', kind: 'Sans Serif Font',
        role: 'Copy · Label', weights: [['Regular', 400], ['Bold', 700]],
        desc: '<b>Pretendard</b> 탑승권처럼 또렷하게 읽히는 산세리프로 제품명·택·패키지 카피를 정리합니다.',
      },
      colors: [
        { name: 'Flight Navy', hex: '1D3274', fg: '#fff', grow: 1.6 },
        { name: 'Sky Blue', hex: 'BFE4F7', fg: '#1D3274', grow: 1.3 },
        { name: 'Wing Red', hex: 'D33A3F', fg: '#fff', grow: .9 },
        { name: 'Air Blue', hex: '1F6CB5', fg: '#fff', grow: .9 },
        { name: 'Cloud', hex: 'EEF7FD', fg: '#1D3274', grow: .9, line: true },
      ],
    },
    '07': {
      name: 'SIMPLEEF', bg: '#F6F0E2',
      // 로고: 받은 로고에서 모양만 따서 가장자리를 다시 매끈하게, 초록·크림·검정 3가지로 칠함
      logos: [
        { label: 'Primary', img: '../../assets/work/07/guide-logo.png', bg: '#FFFFFF', fit: '76% auto' },
        { label: 'Reverse', img: '../../assets/work/07/guide-logo-cream.png', bg: '#1B7F45', fg: '#FFFFFF', fit: '76% auto' },
        { label: 'On Orange', img: '../../assets/work/07/guide-logo-black.png', bg: '#FF5A1F', fit: '76% auto' },
      ],
      // 서체: 확정 전 임시(Pretendard) → 실제 브랜드 서체 받으면 교체
      font: {
        color: '#1B7F45', family: 'Pretendard', css: '"Pretendard Variable", sans-serif', kind: 'Sans Serif Font',
        role: 'Copy · Label', weights: [['Regular', 400], ['Bold', 700]],
        desc: '<b>Pretendard</b> 장식적인 로고 옆에서 제품명·카피를 담백하게 받쳐 주는 산세리프입니다.',
      },
      colors: [
        { name: 'Leaf Green', hex: '1B7F45', fg: '#fff', grow: 1.6 },
        { name: 'Deep Leaf', hex: '0E5A2F', fg: '#fff', grow: 1.1 },
        { name: 'Comfort Orange', hex: 'FF5A1F', fg: '#111', grow: 1.1 },
        { name: 'Terracotta', hex: 'C88B61', fg: '#111', grow: .9 },
        { name: 'Cream', hex: 'F6F0E2', fg: '#111', grow: .9, line: true },
      ],
    },
    '08': {
      name: 'PORMANN', bg: '#EFEFEF',
      // 로고: 받은 방패 엠블럼 그대로(투명 배경) · 바탕은 모두 다크 그레이로 통일
      logos: [
        { label: 'Wordmark', img: '../../assets/work/08/guide-wordmark.png', bg: '#1F1E1C', fg: '#FFFFFF', fit: '62% auto' },
        { label: 'Emblem', img: '../../assets/work/08/guide-logo.png', bg: '#1F1E1C', fg: '#FFFFFF', fit: 'auto 78%' },
        { label: 'Mono', img: '../../assets/work/08/guide-wordmark-black.png', bg: '#FFFFFF', fit: '74% auto' },
      ],
      // 서체: Sui Generis(로고·디스플레이) — Adobe Fonts 웹 프로젝트(bgk8xdk)로 불러옴
      font: {
        family: 'Sui Generis', css: '"sui-generis", sans-serif', kind: 'Display Font',
        role: 'Logo · Display', weights: [['Regular', 500]], color: '#1F1E1C', wide: true,
        desc: '<b>Sui Generis</b> 각진 모서리와 넓은 자폭이 자동차 엠블럼처럼 단단한 디스플레이 서체로, 로고·제품명에 씁니다. 자간 -20.',
      },
      colors: [
        { name: 'Meister Gold', hex: 'D9B160', fg: '#111', grow: 1.6 },
        { name: 'Dark Gray', hex: '1F1E1C', fg: '#fff', grow: 1.3 },
        { name: 'Flag Red', hex: 'B02623', fg: '#fff', grow: 1 },
        { name: 'Flag Yellow', hex: 'F2C522', fg: '#111', grow: 1 },
        { name: 'Chrome', hex: 'B9BCC2', fg: '#111', grow: .9 },
      ],
    },
  };

  window.mountGuide = function (el, id) {
    const g = window.GUIDES[id];
    if (!g) return false;
    const mask = `-webkit-mask-image:url(${LOGO});mask-image:url(${LOGO})`;
    el.classList.add('has-media', 'guide');
    if (g.bg) el.style.background = g.bg;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', `${g.name} 브랜드 가이드: 로고 ${g.logos.length}종, 폰트 ${g.font.family}, 컬러 ${g.colors.map(c => c.name + ' #' + c.hex).join(', ')}`);
    el.innerHTML = `
      <div class="gd" aria-hidden="true">
        <section class="gd-font">
          <span class="gd-pill">Font</span>
          <div class="gd-meta"><p>Aa<br>${g.font.kind || 'Sans Serif Font'}</p><p>${g.font.role}<br>${g.font.weights.map(([n, w]) => `<span style="font-family:${g.font.css.replace(/"/g, '&quot;')};font-stretch:${g.font.stretch};font-weight:${w}">${n}</span>`).join(' ')}</p></div>
          ${g.font.img
            ? `<p class="gd-type gd-type-img" style="aspect-ratio:${g.font.ratio}">${g.font.tint ? `<i class="gd-tint" style="background:${g.font.tint};-webkit-mask-image:url('${g.font.img}');mask-image:url('${g.font.img}')"></i>` : `<img src="${g.font.img}" alt="">`}</p>`
            : `<p class="gd-type${g.font.wide ? ' gd-type--wide' : ''}" style="font-family:${g.font.css.replace(/"/g, '&quot;')};font-stretch:${g.font.stretch}${g.font.color ? ';color:' + g.font.color : ''}">${g.font.family}</p>`}
          ${g.font.sub ? `<div class="gd-sub"><small>${g.font.sub.role}</small><p style="aspect-ratio:${g.font.sub.ratio}"><img src="${g.font.sub.img}" alt=""></p></div>` : ''}
          <p class="gd-desc">${g.font.desc}</p>
        </section>
        <section class="gd-logo">
          <span class="gd-pill">Logo</span>
          <div class="gd-logos">${g.logos.map(l => l.img
            ? `<div class="gd-lt gd-lt-img" style="background:${l.bg} url(${l.img}) ${l.pos || 'center'}/${l.fit || 'cover'} no-repeat"><small${l.fg ? ` style="color:${l.fg}"` : ''}>${l.label}</small></div>`
            : `<div class="gd-lt" style="background:${l.bg};color:${l.fg}"><small>${l.label}</small><i style="${mask}"></i></div>`).join('')}</div>
        </section>
        <section class="gd-color">
          <span class="gd-pill">Color</span>
          <div class="gd-sw">${g.colors.map(c => `<div style="${c.check ? `--ck:#${c.check}33` : `background:#${c.hex}`};color:${c.fg};flex-grow:${c.grow}"${c.line || c.check ? ` class="${c.check ? 'is-check' : 'is-line'}"` : ''}><span>${c.name}</span><span>${c.hex}</span></div>`).join('')}</div>
        </section>
      </div>`;
    return true;
  };
})();
