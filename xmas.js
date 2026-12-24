/* 🎄 크리스마스 레이어 — 게임 코드는 건드리지 않고 위에 얹기만 함
   · 크리스마스 이벤트 주소(/xmas/)에서는 항상 크게 켜짐 (window.EV 가 있을 때)
   · 일반 주소에서는 한국시간 12월 24일 하루만 가볍게 켜짐
   · 미리보기 ?xmas=1 / 끄기 ?xmas=0
   · 완전히 없애기: 이 파일과 index.html 맨 아래 <script src="xmas.js"> 한 줄을 지우면 끝 */
(() => {
  const q = new URLSearchParams(location.search);
  const kst = new Date(Date.now() + 9 * 3600e3);
  const today = (kst.getUTCMonth() + 1) * 100 + kst.getUTCDate();
  const BIG = !!window.EV;
  const on = q.has('xmas') ? q.get('xmas') !== '0' : (BIG || today === 1224);
  if (!on) return;
  const tv = /[?&]tv=1/.test(location.search);
  document.documentElement.classList.add('xmas', BIG ? 'xmas-big' : 'xmas-lite');

  const css = `
  .xm-ribbon{display:inline-block;margin:6px 0 2px;padding:5px 12px;background:#c8102e;color:#fff;border:3px solid #2e1d14;box-shadow:3px 3px 0 rgba(46,29,20,.35);font:inherit;font-size:14px;transform:rotate(-2deg)}
  .xm-ribbon b{color:#ffd866;font-weight:inherit}
  .xm-layer{position:absolute;pointer-events:none;z-index:4;image-rendering:pixelated}
  .story.xm-story{border-color:#c8102e!important;background:#fff6f2!important}
  .story.xm-story .lbl{background:#c8102e!important;color:#fff!important}
  /* ---- 크게 (이벤트 주소) ---- */
  html.xmas-big body{background:#0f3d24 radial-gradient(circle at 20% 30%,rgba(255,255,255,.10) 0 3px,transparent 4px) 0 0/90px 90px,#0f3d24 radial-gradient(circle at 70% 70%,rgba(255,255,255,.08) 0 5px,transparent 6px) 0 0/140px 140px!important}
  html.xmas-big body::before{content:none}
  .xm-top{position:relative;text-align:center;padding:14px 12px 30px;background:linear-gradient(#a50e25,#c8102e);border-bottom:6px solid #ffd866;color:#fff;box-shadow:0 6px 0 rgba(0,0,0,.25);overflow:hidden}
  .xm-top h2{margin:0;font:clamp(20px,6.4vw,30px)/1.15 'G14','G11B',monospace;letter-spacing:.03em;text-shadow:3px 3px 0 #5a0612}
  .xm-top h2 b{color:#ffd866;font-weight:400}
  .xm-top p{margin:6px 0 0;font:14px/1.4 'G11B',monospace;color:#ffe9b0}
  .xm-top .xm-dl{display:inline-block;margin-top:8px;background:#ffd866;color:#5a0612;padding:4px 10px;border:2px solid #2e1d14;font:13px/1.3 'G11B',monospace}
  .xm-lights{position:absolute;left:0;right:0;bottom:2px;height:22px;background:repeating-linear-gradient(90deg,transparent 0 6px,#ff3b3b 6px 16px,transparent 16px 34px,#ffd866 34px 44px,transparent 44px 62px,#3fbf6a 62px 72px,transparent 72px 90px,#6aa8ff 90px 100px,transparent 100px 112px);-webkit-mask:radial-gradient(circle at 50% 70%,#000 6px,transparent 7px) 0 0/28px 22px;mask:radial-gradient(circle at 50% 70%,#000 6px,transparent 7px) 0 0/28px 22px;animation:xmBlink 1.1s steps(2) infinite}
  .xm-wire{position:absolute;left:0;right:0;bottom:16px;height:3px;background:#1f3a24}
  @keyframes xmBlink{50%{filter:brightness(.55)}}
  html.xmas-big #panel{border:6px solid transparent!important;border-image:repeating-linear-gradient(45deg,#c8102e 0 12px,#fffaf0 12px 24px) 6!important}
  html.xmas-big #panel h1.logo{position:relative}
  html.xmas-big #panel h1.logo::after{content:'';position:absolute;right:-10px;top:-46px;width:112px;height:119px;background:var(--xm-santa) center/contain no-repeat;image-rendering:pixelated;transform-origin:50% 90%;animation:xmBob 1.6s steps(4) infinite;filter:drop-shadow(4px 4px 0 rgba(46,29,20,.28))}
  @keyframes xmBob{0%,100%{transform:rotate(8deg) translateY(0)}50%{transform:rotate(-4deg) translateY(-5px)}}
  @media (prefers-reduced-motion:reduce){html.xmas-big #panel h1.logo::after{animation:none;transform:rotate(6deg)}}
  img.xm-santa{width:1.15em;height:auto;vertical-align:-.18em;image-rendering:pixelated;display:inline-block}
  html.xmas-big .stagewrap{border-color:#c8102e!important;background:#c8102e!important}
  html.xmas-big .btn.go{background:#c8102e!important}
  html.xmas-big .btn.k{background:#1f5135!important;color:#fff!important}
  .xm-snow{position:fixed;inset:0;pointer-events:none;z-index:60}
  @media (prefers-reduced-motion:reduce){.xm-lights{animation:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.title = '🎄 ' + document.title.replace(/^🎄 /, '');

  /* ---------- 상단 크리스마스 배너 (이벤트 주소) ---------- */
  function topBanner() {
    if (!BIG || tv || document.querySelector('.xm-top')) return;
    const EV = window.EV, b = document.createElement('header'); b.className = 'xm-top';
    b.innerHTML = `<h2>MERRY <b>CHRISTMAS</b></h2><p>🎄 모모씨네 사과농사 한 판 · 크리스마스 에디션 🎄</p><span class="xm-dl">${Date.now()>=new Date(EV.end).getTime()?'🎁 이벤트 마감 · 최종 결과 발표':'⏰ '+EV.endText}</span><i class="xm-wire"></i><i class="xm-lights"></i>`;
    document.body.prepend(b);
  }
  /* ---------- 첫 화면 리본 (하루만 버전) ---------- */
  function ribbon() {
    if (BIG) return;
    const h = document.querySelector('#panel h1.logo');
    if (h && !h.nextElementSibling?.classList?.contains('xm-ribbon')) { const r = document.createElement('div'); r.className = 'xm-ribbon'; r.innerHTML = '🎄 오늘만 <b>크리스마스 에디션</b>'; h.after(r); }
  }
  /* ---------- 결과 화면 마지막 카드 (하루만 버전) ---------- */
  function story() {
    if (BIG) return;
    document.querySelectorAll('#panel .story:not(.xm-story)').forEach(s => {
      const lbl = s.querySelector('.lbl'), p = s.querySelector('p'); if (!lbl || !p) return;
      s.classList.add('xm-story'); lbl.textContent = '🎅 모모씨네 크리스마스 인사';
      p.innerHTML = '메리 크리스마스! 오늘 하루만 열린 크리스마스 에디션이었어요.<br>보은 모모씨네 과원에서 따뜻한 연말 보내세요 🍎';
    });
  }

  /* ---------- 도트 산타 (게임 그림체에 맞춘 픽셀) ---------- */
  const SANTA = ["..........kkkk..", ".........kwwwwk.", "......kkkkwwwwk.", "....kkrrrrkkkk..", "...krrrrrrrRk...", "..krrrrrrrrRRk..", ".kwwwwwwwwwwwwk.", ".kwwwwwwwwwwwwk.", "..kssssssssssk..", "..kssesssssessk.", "..kpssssssssspk.", ".kwwwwsrrswwwwk.", ".kwwwwwwwwwwwwk.", "..kwwwwwwwwwwk..", "...kwwwwwwwwk...", "....kkwwwwkk....", "......kkkk......"];
  const SPAL = { k: '#2e1d14', r: '#d8262c', R: '#9e1b1b', w: '#fffaf0', s: '#ffd2a8', p: '#f2948a', e: '#2e1d14' };
  const SANTA_URL = (() => { const c = document.createElement('canvas'); c.width = 16; c.height = SANTA.length; const g = c.getContext('2d');
    SANTA.forEach((row, y) => [...row].forEach((ch, x) => { if (SPAL[ch]) { g.fillStyle = SPAL[ch]; g.fillRect(x, y, 1, 1); } })); return c.toDataURL(); })();
  document.documentElement.style.setProperty('--xm-santa', `url(${SANTA_URL})`);
  function pixSanta(root) { // 글자 속 🎅 이모지를 도트 산타로
    if (!root) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('🎅') ? 1 : 3 }); const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(n => { const parts = n.nodeValue.split('🎅'), f = document.createDocumentFragment(); parts.forEach((t, i) => { if (i) { const im = new Image(); im.src = SANTA_URL; im.className = 'xm-santa'; im.alt = '산타'; f.appendChild(im); } if (t) f.appendChild(document.createTextNode(t)); }); n.replaceWith(f); });
  }
  const mo = new MutationObserver(() => { ribbon(); story(); pixSanta(document.getElementById('panel')); });
  const start = () => { topBanner(); ribbon(); story(); pixSanta(document.body); const panel = document.getElementById('panel'); if (panel) mo.observe(panel, { childList: true, subtree: true }); scene(); if (BIG && !tv) pageSnow(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 화면 전체 큰 눈송이 (이벤트 주소) ---------- */
  function pageSnow() {
    const cv = document.createElement('canvas'); cv.className = 'xm-snow'; document.body.appendChild(cv); const g = cv.getContext('2d');
    const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
    const F = Array.from({ length: 26 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, v: 18 + Math.random() * 30, s: 3 + Math.random() * 4, w: Math.random() * 6 }));
    let last = performance.now();
    const fr = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = 'rgba(255,255,255,.85)';
      F.forEach(f => { if (!RM) { f.y += f.v * dt; f.x += Math.sin(now / 900 + f.w) * 12 * dt; if (f.y > cv.height + 8) { f.y = -8; f.x = Math.random() * cv.width; } } const s = Math.round(f.s); g.fillRect(Math.round(f.x), Math.round(f.y), s, s); g.fillRect(Math.round(f.x) - s, Math.round(f.y) + s / 3, s * 3, Math.max(1, s / 3)); });
      requestAnimationFrame(fr) }; requestAnimationFrame(fr);
  }

  /* ---------- 과원 장면 위: 꼬마전구 · 눈 · (크게) 트리와 선물상자 · 눈 쌓인 땅 ---------- */
  function scene() {
    const sc = document.getElementById('scene'); if (!sc) return;
    const host = sc.parentElement; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const cv = document.createElement('canvas'); cv.className = 'xm-layer'; cv.width = 256; cv.height = 144; host.appendChild(cv);
    const g = cv.getContext('2d');
    const place = () => { cv.style.left = sc.offsetLeft + 'px'; cv.style.top = sc.offsetTop + 'px'; cv.style.width = sc.offsetWidth + 'px'; cv.style.height = sc.offsetHeight + 'px'; };
    new ResizeObserver(place).observe(sc); place(); addEventListener('resize', place);
    const flakes = Array.from({ length: BIG ? 70 : 46 }, () => ({ x: Math.random() * 256, y: Math.random() * 144, v: 8 + Math.random() * 14, w: Math.random() * 6, s: Math.random() < (BIG ? .4 : .25) ? 2 : 1 }));
    const step = BIG ? 12 : 15, bulbs = Array.from({ length: Math.ceil(256 / step) + 1 }, (_, i) => ({ x: 6 + i * step, y: 7 + Math.round(Math.sin(i * 0.9) * 2 + (i % 2) * 2), c: ['#e2382f', '#ffd866', '#3fbf6a', '#6aa8ff'][i % 4] }));
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    function xtree(cx, by) { // 큰 크리스마스 트리
      R(cx - 3, by - 8, 6, 8, '#6b4428');
      [[34, 0], [28, 12], [22, 24], [16, 36], [10, 46]].forEach(([w, dy], i) => { for (let r = 0; r < 12; r++) { const ww = Math.round(w * (1 - r / 14)); R(cx - ww, by - 8 - dy - r, ww * 2, 1, r < 2 ? '#1c4a24' : (i + r) % 5 ? '#2f7d3a' : '#3f9a48'); } });
      R(cx - 4, by - 70, 8, 8, '#ffd866'); R(cx - 1, by - 73, 2, 14, '#ffd866'); R(cx - 7, by - 67, 14, 2, '#ffd866');
    }
    const orn = Array.from({ length: 16 }, (_, i) => ({ dx: Math.round((Math.random() - .5) * 2 * (8 + i * 1.6)), dy: 14 + i * 3.4, c: ['#e2382f', '#ffd866', '#6aa8ff', '#fff'][i % 4] }));
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
      g.clearRect(0, 0, 256, 144);
      if (BIG) {
                
        // 큰 트리 (오른쪽) + 오너먼트
        const cx = 224, by = 128; xtree(cx, by);
        orn.forEach((o, i) => { const lit = RM || ((Math.floor(t * 2) + i) % 3 !== 0); const y = by - 8 - o.dy, half = Math.max(2, 32 - o.dy * .45); R(cx + Math.max(-half, Math.min(half, o.dx)) - 1, y, 3, 3, lit ? o.c : '#5a4a40'); });
        // 선물 상자
        [[198, '#c8102e', '#ffd866', 12], [212, '#3fbf6a', '#fffaf0', 10], [240, '#6aa8ff', '#c8102e', 11]].forEach(([x, c, rb, s]) => { R(x, 128 - s, s, s, c); R(x + s / 2 - 1, 128 - s, 2, s, rb); R(x, 128 - s / 2 - 1, s, 2, rb); R(x + s / 2 - 3, 128 - s - 2, 3, 2, rb); R(x + s / 2, 128 - s - 2, 3, 2, rb); });
      }
      // 전선 + 꼬마전구
      g.fillStyle = '#1f3a24';
      for (let i = 0; i < bulbs.length - 1; i++) { const a = bulbs[i], b = bulbs[i + 1]; for (let x = a.x; x <= b.x; x++) { const k = (x - a.x) / (b.x - a.x); g.fillRect(x, Math.round(a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 2) - 2, 1, 1); } }
      const bs = BIG ? 4 : 3;
      bulbs.forEach((b, i) => { const lit = RM || ((Math.floor(t * 2) + i) % 3 !== 0); R(b.x - 1, b.y - 2, bs, 2, '#2e1d14'); R(b.x - 1, b.y, bs, bs, lit ? b.c : '#5a4a40'); if (lit) R(b.x - 1, b.y, 1, 1, 'rgba(255,255,255,.85)'); });
      // 눈
      g.fillStyle = '#ffffff';
      flakes.forEach(f => { if (!RM) { f.y += f.v * dt; f.x += Math.sin(t * 1.3 + f.w) * 6 * dt; if (f.y > 144) { f.y = -2; f.x = Math.random() * 256; } } g.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s); });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
