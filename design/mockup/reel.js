// 영상 느낌 릴 (참고: this.design Rivian 소셜 콘텐츠 영상의 장면 흐름)
// assets/work/{번호}/reel/manifest.json 이 있으면 갤러리 첫 칸을 릴로 바꿈.
// 장면(한 바퀴 약 11초):
//  1 오프닝   0.0–2.2  흰 화면에 AKEI 글자가 한 자씩 아래에서 올라옴 → 블루가 아래서 차오르며 로고가 흰색으로 → 글자가 위로 빠짐
//  2 피드     2.0–4.0  폰 화면이 아래서 올라오고, 제품 피드가 채워진 뒤 위로 스크롤
//  3 타이포   4.0–4.9  블루 화면에 라인 이름(LIVING·MOVE·DERMA·HOMME·MOTOR·BY)이 한 단어씩 흩어져 등장
//  4 카드     4.9–5.8  타이포 화면이 세로 카드로 줄어들고, 카드 안에 제품 사진이 깔림
//  5 월       5.8–11   카메라가 빠지며 제품 카드 벽이 드러나고, 가운데 카드만 고정·나머지 열은 위아래로 흐름
// 화면에 보일 때만 재생. 움직임 줄이기면 5장면 정지 화면.
(function () {
  const WORDS = ['LIVING', 'MOVE', 'DERMA', 'HOMME', 'MOTOR', 'BY'];
  const WORD_POS = [[6, 7], [46, 21], [20, 35], [40, 49], [8, 63], [52, 78]]; // 카드 안 위치(%)
  const T = { s2: 2.2, s3: 4.2, s4: 5.1, s5: 6.0, end: 11.4 };
  // 로고: assets/brand/akei-logo.png (1586×395). 글자별로 자를 x 구간(같은 좌표계), ®는 따로
  const LOGO = { w: 1586, h: 395, word: '../../assets/brand/akei-wordmark.png', wordW: 1458,
    r: '../../assets/brand/akei-r.png', rX: 1484, rW: 102,
    cuts: [[0, 461], [461, 912], [912, 1298], [1298, 1458]] };
  const HERO_CARD = 'living-02'; // 4장면 가운데 카드 제품
  // 브랜드 모션은 운영체제의 '움직임 줄이기' 설정과 상관없이 항상 재생 (작고 부드러운 반복 모션이라 사용자 결정으로 예외)
  const reduce = false;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const out3 = p => 1 - Math.pow(1 - p, 3);
  const out5 = p => 1 - Math.pow(1 - p, 5);
  const io3 = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const lerp = (a, b, p) => a + (b - a) * p;

  window.mountReel = async function (el, id) {
    const base = `../../assets/work/${id}/reel/`;
    let list;
    try { const r = await fetch(base + 'manifest.json'); if (!r.ok) return false; list = await r.json(); } catch (_) { return false; }
    const src = it => base + it.file;
    const center = list.find(it => it.file.startsWith(HERO_CARD)) || list[0];
    const others = list.filter(it => it !== center);
    const lineName = l => (l || '').toUpperCase();

    el.classList.add('has-media', 'reel');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', `아케이 제품 모음 영상: ${[...new Set(list.map(i => lineName(i.line)))].join(', ')} 라인 ${list.length}종`);

    // 5장면 월: 열마다 카드 6장 (다섯 장 중 한 장은 블루 라인 카드)
    const COLS = 11, PER = 6;
    let n = 0;
    const cols = Array.from({ length: COLS }, (_, c) => {
      const cards = Array.from({ length: PER }, (_, k) => {
        if ((c * 3 + k) % 5 === 2) return `<div class="rl-wc rl-wc-type"><b>${WORDS[(c + k) % WORDS.length]}</b><i class="rl-mark"></i></div>`;
        const it = others[n++ % others.length];
        return `<div class="rl-wc"><img src="${src(it)}" alt=""></div>`;
      }).join('');
      return `<div class="rl-col">${cards}</div>`;
    }).join('');

    const logoHTML = `<div class="rl-logo">${LOGO.cuts.map(([a, b]) => `<span class="rl-sl" data-a="${a}" data-b="${b}"><i style="-webkit-mask-image:url(${LOGO.word});mask-image:url(${LOGO.word})"></i></span>`).join('')}<span class="rl-whole"><i style="-webkit-mask-image:url(${LOGO.word});mask-image:url(${LOGO.word})"></i></span><span class="rl-rr"><i style="-webkit-mask-image:url(${LOGO.r});mask-image:url(${LOGO.r})"></i></span></div>`;

    el.innerHTML = `
      <div class="reel-stage rl" aria-hidden="true">
        <div class="rl-s1"><div class="rl-l rl-l-a">${logoHTML}</div><div class="rl-l rl-l-b">${logoHTML}</div></div>
        <div class="rl-s2">
          <div class="rl-phone">
            <div class="rl-pbar"><span>9:41</span><i></i></div>
            <div class="rl-phead"><img src="../../assets/brand/akei-logo.png" alt=""><span>${list.length} products</span></div>
            <div class="rl-feedwrap"><div class="rl-feed">${list.slice(0, 18).map((it, k) => `<img src="${src(it)}" alt="" data-k="${k}">`).join('')}</div></div>
          </div>
        </div>
        <div class="rl-s5"><div class="rl-wall">${cols}</div></div>
        <div class="rl-card">
          <img class="rl-card-img" src="${src(center)}" alt="">
          <div class="rl-words">${WORDS.map((w, k) => `<span style="left:${WORD_POS[k][0]}%;top:${WORD_POS[k][1]}%">${w}</span>`).join('')}</div>
        </div>
      </div>`;

    const $ = s => el.querySelector(s);
    const s1 = $('.rl-s1'), wipe = $('.rl-l-b'), logos = [...el.querySelectorAll('.rl-logo')];
    const wholes = logos.map(lg => lg.querySelector('.rl-whole')), sliceBoxes = logos.map(lg => [...lg.querySelectorAll('.rl-sl')]);
    const slices = logos.map(lg => [...lg.querySelectorAll('.rl-sl i')]), marks = logos.map(lg => lg.querySelector('.rl-rr i'));
    const s2 = $('.rl-s2'), phone = $('.rl-phone'), feed = $('.rl-feed'), feedImgs = [...el.querySelectorAll('.rl-feed img')];
    const s5 = $('.rl-s5'), wall = $('.rl-wall'), colEls = [...el.querySelectorAll('.rl-col')];
    const card = $('.rl-card'), cardImg = $('.rl-card-img'), words = $('.rl-words'), wordEls = [...el.querySelectorAll('.rl-words span')];
    colEls[(COLS - 1) / 2].children[2].style.visibility = 'hidden'; // 가운데 자리는 떠 있는 카드가 대신함

    // 크기 (칸 크기에 맞춰 다시 계산)
    let W = 0, H = 0, L = {};
    function layout() {
      const r = el.getBoundingClientRect(); W = r.width; H = r.height;
      const sq = Math.min(H * .62, W * .7);
      const ph = H * .96, pw = Math.min(ph * .48, W * .8);
      const ch = H * .44, cw = ch * .6, gap = Math.max(8, H * .03);
      const ch4 = H * .8, cw4 = Math.min(ch4 * .5625, W * .8);
      L = { sq, ph, pw, ch, cw, gap, ch4, cw4, zoom0: ch4 / ch };
      const k = Math.round(Math.min(W * .56, H * 1.5)) / LOGO.w; // 로고 크기 (경계가 픽셀에 맞게 정수로)
      logos.forEach(lg => {
        lg.style.width = Math.round(LOGO.w * k) + 'px'; lg.style.height = Math.round(LOGO.h * k) + 'px';
        lg.style.left = Math.round((W - LOGO.w * k) / 2) + 'px'; lg.style.top = Math.round((H - LOGO.h * k) / 2) + 'px';
        const wh = lg.querySelector('.rl-whole'); wh.style.width = Math.round(LOGO.wordW * k) + 'px';
        lg.querySelectorAll('.rl-sl').forEach(sl => {
          const a = +sl.dataset.a, b = +sl.dataset.b;
          const x0 = Math.round(a * k), x1 = Math.round(b * k); sl.style.left = x0 + 'px'; sl.style.width = (x1 - x0) + 'px';
          const i = sl.firstElementChild; i.style.width = Math.round(LOGO.wordW * k) + 'px'; i.style.left = -x0 + 'px';
        });
        const rr = lg.querySelector('.rl-rr'); rr.style.left = LOGO.rX * k + 'px'; rr.style.width = LOGO.rW * k + 'px';
      });
      phone.style.width = pw + 'px'; phone.style.height = ph + 'px';
      colEls.forEach((c, i) => {
        const k = i - (COLS - 1) / 2;
        c.style.width = cw + 'px';
        c.style.left = (W / 2 + k * (cw + gap) - cw / 2) + 'px';
        c.style.gap = gap + 'px';
        [...c.children].forEach(x => { x.style.height = ch + 'px'; x.style.fontSize = cw * .125 + 'px'; });
      });
    }
    const show = (node, on) => { node.style.visibility = on ? 'visible' : 'hidden'; };

    function render(t, drift = true) {
      // 1 오프닝
      show(s1, t < T.s2);
      if (t < T.s2) {
        // 글자 한 자씩 올라옴(0.05–0.75) → 블루가 아래서 차오름(0.95–1.45) → 글자 위로 빠짐(1.75–2.15)
        const wp = io3(seg(t, .95, 1.45));
        wipe.style.clipPath = `inset(${(1 - wp) * 100}% 0 0 0)`;
        // 글자가 다 자리 잡은 동안은 잘린 조각 대신 통 로고 한 장 (조각 경계선이 보이지 않게)
        const settled = t >= .6 + 3 * .08 && t < 1.75;
        wholes.forEach(w => { w.style.visibility = settled ? '' : 'hidden'; });
        sliceBoxes.forEach(list => list.forEach(b => { b.style.visibility = settled ? 'hidden' : ''; }));
        slices.forEach(list => list.forEach((i, n) => {
          const inP = out5(seg(t, .05 + n * .08, .6 + n * .08));
          const outP = io3(seg(t, 1.75 + n * .05, 2.1 + n * .05));
          i.style.transform = `translateY(${(1 - inP) * 105 - outP * 105}%)`;
        }));
        marks.forEach(m => {
          const p = out3(seg(t, .55, .9)), o = io3(seg(t, 1.9, 2.15));
          m.style.opacity = p * (1 - o); m.style.transform = `scale(${lerp(.6, 1, p)}) rotate(${lerp(-90, 0, p)}deg)`;
        });
              }
      // 2 피드
      const inS2 = t >= T.s2 && t < T.s3;
      show(s2, inS2);
      if (inS2) {
        const r0 = t - T.s2, rise = out3(seg(r0, 0, .55)), lift = io3(seg(r0, 1.0, 1.9));
        phone.style.transform = `translate(-50%, ${lerp(H, H * .18, rise) - lift * H * .14}px)`;
        feedImgs.forEach(img => {
          const k = +img.dataset.k;
          const p = out3(seg(r0, .35 + k * .035, .6 + k * .035));
          img.style.opacity = p; img.style.transform = `scale(${lerp(.7, 1, p)})`;
        });
        feed.style.transform = `translateY(${-lift * L.ph * .4}px)`;
      }
      // 3·4 타이포 → 카드 (5장면에서는 가운데 고정 카드)
      const onCard = t >= T.s3;
      show(card, onCard);
      if (onCard) {
        const shrink = io3(seg(t, T.s4, T.s4 + .7));
        const zoom = io3(seg(t, T.s5, T.s5 + .9));
        let cw = lerp(W, L.cw4, shrink), ch = lerp(H, L.ch4, shrink);
        if (t >= T.s5) { cw = lerp(L.cw4, L.cw, zoom); ch = lerp(L.ch4, L.ch, zoom); }
        card.style.width = cw + 'px'; card.style.height = ch + 'px';
        card.style.borderRadius = lerp(0, 12, shrink) + 'px';
        words.style.fontSize = Math.min(ch * .09, cw * .095) + 'px';
        wordEls.forEach((w, k) => {
          const p = out3(seg(t, T.s3 + .06 + k * .12, T.s3 + .26 + k * .12));
          w.style.opacity = k === WORDS.length - 1 && t < T.s3 + .88 ? p * .35 : p;
          w.style.transform = `translateY(${lerp(40, 0, p)}%)`;
        });
        cardImg.style.opacity = out3(seg(t, T.s4 + .35, T.s4 + .75));
        words.style.opacity = 1 - seg(t, T.s5 + .4, T.s5 + .9);
      }
      // 5 월
      show(s5, t >= T.s5);
      if (t >= T.s5) {
        wall.style.transform = `scale(${lerp(L.zoom0, 1, io3(seg(t, T.s5, T.s5 + .9)))})`;
        const run = drift ? t - T.s5 : 0;
        colEls.forEach((c, i) => {
          const k = i - (COLS - 1) / 2;
          const stagger = (Math.abs(k) % 2) * (L.ch + L.gap) * .5;
          const y0 = H / 2 - L.ch / 2 - 2 * (L.ch + L.gap) - stagger;
          const speed = k === 0 ? 0 : (k % 2 ? 1 : -1) * H * (.045 + (Math.abs(k) % 3) * .012);
          c.style.transform = `translateY(${y0 + speed * run}px)`;
        });
      }
      el.style.setProperty('--rl-fade', seg(t, T.end - .35, T.end));
    }

    layout();
    let clock = 0, last = 0, raf = 0, playing = false;
    new ResizeObserver(() => { layout(); render(clock, !reduce); }).observe(el);
    if (reduce) { clock = T.s5 + 1.2; render(clock, false); return true; }

    function loop(now) {
      if (!playing) return;
      clock = (clock + Math.min(.05, (now - last) / 1000)) % T.end; last = now;
      render(clock);
      raf = requestAnimationFrame(loop);
    }
    function play() { if (playing) return; playing = true; last = performance.now(); raf = requestAnimationFrame(loop); }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    render(0);
    new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? play() : pause()), { threshold: 0.25 }).observe(el);
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : (el.getBoundingClientRect().top < innerHeight && play()));
    el.__seek = t => { pause(); clock = t; render(t); }; // 확인용: 특정 시점 멈춤
    return true;
  };
})();
