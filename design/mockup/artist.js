// 작가 소개 카드: ARTISTS[작업번호]가 있으면 갤러리 04 칸(가로 4:3)을 작가 정보 + 작품 격자로 채움
// 틀 참고: 포트폴리오 한 장(왼쪽 위 작은 제목·한 줄 설명, 가운데 작품 격자, 오른쪽 세로 이름, 오른쪽 아래 꼬리말)
// 작품 이미지는 assets/work/{번호}/artist-01.jpg … 순서대로. 없는 칸은 작품 이름만 적힌 빈 칸으로 남음.
(function () {
  window.ARTISTS = {
    '03': {
      label: 'Artist', name: '웨지', en: 'WEJI', role: '일러스트레이터',
      desc: '환상 속에서 반짝이는 것들을 꽃과 별로 그려내는 일러스트레이터. 사뮤르 원통 패키지의 일러스트를 그렸습니다.',
      works: ['사뮤르 이너뷰티 홍삼스틱', '개인 작업', '개인 작업', '개인 작업', '개인 작업', '개인 작업',
              '쿠키런: 브레이버스 TCG', '쿠키런: 브레이버스 TCG', '쿠키런: 브레이버스 TCG', '쿠키런: 브레이버스 TCG', '쿠키런: 브레이버스 TCG', '쿠키런: 브레이버스 TCG'],
      link: { text: 'Instagram @wedjigamja', href: 'https://www.instagram.com/wedjigamja/' },
      accent: '#C9647E',
      avatar: { img: 'artist-avatar.png', pos: 'center', size: 'cover' },  // 인스타 프로필처럼 동그라미 안에 사뮤르 일러스트 얼굴
    },
  };

  window.mountArtist = function (el, id) {
    const a = window.ARTISTS[id];
    if (!a) return false;
    el.classList.add('has-media', 'artist');
    el.style.setProperty('--ac', a.accent || '#C9647E');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', `작가 소개: ${a.role} ${a.name}(${a.en})`);
    const base = `../../assets/work/${id}/artist-`;
    el.innerHTML = `
      <div class="at">
        <header class="at-head">
          <p class="at-label">${a.label}</p>
          <p class="at-desc">${a.desc}</p>
        </header>
        <ul class="at-grid">${a.works.map((w, i) => { const o = typeof w === 'string' ? { t: w } : w; // 세로 그림은 fit:'contain'으로 자르지 않고 bg 색으로 양옆을 채움
          return `
          <li${o.bg ? ` style="background:${o.bg}"` : ''}><img alt="${o.t}" loading="lazy" src="${base}${String(i + 1).padStart(2, '0')}.jpg" onerror="this.remove()"${o.fit ? ` style="object-fit:${o.fit}"` : ''}><span>${o.t}</span></li>`; }).join('')}
        </ul>
        <p class="at-side" aria-hidden="true">${a.avatar ? `<em class="at-avatar" style="background-image:url('../../assets/work/${id}/${a.avatar.img}');background-position:${a.avatar.pos};background-size:${a.avatar.size}"></em>` : ''}<b>${a.name}</b><i class="at-bar"></i><span>${a.role} · ${a.en}</span></p>
        <a class="at-foot" href="${a.link.href}" target="_blank" rel="noopener">${a.link.text} ↗</a>
      </div>`;
    return true;
  };
})();
