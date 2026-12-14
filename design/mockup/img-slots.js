// 사진·영상 자동 채우기 (this.design/work/riviansocialcontent 방식)
//  assets/work/{번호}/{칸이름}.(webp|jpg|jpeg|png) → 사진
//  assets/work/{번호}/{칸이름}.mp4               → 영상 (같은 이름 사진이 있으면 영상 밑에 깔림: 로딩 중에도 빈 칸 없음)
//  영상: 소리 없음 · 자동 반복 · 조작 버튼 없음 · 화면에 보일 때만 재생 · 움직임 줄이기면 정지(사진만)
(function () {
  const BASE = '../../assets/work/';
  const EXT = ['webp', 'jpg', 'jpeg', 'png'];
  // 윈도우 '애니메이션 효과 끄기'(동작 줄이기) 설정이어도 작업 영상은 재생 (소리 없는 짧은 루프라 그대로 보여줌)
  const reduce = false;

  const tryImage = url => new Promise(res => { const i = new Image(); i.onload = () => res(url); i.onerror = () => res(null); i.src = url; });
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
      if (io) io.observe(v); else if (!reduce) v.play().catch(() => {});
    }
    el.classList.add('has-media');
    return true;
  };
})();
