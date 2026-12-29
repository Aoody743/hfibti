/* 页面：首页 → 校区 → 16 题 → 学生证 → 分享图 / 十六型 */
(function () {
  const H = window.HFI, app = document.getElementById('app'), over = document.getElementById('over'), KEY = 'hfibti';
  const COLOR = { 主席团: '#ee7360', 自习室: '#7fa9ee', 奶茶局: '#f6b93b', 床帘党: '#63bd9b', 隐藏款: '#c3a2ea' }, IDS = Object.keys(BY).filter((x) => x !== 'JTJT');
  const HOME = 'https://hbti.hfi.one/';
  const games = () => `<nav class="games" aria-label="另外两个游戏"><a href="https://neigui.hfi.one/${save.r && save.r.id !== 'JTJT' ? '?me=' + save.r.id : ''}">Group Project 有内鬼</a><a href="https://restart.hfi.one/">HFI重开模拟器</a></nav>`;
  let save = {}; try { save = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
  const asked = (new URLSearchParams(location.search).get('f') || '').toUpperCase();
  const friend = BY[asked] && !(save.r && save.r.id === asked) ? asked : null;
  let sex = save.sex || 'f';
  const other = () => (sex === 'm' ? 'f' : 'm'), $ = (s, r = app) => r.querySelector(s);
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>';
  const url = (id) => { try { history.replaceState(null, '', id ? '?f=' + id : location.pathname); } catch (e) {} };
  function show(html, fam) { app.innerHTML = html; if (fam) document.body.dataset.fam = fam; else delete document.body.dataset.fam; scrollTo(0, 0); const h = $('h1, h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ── 首页：全班合照 ── */
  function home() {
    const s = shuffle([...IDS]), rows = [0, 4, 8, 12].map((i) => s.slice(i, i + 4)); let n = 0;
    show(`<div class="home"><h1>${H.word('HBTI')}</h1><p class="sub">${friend ? `你的朋友是「${BY[friend].n}」，你呢？` : 'HFI 人格测试，哪一个是你？'}</p>
      <div class="photo" aria-hidden="true">${rows.map((r) => `<div class="rowp">${r.map((id) => `<div>${H.person(id, (n + (n++ >> 2)) % 2 ? 'm' : 'f')}</div>`).join('')}</div>`).join('')}</div>
      <div class="floor"><div class="pick"><button class="btn" data-s="f">女生开测</button><button class="btn" data-s="m">男生开测</button></div>
      <div class="more"><button class="txt" id="all">看全部 16 型</button>${save.r ? '<button class="txt" id="mine">我的结果</button>' : ''}</div>${games()}</div></div>`);
    app.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { sex = save.sex = b.dataset.s; keep(); campus(); }));
    $('#all').onclick = () => gallery(home); if (save.r) $('#mine').onclick = () => result(save.r);
  }

  /* ── 先问校区，题目才对得上 ── */
  function campus() {
    url(friend);
    show(`<div class="quiz"><div class="bar"><button class="back" aria-label="返回">${ARROW}</button></div><h2>你在哪个校区？</h2><div class="opts">${[['kc', '知识城'], ['sp', '石牌'], ['', '已经毕业了']].map(([k, t]) => `<button class="opt" data-at="${k}">${t}</button>`).join('')}</div></div>`);
    $('.back').onclick = home; app.querySelectorAll('[data-at]').forEach((b) => (b.onclick = () => quiz(b.dataset.at)));
  }

  /* ── 16 题，每次从题库里重新抽 ── */
  function quiz(at) {
    const qs = deal(at, save.recent || []), order = qs.map(() => shuffle([0, 1, 2, 3])), picks = [];
    save.recent = [...(save.recent || []), ...qs].slice(-LENGTH * 3); keep(); 
    let i = 0, camel = false; const when = Math.random() < 0.3 ? 2 + (Math.random() * 12 | 0) : -1; let seen = false;
    const ask = () => {
      const q = BANK[qs[i]], walk = i === when && !seen;
      show(`<div class="quiz ${walk ? 'camelroom' : ''}"><div class="bar"><button class="back" aria-label="上一题">${ARROW}</button><div class="track" role="progressbar" aria-label="进度" aria-valuemin="0" aria-valuemax="${LENGTH}" aria-valuenow="${i}"><i style="width:${i / LENGTH * 100}%"></i></div></div>
        <h2>${q.q}</h2><div class="opts">${order[i].map((o) => `<button class="opt ${picks[i] === o ? 'on' : ''}" data-o="${o}">${q.o[o].t}</button>`).join('')}</div>${walk ? `<button class="camel" aria-label="一只骆驼">${H.camel()}</button>` : ''}</div>`);
      requestAnimationFrame(() => { const t = $('.track i'); if (t) t.style.width = (i + 1) / LENGTH * 100 + '%'; });
      $('.back').onclick = () => (i ? (i--, ask()) : campus());
      let done = false;
      app.querySelectorAll('.opt').forEach((b) => (b.onclick = () => { if (done) return; done = true; app.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', x === b)); picks[i] = +b.dataset.o; if (walk) seen = true;
        setTimeout(() => { if (++i < LENGTH) return ask(); const r = score(qs, picks); save.r = { id: r.id, bars: r.bars, camel }; keep(); result(save.r, true); }, 170); }));
      if (walk) $('.camel').onclick = (e) => { camel = true; e.currentTarget.classList.add('got'); toast('骆驼进教室了，Extra Credit +20'); };
    };
    ask();
  }
  function toast(t) { over.querySelectorAll('.toast').forEach((x) => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; over.append(d); setTimeout(() => d.remove(), 2200); }

  /* ── 学生证 ── */
  const card = (id, camel) => { const t = BY[id]; let k = 0;
    return `<div class="top"><div class="strap"></div><div class="id"><span class="fam">${family(t.zh)}</span>${camel ? '<div class="stamp">Extra Credit<b>+20</b></div>' : ''}
      <div class="face">${H.person(id, sex)}</div><div class="code">${H.word(id).replace(/<path /g, () => `<path style="--i:${k++}" `)}</div><div class="zh" aria-hidden="true">${[...t.zh].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>
      <h1>${t.n}</h1><p class="s">${t.s}</p></div></div>`; };
  const words = (t) => `<p>${t.d}</p><div><h2>在 Group Project 里</h2><p>${t.p}</p></div>`;
  const pal = (l, id) => `<button class="pal" data-id="${id}"><em>${l}</em><div class="v">${H.person(id, other())}</div><b>${BY[id].n}</b></button>`;
  const pals = (id) => (id === 'JTJT' ? '' : `<div class="pals">${pal('最佳队友', letters(mate(BY[id].zh)))}${pal('冤家', letters(rival(BY[id].zh)))}</div>`);
  const bars = (b) => `<div class="axes">${AXES.map(([l, r], i) => { const p = b[i], L = p > 50; return `<div class="axis"><span class="${L ? 'w' : ''}">${l}${L ? ` ${p}%` : ''}</span><div aria-hidden="true"><i style="${L ? 'left' : 'right'}:0;width:${L ? p : 100 - p}%"></i></div><span class="${L ? '' : 'w'}">${L ? '' : `${100 - p}% `}${r}</span></div>`; }).join('')}</div>`;

  function result(r, fresh) {
    const t = BY[r.id], rel = friend && relation(r.id, friend);
    url(r.id);
    show(`<div class="res ${fresh ? 'go' : ''}">${card(r.id, r.camel)}<div class="paper">
      ${rel ? `<div><div class="vs"><div>${H.person(r.id, sex)}</div><p>${rel[0]}</p><div>${H.person(friend, other())}</div></div><p>${rel[1]}</p></div>` : ''}
      ${words(t)}${bars(r.bars)}${pals(r.id)}
      <div class="acts"><button class="btn" id="pic">生成分享图</button><button class="btn two" id="link">复制链接，看看和朋友合不合</button><div class="more"><button class="txt" id="again">重新测</button><button class="txt" id="all">看全部 16 型</button></div></div>${games()}</div></div>`, family(t.zh));
    const back = () => result(r);
    $('#pic').onclick = () => picture(r); $('#again').onclick = home; $('#all').onclick = () => gallery(back);
    $('#link').onclick = () => copy(`我是 ${r.id}「${t.n}」，你是 HFI 的哪一型？${HOME}?f=${r.id}`);
    app.querySelectorAll('.pal').forEach((b) => (b.onclick = () => type(b.dataset.id, back)));
  }
  async function copy(s) {
    try { await navigator.clipboard.writeText(s); return toast('复制好了，去发给朋友'); } catch (e) {}
    const a = document.createElement('textarea'); a.value = s; a.style.cssText = 'position:fixed;opacity:0'; a.readOnly = true; document.body.append(a); a.select(); a.setSelectionRange(0, 999);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); toast(ok ? '复制好了，去发给朋友' : '复制失败，请用分享图');
  }

  /* ── 十六型 ── */
  function gallery(back) {
    show(`<div class="all"><div class="bar"><button class="back" aria-label="返回">${ARROW}</button><h1>16 种 HFI 人</h1></div>${Object.values(FAMILY).map((f, x) => `<section data-fam="${f}"><h2>${f}</h2><div class="four">${IDS.filter((id) => family(BY[id].zh) === f).map((id, y) => `<button data-id="${id}"><b>${BY[id].n}</b>${H.person(id, (x + y) % 2 ? 'm' : 'f')}</button>`).join('')}</div></section>`).join('')}</div>`);
    $('.back').onclick = back; const here = () => gallery(back);
    app.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => type(b.dataset.id, here)));
  }
  function type(id, back) {
    show(`<div class="res">${card(id)}<div class="paper">${words(BY[id])}${pals(id)}<div class="acts"><button class="btn" id="back">返回</button></div></div></div>`, family(BY[id].zh));
    $('#back').onclick = back; app.querySelectorAll('.pal').forEach((b) => (b.onclick = () => type(b.dataset.id, back)));
  }

  /* ── 分享图 1080×1440 ── */
  const load = (svg, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `)); });
  async function draw(r) {
    const t = BY[r.id], c = document.createElement('canvas'), x = c.getContext('2d'), INK = '#1f2a44', hei = '"PingFang SC","HarmonyOS Sans SC","Noto Sans SC","Microsoft YaHei",sans-serif'; c.width = 1080; c.height = 1440;
    const T = (s, X, Y, w, z, al = 'left', col = INK) => { x.font = `${w} ${z}px ${hei}`; x.textAlign = al; x.fillStyle = col; x.fillText(s, X, Y); };
    const box = (X, Y, w, h, q, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(X + q, Y); x.arcTo(X + w, Y, X + w, Y + h, q); x.arcTo(X + w, Y + h, X, Y + h, q); x.arcTo(X, Y + h, X, Y, q); x.arcTo(X, Y, X + w, Y, q); x.fill(); };
    const fit = (s, w, max) => { let z = max; do x.font = `900 ${z}px ${hei}`; while (x.measureText(s).width > w && (z -= 2)); return z; };
    const F = COLOR[family(t.zh)]; x.fillStyle = F; x.fillRect(0, 0, 1080, 1440);
    x.fillStyle = INK; x.beginPath(); [[492, 0], [588, 0], [588, 66], [556, 96], [524, 96], [492, 66]].forEach(([X, Y], i) => (i ? x.lineTo(X, Y) : x.moveTo(X, Y))); x.fill();
    box(90, 76, 900, 1010, 48, '#fff'); box(470, 100, 140, 22, 11, F); x.fillStyle = INK; x.fillRect(524, 60, 32, 52);
    const vb = H.word(r.id).match(/viewBox="[-\d]+ [-\d]+ (\d+) (\d+)"/), cw = 560, ch = cw * vb[2] / vb[1];
    const [face, code, title] = await Promise.all([load(H.person(r.id, sex), 480, 504), load(H.word(r.id), cw, ch), load(H.word('HBTI'), 300, 92)]);
    x.drawImage(face, 316, 140, 448, 470.4); x.fillStyle = INK; x.fillRect(150, 608, 780, 7); T(family(t.zh), 150, 196, 700, 38);
    x.drawImage(code, 260, 648, cw, ch); [...t.zh].forEach((z, i) => T(z, 260 + cw / 4 * (i + .5), 648 + ch + 52, 600, 40, 'center', '#56607a'));
    T(t.n, 540, 966, 900, fit(t.n, 780, 88), 'center'); x.font = `500 38px ${hei}`; T(t.s, 540, 1038, 500, Math.min(38, Math.floor(38 * 780 / x.measureText(t.s).width)), 'center');
    if (r.camel) { x.save(); x.translate(850, 330); x.rotate(.17); x.strokeStyle = '#c23a26'; x.lineWidth = 7; x.strokeRect(-96, -62, 192, 124); T('Extra Credit', 0, -14, 800, 28, 'center', '#c23a26'); T('+20', 0, 42, 900, 54, 'center', '#c23a26'); x.restore(); }
    AXES.forEach(([l, z], i) => { const p = r.bars[i], L = p > 50, Y = 1140 + i * 57; T(l, 90, Y + 14, L ? 900 : 500, 38); T(z, 610, Y + 14, L ? 500 : 900, 38, 'right'); box(148, Y - 14, 404, 28, 14, '#ffffff88'); const w = 404 * (L ? p : 100 - p) / 100; box(L ? 148 : 552 - w, Y - 14, w, 28, 14, INK); });
    const [n, hex] = QR[r.id], bits = [...hex].map((h) => parseInt(h, 16).toString(2).padStart(4, '0')).join(''), u = 7, S = n * u, X0 = 990 - S - 28, Y0 = 1126 + 14; box(X0 - 28, Y0 - 28, S + 56, S + 56, 20, '#fff'); x.fillStyle = INK;
    for (let i = 0; i < n * n; i++) if (bits[i] === '1') x.fillRect(X0 + (i % n) * u, Y0 + (i / n | 0) * u, u, u);
    x.drawImage(title, 90, 1370, 137, 42); T('hbti.hfi.one', X0 + S / 2, 1410, 700, 26, 'center'); T('非官方', 552, 1410, 500, 26, 'right');
    return c.toDataURL('image/png');
  }
  async function picture(r) {
    const b = $('#pic'); b.disabled = true; let src; try { src = await draw(r); } catch (e) { b.disabled = false; return toast('图片没生成出来，再点一次'); } b.disabled = false;
    const d = document.createElement('div'); d.className = 'pic'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', '分享图');
    d.innerHTML = `<img src="${src}" alt="${r.id} ${BY[r.id].n}"><p>手机长按图片保存</p><div><a class="btn" href="${src}" download="HBTI-${r.id}.png">下载图片</a><button class="btn two">关闭</button></div>`;
    const shut = () => { d.remove(); removeEventListener('keydown', k); const p = $('#pic'); if (p) p.focus(); }, k = (e) => { if (e.key === 'Escape') shut(); if (e.key === 'Tab') { const f = [...d.querySelectorAll('a, button')], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } };
    addEventListener('keydown', k); d.querySelector('button').onclick = shut; d.onclick = (e) => e.target === d && shut(); over.append(d); d.querySelector('button').focus();
  }
  H.draw = draw; H.show = result;
  if (save.r && asked === save.r.id) result(save.r); else home();
})();
