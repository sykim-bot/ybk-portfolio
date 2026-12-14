/* 홈 카드용 아케이 로고 모션 — 상세 페이지 릴 첫 장면(reel.js)과 같은 움직임을 짧게 반복
   글자 한 자씩 올라옴 → ® → 블루가 아래서 차오름 → 잠시 멈춤 → 글자 위로 빠짐 → 블루도 위로 빠짐 → 반복
   mountLogoMotion(el): el 안을 모션으로 채움. 움직임 줄이기 설정이면 블루 바탕 로고 한 장면으로 멈춤. */
(() => {
  const LOGO = { w: 1586, h: 395, word: '../../assets/brand/akei-wordmark.png', wordW: 1458, r: '../../assets/brand/akei-r.png', rX: 1484, rW: 102, cuts: [[0, 461], [461, 912], [912, 1298], [1298, 1458]] };
  const CYCLE = 3.9;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const out3 = p => 1 - Math.pow(1 - p, 3);
  const out5 = p => 1 - Math.pow(1 - p, 5);
  const io3 = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const lerp = (a, b, p) => a + (b - a) * p;
  // 브랜드 모션은 운영체제의 '움직임 줄이기' 설정과 상관없이 항상 재생 (작고 부드러운 반복 모션이라 사용자 결정으로 예외)
  const reduce = false;
  const mask = u => `-webkit-mask-image:url(${u});mask-image:url(${u})`;

  window.mountLogoMotion = function (el) {
    const logoHTML = `<div class="lm-logo">${LOGO.cuts.map(([a, b]) => `<span class="lm-sl" data-a="${a}" data-b="${b}"><i style="${mask(LOGO.word)}"></i></span>`).join('')}<span class="lm-whole"><i style="${mask(LOGO.word)}"></i></span><span class="lm-rr"><i style="${mask(LOGO.r)}"></i></span></div>`;
    el.classList.add('has-media', 'lm-host');
    el.insertAdjacentHTML('beforeend', `<div class="reel-stage lm" aria-hidden="true"><div class="lm-l lm-a">${logoHTML}</div><div class="lm-l lm-b">${logoHTML}</div></div>`);

    const blue = el.querySelector('.lm-b'), logos = [...el.querySelectorAll('.lm-logo')];
    const wholes = logos.map(l => l.querySelector('.lm-whole'));
    const boxes = logos.map(l => [...l.querySelectorAll('.lm-sl')]);
    const slices = logos.map(l => [...l.querySelectorAll('.lm-sl i')]);
    const marks = logos.map(l => l.querySelector('.lm-rr i'));

    function layout() {
      const r = el.getBoundingClientRect(), W = r.width, H = r.height;
      const k = Math.round(Math.min(W * .66, H * 1.2)) / LOGO.w; // 정수 픽셀에 맞춰 조각 경계가 안 보이게
      el.style.setProperty('--lm-up', -Math.round(H * .24) + 'px'); // 호버 시 남는 위쪽 52%의 가운데로
      logos.forEach(lg => {
        lg.style.width = Math.round(LOGO.w * k) + 'px'; lg.style.height = Math.round(LOGO.h * k) + 'px';
        lg.style.left = Math.round((W - LOGO.w * k) / 2) + 'px'; lg.style.top = Math.round((H - LOGO.h * k) / 2) + 'px';
        lg.querySelector('.lm-whole').style.width = Math.round(LOGO.wordW * k) + 'px';
        lg.querySelectorAll('.lm-sl').forEach(sl => {
          const x0 = Math.round(+sl.dataset.a * k), x1 = Math.round(+sl.dataset.b * k);
          sl.style.left = x0 + 'px'; sl.style.width = (x1 - x0) + 'px';
          const i = sl.firstElementChild; i.style.width = Math.round(LOGO.wordW * k) + 'px'; i.style.left = -x0 + 'px';
        });
        const rr = lg.querySelector('.lm-rr'); rr.style.left = LOGO.rX * k + 'px'; rr.style.width = LOGO.rW * k + 'px';
      });
    }

    function render(t) {
      // 블루: 1.1–1.6 아래서 차오름, 3.0–3.5 위로 빠짐
      const wi = io3(seg(t, 1.1, 1.6)), wo = io3(seg(t, 3.0, 3.5));
      blue.style.clipPath = `inset(${(1 - wi) * 100}% 0 ${wo * 100}% 0)`;
      const settled = t >= .65 + 3 * .08 && t < 2.6;
      wholes.forEach(w => { w.style.visibility = settled ? '' : 'hidden'; });
      boxes.forEach(list => list.forEach(b => { b.style.visibility = settled ? 'hidden' : ''; }));
      slices.forEach(list => list.forEach((i, n) => {
        const inP = out5(seg(t, .1 + n * .08, .65 + n * .08));
        const outP = io3(seg(t, 2.6 + n * .05, 2.95 + n * .05));
        i.style.transform = `translateY(${(1 - inP) * 105 - outP * 105}%)`;
      }));
      marks.forEach(m => {
        const p = out3(seg(t, .6, .95)), o = io3(seg(t, 2.75, 3.0));
        m.style.opacity = p * (1 - o); m.style.transform = `scale(${lerp(.6, 1, p)}) rotate(${lerp(-90, 0, p)}deg)`;
      });
    }

    layout();
    new ResizeObserver(() => { layout(); render(clock); }).observe(el);
    let clock = 0, last = 0, raf = 0, playing = false;
    if (reduce) { clock = 2.0; render(clock); return; }
    function loop(now) {
      if (!playing) return;
      clock = (clock + Math.min(.05, (now - last) / 1000)) % CYCLE; last = now;
      render(clock); raf = requestAnimationFrame(loop);
    }
    const play = () => { if (playing) return; playing = true; last = performance.now(); raf = requestAnimationFrame(loop); };
    const pause = () => { playing = false; cancelAnimationFrame(raf); };
    render(0);
    // 화면에 보일 때만 재생. 탭이 숨었다가 다시 보이면 이어서 재생 (멈춘 채로 남지 않게)
    let seen = false;
    new IntersectionObserver(es => es.forEach(en => { seen = en.isIntersecting; seen && !document.hidden ? play() : pause(); }), { threshold: 0.2 }).observe(el);
    document.addEventListener('visibilitychange', () => { document.hidden ? pause() : seen && play(); });
    el.__seek = t => { pause(); clock = t; render(t); }; // 확인용
  };
})();
