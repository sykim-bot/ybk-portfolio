// 사뮤르 반짝이: 반짝 별 · 떠오르는 글리터 · 가운데 하트 뒤 빛 · 하트 위로 지나가는 빛줄기
//  addSparkle(el, n)          : el 위에 반짝이 층을 얹음 (상세 대표 이미지·홈 카드 공용)
//  mountSamureHero(el, id, alt, file) : 카드에 대표 이미지 + 반짝이 (호버로 아래가 접혀도 로고가 가운데 유지: ph-hero)
(function () {
  const r = k => ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1; // 매번 같은 자리
  window.addSparkle = function (el, n) {
    const ns = n || 26, nd = Math.round(ns * .85);
    const sp = document.createElement('div'); sp.className = 'hero-sparkle'; sp.setAttribute('aria-hidden', 'true');
    const stars = Array.from({ length: ns }, (_, k) => `<i class="hs-star" style="left:${(r(k) * 96 + 2).toFixed(1)}%;top:${(r(k + 50) * 92 + 4).toFixed(1)}%;--z:${(.5 + r(k + 9) * 1.3).toFixed(2)};--d:${(2.2 + r(k + 3) * 2.6).toFixed(1)}s;--o:${(-r(k + 7) * 4).toFixed(1)}s"></i>`).join('');
    const dust = Array.from({ length: nd }, (_, k) => `<b class="hs-dust" style="left:${(r(k + 100) * 100).toFixed(1)}%;--z:${(.4 + r(k + 120) * .9).toFixed(2)};--d:${(9 + r(k + 140) * 8).toFixed(1)}s;--o:${(-r(k + 160) * 17).toFixed(1)}s;--x:${((r(k + 180) - .5) * 16).toFixed(1)}cqw"></b>`).join('');
    sp.innerHTML = `<div class="hs-glow"></div>${dust}${stars}<div class="hs-shine"></div>`;
    el.appendChild(sp);
    return sp;
  };
  window.mountSamureHero = function (el, id, alt, file) {
    el.classList.remove('ph'); el.classList.add('has-media', 'ph-hero');
    el.innerHTML = `<img class="slot-media" src="../../assets/work/${id}/${file || 'card.jpg'}" alt="${alt || ''}" decoding="async">`;
    addSparkle(el, 14);
    return true;
  };
})();
