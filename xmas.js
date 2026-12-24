/* 🎄 크리스마스 레이어 — 게임 코드는 건드리지 않고 위에 얹기만 함
   · 켜지는 날: 한국시간 12월 24일 하루 (25일 0시부터 자동으로 꺼짐)
   · 미리보기: 주소 뒤에 ?xmas=1 / 강제로 끄기: ?xmas=0
   · 완전히 없애기: 이 파일과 index.html 맨 아래 <script src="xmas.js"> 한 줄을 지우면 끝 */
(() => {
  const q = new URLSearchParams(location.search);
  const kst = new Date(Date.now() + 9 * 3600e3);
  const today = (kst.getUTCMonth() + 1) * 100 + kst.getUTCDate();
  const on = q.has('xmas') ? q.get('xmas') !== '0' : today === 1224;
  if (!on) return;

  const css = `
  .xm-ribbon{display:inline-block;margin:6px 0 2px;padding:5px 12px;background:#c8102e;color:#fff;border:3px solid #2e1d14;box-shadow:3px 3px 0 rgba(46,29,20,.35);font:inherit;font-size:14px;letter-spacing:.02em;transform:rotate(-2deg)}
  .xm-ribbon b{color:#ffd866;font-weight:inherit}
  .xm-layer{position:absolute;pointer-events:none;z-index:4;image-rendering:pixelated}
  .story.xm-story{border-color:#c8102e!important;background:#fff6f2!important}
  .story.xm-story .lbl{background:#c8102e!important;color:#fff!important}
  .xm-card{margin-top:10px;padding:12px;border:3px solid #2e1d14;background:#1f5135;color:#fff8e7;box-shadow:3px 3px 0 rgba(46,29,20,.35);line-height:1.55;text-align:center}
  .xm-card b{color:#ffd866;font-weight:inherit}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.title = '🎄 ' + document.title.replace(/^🎄 /, '');

  /* ---------- 1) 첫 화면 제목 아래 리본 ---------- */
  function ribbon() {
    const h = document.querySelector('#panel h1.logo');
    if (h && !h.nextElementSibling?.classList?.contains('xm-ribbon')) {
      const r = document.createElement('div'); r.className = 'xm-ribbon';
      r.innerHTML = '🎄 오늘만 <b>크리스마스 에디션</b>';
      h.after(r);
    }
  }

  /* ---------- 2) 결과 화면 마지막 카드 → 크리스마스 인사 ---------- */
  function story() {
    document.querySelectorAll('#panel .story:not(.xm-story)').forEach(s => {
      const lbl = s.querySelector('.lbl'), p = s.querySelector('p');
      if (!lbl || !p) return;
      s.classList.add('xm-story');
      lbl.textContent = '🎅 모모씨네 크리스마스 인사';
      p.innerHTML = '메리 크리스마스! 오늘 하루만 열린 크리스마스 에디션이었어요.<br>보은 모모씨네 과원에서 따뜻한 연말 보내세요 🍎';
    });
  }

  const mo = new MutationObserver(() => { ribbon(); story(); });
  const start = () => { ribbon(); story(); const panel = document.getElementById('panel'); if (panel) mo.observe(panel, { childList: true, subtree: true }); scene(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  /* ---------- 3) 과원 장면 위에 눈 + 꼬마전구 ---------- */
  function scene() {
    const sc = document.getElementById('scene'); if (!sc) return;
    const host = sc.parentElement; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const cv = document.createElement('canvas'); cv.className = 'xm-layer'; cv.width = 256; cv.height = 144; host.appendChild(cv);
    const g = cv.getContext('2d');
    const place = () => { cv.style.left = sc.offsetLeft + 'px'; cv.style.top = sc.offsetTop + 'px'; cv.style.width = sc.offsetWidth + 'px'; cv.style.height = sc.offsetHeight + 'px'; };
    new ResizeObserver(place).observe(sc); place(); addEventListener('resize', place);
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flakes = Array.from({ length: 46 }, () => ({ x: Math.random() * 256, y: Math.random() * 144, v: 8 + Math.random() * 14, w: Math.random() * 6, s: Math.random() < .25 ? 2 : 1 }));
    const bulbs = Array.from({ length: 17 }, (_, i) => ({ x: 8 + i * 15, y: 7 + Math.round(Math.sin(i * 0.9) * 2 + (i % 2) * 2), c: ['#e2382f', '#ffd866', '#3fbf6a', '#6aa8ff'][i % 4] }));
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
      g.clearRect(0, 0, 256, 144);
      // 전선
      g.fillStyle = '#1f3a24';
      for (let i = 0; i < bulbs.length - 1; i++) { const a = bulbs[i], b = bulbs[i + 1]; for (let x = a.x; x <= b.x; x++) { const k = (x - a.x) / (b.x - a.x); g.fillRect(x, Math.round(a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 2) - 2, 1, 1); } }
      // 전구 (번갈아 깜빡)
      bulbs.forEach((b, i) => { const lit = RM || ((Math.floor(t * 2) + i) % 3 !== 0); g.fillStyle = '#2e1d14'; g.fillRect(b.x - 1, b.y - 2, 3, 2); g.fillStyle = lit ? b.c : '#5a4a40'; g.fillRect(b.x - 1, b.y, 3, 3); if (lit) { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(b.x - 1, b.y, 1, 1); } });
      // 눈
      g.fillStyle = '#ffffff';
      flakes.forEach(f => { if (!RM) { f.y += f.v * dt; f.x += Math.sin(t * 1.3 + f.w) * 6 * dt; if (f.y > 144) { f.y = -2; f.x = Math.random() * 256; } } g.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s); });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
