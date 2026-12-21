// 사진·영상 자동 채우기 (this.design/work/riviansocialcontent 방식)
//  assets/work/{번호}/{칸이름}.(webp|jpg|jpeg|png) → 사진
//  assets/work/{번호}/{칸이름}.mp4               → 영상 (같은 이름 사진이 있으면 영상 밑에 깔림: 로딩 중에도 빈 칸 없음)
//  영상: 소리 없음 · 자동 반복 · 조작 버튼 없음 · 화면에 보일 때만 재생 · 움직임 줄이기면 정지(사진만)
(function () {
  const BASE = '../../assets/work/';
  const EXT = ['webp', 'jpg', 'jpeg', 'png'];
  // 윈도우 '애니메이션 효과 끄기'(동작 줄이기) 설정이어도 작업 영상은 재생 (소리 없는 짧은 루프라 그대로 보여줌)
  const reduce = false;

  // 파일이 없으면(404) 다음 확장자로, 서버가 잠깐 실패하면(503 등) 조금 뒤 다시 시도
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const loadOnce = url => new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = url; });
  const isMissing = async url => { try { const r = await fetch(url, { method: 'HEAD', cache: 'no-store' }); return r.status === 404 || r.status === 410; } catch (_) { return false; } };
  async function tryImage(url) {
    for (let n = 0; n < 3; n++) {
      if (n) await wait(700 * n);
      const u = n ? `${url}${url.includes('?') ? '&' : '?'}r=${n}` : url;
      if (await loadOnce(u)) return u;
      if (await isMissing(url)) return null;
    }
    return null;
  }
  async function findImage(id, slot) { for (const e of EXT) { const u = await tryImage(`${BASE}${id}/${slot}.${e}`); if (u) return u; } return null; }
  async function findVideo(id, slot) {
    const v = `${BASE}${id}/${slot}.mp4`;
    try { const r = await fetch(v, { method: 'HEAD' }); return r.ok ? v : null; } catch (_) { return null; }
  }

  // 화면에 보일 때만 재생
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting && !reduce) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
  }), { threshold: 0.15 }) : null;

  // data-play="hover" 칸: 첫 장면으로 멈춰 있다가 마우스를 올린 동안만 재생, 떼면 첫 장면으로 · 폰(마우스 없음)은 반 넘게 보일 때 재생
  function hoverPlay(el, v) {
    let t;
    const on = () => { clearTimeout(t); const p = v.play(); if (p) p.catch(() => {}); };
    const off = () => { v.pause(); v.classList.remove('is-playing'); clearTimeout(t); t = setTimeout(() => { v.currentTime = 0; }, 420); };  // 첫 장면 사진으로 서서히 바뀐 뒤 되감기
    const touch = matchMedia('(hover: none)');
    el.addEventListener('mouseenter', () => { if (!touch.matches) on(); });
    el.addEventListener('mouseleave', () => { if (!touch.matches) off(); });
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { v.preload = 'auto'; o.disconnect(); } }, { rootMargin: '400px 0px' }).observe(el);  // 가까이 오면 미리 받아 두어 올리자마자 움직임
    let seen = false;
    new IntersectionObserver(es => { const now = es[es.length - 1].isIntersecting; if (now !== seen) { seen = now; if (touch.matches) now ? on() : off(); } }, { threshold: .5 }).observe(el);
  }

  // 페이지에 직접 넣은 사진(가이드·롤 등)도 잠깐 실패하면 두 번까지 다시 불러오기
  document.addEventListener('error', e => {
    const im = e.target;
    if (!(im instanceof HTMLImageElement) || !im.getAttribute('src')) return;
    const n = +(im.dataset.retry || 0); if (n >= 2) return;
    im.dataset.retry = n + 1;
    const src = im.getAttribute('src').replace(/[?&]r=\d+$/, '');
    setTimeout(() => { im.src = `${src}${src.includes('?') ? '&' : '?'}r=${n + 1}`; }, 700 * (n + 1));
  }, true);

  window.fillSlot = async function (el, id, slot, alt) {
    const [img, vid] = await Promise.all([findImage(id, slot), findVideo(id, slot)]);
    if (!img && !vid) return false;
    if (img) {
      const m = new Image(); m.src = img; m.alt = vid ? '' : (alt || ''); m.decoding = 'async'; m.className = 'slot-media';
      el.prepend(m);
    }
    if (vid) {
      const v = document.createElement('video');
      v.src = vid; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.setAttribute('aria-label', alt || ''); v.className = 'slot-media slot-video';
      v.addEventListener('playing', () => v.classList.add('is-playing'));
      el.prepend(v);
      if (el.dataset.play === 'hover') hoverPlay(el, v);
      else if (io) io.observe(v); else if (!reduce) v.play().catch(() => {});
    }
    el.classList.add('has-media');
    return true;
  };
})();
