// 푸러블 캐릭터 모션 (갤러리 01)
//  한 장씩 그린 3D 포즈 컷을 이어 붙여, 제자리에서 몸을 한 바퀴 돌고 → 톡 뛰어올라 포즈를 바꾸는 짧은 애니메이션
//  포즈 컷: assets/work/{번호}/pose/*.png (배경 없는 PNG)
//  화면에 보일 때만 움직이고, 움직임 줄이기 설정이면 정면 포즈 한 장으로 멈춤
(function () {
  const SETS = {
    '02': {
      bg: '#4FC6FF', floor: '#CDEFFF',
      // h: 서 있는 키를 1로 둔 상대 높이 · flip: 좌우 반전
      poses: {
        'cheek-kick': { h: 1.02 }, basket: { h: 1 }, detergent: { h: 1 }, towel: { h: 1 },
        'sit-towels': { h: .9 }, 'sit-laundry': { h: .9 }, lying: { h: .78 },
      },
      // [포즈, 머무는 시간(초), 들어오는 방식] hop = 톡 뛰어 바꾸기
      seq: [
        ['cheek-kick', 1.4], ['basket', 1.4, 'hop'], ['detergent', 1.4, 'hop'], ['towel', 1.4, 'hop'],
        ['sit-towels', 1.5, 'hop'], ['sit-laundry', 1.5, 'hop'], ['lying', 1.8, 'hop'],
      ],
    },
  };
  const TURN = .2, HOP = .5;
  // 브랜드 모션은 운영체제의 '움직임 줄이기' 설정과 상관없이 항상 재생 (작고 부드러운 반복 모션이라 사용자 결정으로 예외)
  const reduce = false;
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = t => t * t * (3 - 2 * t);

  window.mountPoohMotion = function (el, id) {
    const set = SETS[id];
    if (!set) return false;
    const base = `../../assets/work/${id}/pose/`;
    const names = Object.keys(set.poses);

    el.classList.add('has-media', 'pm-host');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', '푸러블 곰 캐릭터가 톡톡 뛰어오르며 빨래하는 여러 포즈로 바뀌는 애니메이션');
    // 비눗방울: 크기·속도·흔들림·깊이(흐림)를 조금씩 다르게
    const bubbles = Array.from({ length: 12 }, (_, k) => {
      const far = k % 3 === 0;
      return `<i class="pm-bub${far ? ' far' : ''}" style="left:${(k * 29 + 5) % 94}%;--s:${far ? .45 + (k % 4) * .08 : .7 + (k * 7 % 5) * .2};--d:${(far ? 13 : 8) + (k * 5 % 7)}s;--o:${-((k * 2.3) % 14).toFixed(1)}s;--sw:${2 + k % 4}%;--sd:${2.6 + (k % 5) * .5}s;--rot:${k * 47}deg"><b></b></i>`;
    }).join('');
    el.insertAdjacentHTML('beforeend', `
      <div class="reel-stage pm" aria-hidden="true" style="--pm-bg:${set.bg};--pm-floor:${set.floor}">
        <div class="pm-heart" style="background-image:url(../../assets/work/${id}/heart.webp)"></div>
        <div class="pm-grain"></div>
        <div class="pm-bubbles">${bubbles}</div>
        <div class="pm-shadow"></div>
        <div class="pm-body">${names.map(n => {
          const p = set.poses[n];
          return `<img src="${base}${p.file || n}.png" alt="" data-n="${n}" decoding="async"${p.flip ? ' class="pm-flip"' : ''}>`;
        }).join('')}</div>
      </div>`);
    const stage = el.querySelector('.pm'), body = stage.querySelector('.pm-body'), shadow = stage.querySelector('.pm-shadow');
    const imgs = Object.fromEntries([...body.children].map(i => [i.dataset.n, i]));
    const ar = {}; // 각 컷의 가로/세로 비율

    // 시간표: 각 장면의 시작 시각
    let T = 0;
    const steps = set.seq.map(([n, hold, how]) => { const d = how === 'turn' ? TURN : how === 'hop' ? HOP : 0; const s = { n, how, at: T, d, hold }; T += d + hold; return s; });
    const CYCLE = T + HOP; // 마지막 포즈 → 정면으로 다시 뛰어 돌아옴

    let W = 0, H = 0, unit = 0, cur = '';
    function layout() {
      const r = el.getBoundingClientRect(); W = r.width; H = r.height;
      unit = Math.min(H * .66, W * (H > W * 1.3 ? .66 : .5)); // 서 있는 키 (세로로 긴 카드에서는 폭을 더 씀)
      names.forEach(n => { const i = imgs[n], h = unit * set.poses[n].h; i.style.height = h + 'px'; i.style.width = ar[n] ? h * ar[n] + 'px' : 'auto'; });
      shadow.style.width = unit * .62 + 'px'; shadow.style.height = unit * .07 + 'px';
    }
    // 컷 비율 읽기: 위의 W·H·layout이 준비된 뒤에 연결 (사진이 캐시돼 바로 뜨는 재방문에서도 오류 없게)
    Object.entries(imgs).forEach(([n, i]) => { const f = () => { ar[n] = i.naturalWidth / i.naturalHeight; layout(); }; i.complete && i.naturalWidth ? f() : i.addEventListener('load', f); });
    function show(n) { if (n === cur) return; if (cur) imgs[cur].classList.remove('on'); imgs[n].classList.add('on'); cur = n; }

    // 한 순간의 모습: 위로 뜬 높이(y), 가로·세로 늘어남(sx, sy), 기울기(rot)
    function frame(t) {
      t = ((t % CYCLE) + CYCLE) % CYCLE;
      let k = steps.length - 1;
      for (let j = 0; j < steps.length; j++) if (t >= steps[j].at) k = j;
      let s = steps[k], u = t - s.at, prev = steps[(k - 1 + steps.length) % steps.length].n;
      let back = false;
      if (t >= T) { s = { how: 'hop', d: HOP, n: steps[0].n }; u = t - T; prev = steps[steps.length - 1].n; back = true; }
      let y = 0, sx = 1, sy = 1, rot = 0, name = s.n;
      if (u < s.d) {
        const p = u / s.d;
        if (s.how === 'turn') { // 몸 돌리기: 가로로 살짝 좁아졌다가 다음 면으로
          const q = Math.sin(p * Math.PI); sx = 1 - .16 * q; sy = 1 + .02 * q; y = .015 * q;
          name = p < .5 ? prev : s.n;
        } else { // 톡 뛰기: 웅크림 → 위로 늘어나며 뜸 → 꼭대기에서 포즈 교체 → 착지 찌그러짐 → 출렁 멈춤
          if (p < .18) { const q = ease(p / .18); sy = 1 - .1 * q; sx = 1 + .08 * q; }
          else if (p < .62) { const q = (p - .18) / .44; y = Math.sin(q * Math.PI) * .16; const st = Math.sin(q * Math.PI * .5 + Math.PI * .25); sy = .9 + .18 * clamp(1 - q * 1.6) + .08 * (1 - st); sx = 1.08 - .14 * clamp(1 - q * 1.6); rot = (k % 2 ? 1 : -1) * 4 * Math.sin(q * Math.PI); }
          else if (p < .78) { const q = (p - .62) / .16; sy = 1 - .12 * Math.sin(q * Math.PI); sx = 1 + .1 * Math.sin(q * Math.PI); }
          else { const q = (p - .78) / .22; sy = 1 + .03 * Math.sin(q * Math.PI) * (1 - q); sx = 1 - .02 * Math.sin(q * Math.PI) * (1 - q); }
          name = p < .4 ? prev : s.n;
        }
      } else if (!back) { // 머무는 동안: 숨쉬듯 살랑
        const v = u - s.d;
        sy = 1 + .012 * Math.sin(v * 5.2); sx = 1 - .008 * Math.sin(v * 5.2); rot = 1.4 * Math.sin(v * 2.6 + k);
      }
      show(name);
      body.style.transform = `translate(-50%, ${-y * unit}px) rotate(${rot}deg) scale(${sx}, ${sy})`;
      const lift = clamp(y / .16);
      shadow.style.transform = `translateX(-50%) scale(${1 - .4 * lift}, ${1 - .3 * lift})`;
      shadow.style.opacity = 1 - .45 * lift;
    }

    new ResizeObserver(layout).observe(el);
    layout();
    if (reduce) { frame(.5); return true; }

    let t0 = null, acc = 0, raf = 0, vis = false;
    const tick = now => { if (t0 === null) t0 = now - acc * 1000; acc = (now - t0) / 1000; frame(acc); raf = requestAnimationFrame(tick); };
    const play = () => { if (!raf && vis && !document.hidden) { t0 = null; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; vis ? play() : stop(); }, { threshold: .2 }).observe(el);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : play());
    el.__seek = s => { stop(); acc = s; frame(s); };
    frame(0);
    return true;
  };
  // 대표 이미지(로고) + 떠오르는 비눗방울: 홈 카드 등에서 사용
  window.mountPoohHero = function (el, id, alt, file) {
    el.classList.add('has-media', 'ph-hero');
    el.innerHTML = `<img class="slot-media" src="../../assets/work/${id}/${file || 'hero.jpg'}" alt="${alt || ''}" decoding="async">`;
    const hb = document.createElement('div'); hb.className = 'hero-bubbles reel-stage'; hb.setAttribute('aria-hidden', 'true');
    hb.innerHTML = '<div class="pm-bubbles">' + Array.from({ length: 9 }, (_, k) => {
      const far = k % 3 === 0;
      return `<i class="pm-bub${far ? ' far' : ''}" style="left:${(k * 37 + 7) % 88}%;--s:${far ? .5 + (k % 3) * .1 : .8 + (k * 7 % 5) * .18};--d:${(far ? 15 : 10) + (k * 5 % 6)}s;--o:${-((k * 2.9) % 15).toFixed(1)}s;--sw:${2 + k % 3}%;--sd:${3 + (k % 4) * .6}s;--rot:${k * 53}deg"><b></b></i>`;
    }).join('') + '</div>';
    el.appendChild(hb);
    return true;
  };
})();
