// 왼쪽 위 YBK 로고 둘레에 동글동글한 눈이 잔잔히 내림
// 로고 둘레의 작은 캔버스에만 그리고(초당 30번), 탭이 가려지면 멈춤
(() => {
  const logo = document.querySelector('.site-header .logo');
  if (!logo) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const cv = document.createElement('canvas'); cv.className = 'logo-snow'; cv.setAttribute('aria-hidden', 'true');
  const g = cv.getContext('2d');
  let W, H, k, fs, flakes, raf = 0, last = 0;

  // z: 0 멀리(작고 느리고 흐림) → 1 가까이
  const flake = any => { const z = Math.random() ** 1.6; return { x: Math.random() * W, y: any ? Math.random() * H : -3, z, r: fs * (.04 + z * .055), v: fs * (.2 + z * .28), a: .7 + z * .3, p: Math.random() * 6.3, w: .5 + Math.random() * .7 }; };
  function build() {
    const b = logo.getBoundingClientRect(); fs = parseFloat(getComputedStyle(logo).fontSize);
    const l = Math.min(fs * 1.1, b.left), t = Math.max(0, b.top);
    W = Math.ceil(b.width + l + fs * 1.1); H = Math.ceil(t + b.height + fs * .9);
    k = Math.min(3, devicePixelRatio || 1); cv.width = W * k; cv.height = H * k;
    cv.style.cssText = `left:${-l}px;top:${-t}px;width:${W}px;height:${H}px`;
    flakes = Array.from({ length: Math.round(W / 7) }, () => flake(true));
  }
  function draw(dt) {
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#fff';
    flakes.forEach((f, i) => {
      f.p += dt * f.w; f.y += f.v * dt; f.x += Math.sin(f.p) * fs * .1 * dt;
      if (f.y > H) f = flakes[i] = flake(false);
      const edge = Math.min(1, f.x / (fs * .7), (W - f.x) / (fs * .7), (H - f.y) / (fs * .8));  // 가장자리로 갈수록 스르르 사라짐
      if (edge <= 0) return;
      g.globalAlpha = f.a * edge; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.3); g.fill();
    });
  }
  function loop(t) {
    raf = requestAnimationFrame(loop);
    if (t - last < 31) return;
    draw(Math.min(.05, (t - last) / 1000)); last = t;
  }
  function start() {
    cancelAnimationFrame(raf);
    if (still.matches) draw(0); else if (!document.hidden) raf = requestAnimationFrame(loop);
  }
  document.fonts.ready.then(() => {
    logo.appendChild(cv); build(); start();
    let w = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; build(); start(); } });
    document.addEventListener('visibilitychange', start);
    still.addEventListener('change', start);
  });
})();
