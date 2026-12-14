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
        desc: '<b>Archivo Expanded</b> 넓고 단단한 비례가 아케이 로고와 맞닿는 영문 디스플레이 서체. <b>한글은 Pretendard</b>로 같은 무게감을 맞춥니다.',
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
        family: 'Fredoka', css: '"Fredoka", "Inter", sans-serif', stretch: '100%', color: '#F06EA0',
        role: 'Display Font', weights: [['Medium', 500], ['SemiBold', 600], ['Bold', 700]],
        desc: '<b>Fredoka</b> 둥글고 통통한 획이 곰 캐릭터의 말랑한 인상과 맞닿는 영문 디스플레이 서체. <b>한글은 Pretendard</b>로 또렷하게 받쳐 줍니다.',
      },
      colors: [
        { name: 'Lovel Pink', hex: 'F48BB4', fg: '#fff', grow: 1.6 },
        { name: 'Sky Blue', hex: '5ACDFE', fg: '#fff', grow: 1.3 },
        { name: 'Honey Beige', hex: 'E6BE8A', fg: '#3B2418', grow: 1 },
        { name: 'Cocoa', hex: '4A2E22', fg: '#fff', grow: .9 },
        { name: 'Cream', hex: 'FFF7F0', fg: '#111', grow: .9, line: true },
      ],
    },
    '03': {
      name: 'SAMURE', bg: '#FBE6EE',
      // 로고: 하트 엠블럼·워드마크(받은 로고 파일), 캐릭터(WEJI 일러스트)
      logos: [
        { label: 'Emblem', img: '../../assets/work/03/guide-heart.png', bg: '#FFFFFF', fit: 'auto 185%', pos: '50% 52%' },
        { label: 'Wordmark', img: '../../assets/work/03/guide-wordmark.png', bg: '#FFFFFF', fit: '88% auto' },
        { label: 'Character', img: '../../assets/work/03/g05.png', bg: '#FFFFFF', fit: 'auto 100%', pos: 'center bottom' },
      ],
      font: {
        family: 'Cinzel', kind: 'Serif Font', css: '"Cinzel", "Times New Roman", serif', stretch: '100%', color: '#DE598C',
        role: 'Display Font', weights: [['Regular', 400], ['SemiBold', 600], ['Bold', 700]],
        desc: '<b>Cinzel</b> 비석에 새긴 듯한 대문자 세리프가 사뮤르 로고의 고전적인 인상과 맞닿는 영문 디스플레이 서체. <b>한글은 Pretendard</b>로 담백하게 받쳐 줍니다.',
      },
      colors: [
        { name: 'Samure Pink', hex: 'DE598C', fg: '#fff', grow: 1.6 },
        { name: 'Rose Red', hex: 'C9364F', fg: '#fff', grow: 1.3 },
        { name: 'Antique Gold', hex: 'C9A063', fg: '#3B2418', grow: 1 },
        { name: 'Tag Lime', hex: 'D4F03C', fg: '#2F3A05', grow: .9 },  // 리유저블백 하트 택 색 (사진에서 뽑음)
        { name: 'White', hex: 'FFFFFF', fg: '#111', grow: .9, line: true },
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
          <p class="gd-type" style="font-family:${g.font.css.replace(/"/g, '&quot;')};font-stretch:${g.font.stretch}${g.font.color ? ';color:' + g.font.color : ''}">${g.font.family}</p>
          <p class="gd-desc">${g.font.desc}</p>
        </section>
        <section class="gd-logo">
          <span class="gd-pill">Logo</span>
          <div class="gd-logos">${g.logos.map(l => l.img
            ? `<div class="gd-lt gd-lt-img" style="background:${l.bg} url(${l.img}) ${l.pos || 'center'}/${l.fit || 'cover'} no-repeat"><small>${l.label}</small></div>`
            : `<div class="gd-lt" style="background:${l.bg};color:${l.fg}"><small>${l.label}</small><i style="${mask}"></i></div>`).join('')}</div>
        </section>
        <section class="gd-color">
          <span class="gd-pill">Color</span>
          <div class="gd-sw">${g.colors.map(c => `<div style="background:#${c.hex};color:${c.fg};flex-grow:${c.grow}"${c.line ? ' class="is-line"' : ''}><span>${c.name}</span><span>${c.hex}</span></div>`).join('')}</div>
        </section>
      </div>`;
    return true;
  };
})();
