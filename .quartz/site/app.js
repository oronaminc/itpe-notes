/* 기술사 허브 — 화면 스크립트 (외부 라이브러리 없음) */
(function () {
  'use strict';
  const P = window.HUB_PATHS || { base: '', notes: {}, assets: {} };
  const G = window.HUB_GICHUL || [];
  const T = window.HUB_TOPICS || [];
  const W = window.HUB_WORDS || { abbr: [], dueum: [], terms: [] };
  const A = window.HUB_ANSWERS || [];
  const N = window.HUB_NOTES || [];
  const S = window.HUB_STORIES || {};
  const M = window.HUB_MAPS || { order: [], trees: {} };
  const GG = window.HUB_GGRADE || '';
  const DK = window.HUB_DK || [];
  const GR = ['최상', '상', '중', '하'];
  const gb = k => (k == null || k < 0 ? '' : `<span class="gr g${k}">${GR[k]}</span>`);
  const EXAM = new Date('2027-01-30T00:00:00+09:00');
  const DOMS = M.order.length ? M.order : [...new Set(G.map(x => x.d))];
  const $ = (s, r) => (r || document).querySelector(s);
  let main = $('#main');

  // ---------- 공통 도구
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().replace(/[\s·\-_/(),.]+/g, '');
  const noteUrl = f => (P.notes[f] ? P.base + encodeURI(P.notes[f]) : null);
  const assetUrl = f => (f && P.assets[f] ? P.base + encodeURI(P.assets[f]) : null);
  const domColor = d => `var(--c${Math.max(0, DOMS.indexOf(d)) % 11})`;
  const go = h => { location.hash = h; };
  const enc = encodeURIComponent;

  const reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /** 찾을 대상에 색인 글자 3종을 붙인다: _h 소문자·공백 제거 / _raw 원문 / _l 소문자 원문 */
  function ix(o, text) { o._raw = ' ' + text; o._l = o._raw.toLowerCase(); o._h = norm(text); return o; }
  /** 검색어 한 개 → 맞추는 방법. 대문자 약어(RAG)는 대소문자 구분 + 단어 앞머리, 짧은 영어는 단어 앞머리, 나머지는 공백 무시 포함 */
  function mkTok(t, strict) {
    const ascii = /^[\x21-\x7E]+$/.test(t);
    if (ascii && /[A-Z]/.test(t) && t.length <= 6) return { re: new RegExp('(?:^|[^A-Z])' + reEsc(t) + (strict ? '(?![A-Z])' : '')), raw: true, h: norm(t) };
    if (/^[a-z0-9]{1,3}$/.test(t)) return { re: new RegExp('(?:^|[^a-z0-9])' + reEsc(t)), raw: false, h: norm(t) };
    return { h: norm(t) };
  }
  const hit = (o, t) => (t.re ? t.re.test(t.raw ? o._raw : o._l) : o._h.includes(t.h));
  /** "RAG 보안|시큐리티" → 띄어쓰기 = 그리고, | = 또는 */
  function parseQuery(q) {
    return String(q || '').trim().split(/\s+/).filter(Boolean)
      .map(g => g.split('|').filter(x => norm(x)).map(mkTok)).filter(g => g.length);
  }
  const match = (o, groups) => groups.every(g => g.some(t => hit(o, t)));
  function hl(text, q) {
    let out = esc(text);
    const toks = String(q || '').trim().split(/[\s|]+/).filter(t => t.length > 0)
      .sort((a, b) => b.length - a.length).slice(0, 8);
    if (!toks.length) return out;
    toks.forEach(t => {
      const cs = /^[\x21-\x7E]+$/.test(t) && /[A-Z]/.test(t) && t.length <= 6;
      out = out.replace(new RegExp('(' + reEsc(esc(t)) + ')(?![^<]*>)', cs ? 'g' : 'gi'), '<mark>$1</mark>');
    });
    return out;
  }
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  // ---------- 색인
  G.forEach((x, i) => { x._i = i; x.gk = GG ? +GG[i] : 3; ix(x, x.q + ' ' + (x.tp !== x.q ? x.tp : '') + ' ' + x.d + ' ' + x.r + '회'); x._k = `${x.r}-${x.g}-${x.n}`; });
  T.forEach(x => { x.gk = GR.indexOf(x.gr); if (x.gk < 0) x.gk = 2; });
  T.forEach(x => ix(x, x.n + ' ' + x.id + ' ' + x.g + ' ' + x.d + ' ' + (x.kw || []).join(' ')));
  A.forEach(x => ix(x, x.t + ' ' + x.name + ' ' + (x.tags || []).join(' ') + ' ' + x.desc));
  N.forEach(x => ix(x, x.title + ' ' + x.name + ' ' + (x.tags || []).join(' ') + ' ' + x.desc));
  W.abbr.forEach(x => ix(x, x.a + ' ' + x.f + ' ' + x.m));
  W.dueum.forEach(x => ix(x, x.t + ' ' + x.a + ' ' + x.m));
  W.terms.forEach(x => ix(x, x.a + ' ' + x.ko + ' ' + x.m + ' ' + x.p + ' ' + x.s));
  const TID = Object.fromEntries(T.map(x => [x.id, x]));
  // 토픽 한 목록 U = 단권화 690토픽 + 단권화에 이어지지 않은 1순위 토픽
  const linked1 = new Set();
  DK.forEach(r => (r.t1 || []).forEach(i => linked1.add(i)));
  const U = DK.map(r => ({ n: r.m, d: r.d, up: r.tp, gk: Math.max(0, GR.indexOf(r.gr)), sc: r.sc, why: r.why, tid: (r.t1 || []).find(i => TID[i]) || null, dk: r }))
    .concat(T.filter(t => !linked1.has(t.id)).map(t => ({ n: t.n, d: t.d, up: t.g, gk: t.gk, sc: t.sc, why: t.why, tid: t.id, dk: null })));
  U.forEach((u, i) => { u._i = i; const ts = u.dk ? (u.dk.t1 || []).map(x => TID[x]).filter(Boolean) : [TID[u.tid]]; ix(u, u.n + ' ' + u.up + ' ' + u.d + ' ' + ts.map(t => t.n + ' ' + t.id + ' ' + (t.kw || []).join(' ')).join(' ')); });
  const ANS_BY_KEY = {};
  A.forEach(a => { if (a.key) ANS_BY_KEY[a.key] = a; });
  const INBOUND = {};
  T.forEach(t => (t.rel || []).forEach(r => r.v.forEach(v => { if (v.id) (INBOUND[v.id] = INBOUND[v.id] || []).push(t.id); })));

  /** 토픽 이름에서 기출 검색어 만들기: 한글 이름 + 괄호 안 영어 */
  const termCache = {};
  function topicTerms(name) {
    if (termCache[name]) return termCache[name];
    const raw = [];
    const base = name.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
    // 'BCM / BCP', 'DoS, DDos' 는 각각. 'ISO/IEC' 처럼 붙은 / 는 나누지 않음 (등급 계산 .quartz/grade.py 와 같은 규칙)
    const parts = base.split(/\s*,\s*|\s+\/\s+/).map(x => x.trim());
    if (parts.length > 1) parts.forEach(x => { if (norm(x).length >= 3) raw.push(x); });
    else if (norm(base).length >= 2) raw.push(base);
    (name.match(/\(([^)]*)\)/g) || []).forEach(p => {
      p.slice(1, -1).split(/[,/]/).forEach(s => { if (norm(s).length >= 3) raw.push(s.trim()); });
    });
    return (termCache[name] = [...new Set(raw)].map(t => (/\s/.test(t) ? { h: norm(t) } : mkTok(t, true))));
  }
  const gichulFor = name => { const ts = topicTerms(name); return ts.length ? G.filter(x => ts.some(t => hit(x, t))) : []; };
  const answersFor = name => { const ts = topicTerms(name); return ts.length ? A.filter(x => ts.some(t => hit(x, t))) : []; };

  // ---------- 조각
  const gTag = x => `<span class="tag${x.j === '컴시응' ? ' cs' : ''}">${x.r}-${x.g || '?'}-${x.n || '?'}${x.j === '컴시응' ? ' 컴' : ''}</span>`;
  function gRow(x, q, clip) {
    const a = x.j === '정관' ? ANS_BY_KEY[x._k] : null;
    return `<li class="row" data-g="${x._i}">${gTag(x)}${gb(x.gk)}<span class="q${clip ? ' clip' : ''}">${hl(x.q, q)}</span>` +
      (a ? '<span class="tag ok">내 답안</span>' : '') + `<span class="tag g">${esc(x.d)}</span></li>`;
  }
  function ansCard(a) {
    const u = noteUrl(a.f), im = assetUrl(a.img);
    const meta = [a.kind, a.src && a.src !== a.kind ? a.src : '', a.g ? a.g + '교시' : ''].filter(Boolean).join(' · ');
    return `<a class="card ans" href="${u || '#'}"${u ? '' : ' data-nolink'}>` +
      (im ? `<div class="th" style="background-image:url('${im.replace(/'/g, '%27')}')"></div>` : '<div class="th no">미리보기 없음</div>') +
      `<div class="bd"><b>${esc(a.t)}</b><span class="sub">${esc(meta)}</span></div></a>`;
  }
  const noteRow = (n, q) => { const u = noteUrl(n.f); return `<a class="note" href="${u || '#'}">${hl(n.title, q)}${n.desc ? `<small>${esc(n.desc)}</small>` : ''}</a>`; };

  // ---------- 서랍 (상세)
  const drawer = $('#drawer'), dBody = $('#drawerBody');
  const closeDrawer = () => { drawer.hidden = true; };
  $('#drawerX').onclick = closeDrawer;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  function openDrawer(html) { dBody.innerHTML = html; drawer.hidden = false; drawer.scrollTop = 0; }

  function showGichul(x) {
    const same = x.tp ? G.filter(y => y !== x && y.tp && norm(y.tp) === norm(x.tp)) : [];
    const tops = T.filter(t => topicTerms(t.n).some(k => hit(x, k))).slice(0, 8);
    const a = x.j === '정관' ? ANS_BY_KEY[x._k] : null;
    const key = (x.tp || x.q).replace(/\([^)]*\)/g, '').trim().split(/\s+/).slice(0, 3).join(' ');
    openDrawer(`<div class="sub">${gb(x.gk)} ${x.r}회 ${esc(x.j)} · ${x.g || '?'}교시 ${x.n || '?'}번 · ${esc(x.d)}${x.dt ? ' · ' + esc(x.dt) : ''}</div>
      <div class="big">${esc(x.q)}</div>
      <div class="acts">${a && noteUrl(a.f) ? `<a class="btn on" href="${noteUrl(a.f)}">내 답안 열기</a>` : ''}
        <a class="btn" href="#/gichul/${enc(key)}">비슷한 기출 찾기</a><a class="btn" href="#/home/${enc(key)}">전체에서 찾기</a></div>
      ${same.length ? `<h3>같은 토픽 다른 회차 (${same.length})</h3><ul class="list card">${same.slice(0, 20).map(y => gRow(y, '', true)).join('')}</ul>` : ''}
      ${tops.length ? `<h3>마인드맵 토픽</h3>${tops.map(t => `<a class="kw" href="#/rel/${t.id}">${esc(t.n)}</a>`).join('')}` : ''}`);
  }
  function showDk(u) {
    const gx = new Set(u.dk.gx || []);
    const keys = new Set((u.dk.g || []).filter(k => !gx.has(k))), g = G.filter(x => x.j === '정관' && keys.has(x._k)), an = answersFor(u.n), nu = noteUrl(u.dk.f);
    const key = u.n.replace(/\([^)]*\)/g, '').trim();
    openDrawer(`<div class="sub">${esc(u.d)} › ${esc(u.up)} · 단권화</div><div class="big">${gb(u.gk)} ${esc(u.n)}</div>
      <div class="sub">등급 근거: ${esc(u.why)} (${u.sc}점)</div>
      <div class="acts"><a class="btn on" href="#/home/${enc(key)}">전체에서 찾기</a><a class="btn" href="#/gichul/${enc(key)}">기출에서 찾기</a>${nu ? `<a class="btn" href="${nu}">내 정리 노트</a>` : ''}</div>
      <h3>정관 기출 (${g.length})</h3>${g.length ? `<ul class="list card">${g.map(y => gRow(y, '', true)).join('')}</ul>` : '<div class="sub">확인된 정관 기출이 없습니다.</div>'}
      ${gx.size ? `<div class="sub" style="margin-top:6px">⚠ 단권화 자료에 잘못 붙어 있던 기출 ${gx.size}건(${[...gx].join(', ')})은 뺐습니다 — 문제에 이 표준 번호가 없습니다.</div>` : ''}
      ${an.length ? `<h3>내 답안 (${an.length})</h3>${an.slice(0, 6).map(a => `<a class="note" href="${noteUrl(a.f) || '#'}">${esc(a.t)}<small>${esc(a.kind)} ${a.g ? a.g + '교시' : ''}</small></a>`).join('')}` : ''}
      <p class="sub" style="margin-top:14px">이 토픽은 1순위 마인드맵에는 없습니다 (그림·관계 없음).</p>`);
  }
  function showTopic(t, u) {
    const g = gichulFor(t.n), an = answersFor(t.n), im = assetUrl(t.img), nu = noteUrl(t.note);
    openDrawer(`<div class="sub">${esc(t.d)} › ${esc(t.g)} · ${t.id}</div><div class="big">${gb(t.gk)} ${esc(t.n)}</div>
      <div class="sub">등급 근거: ${esc(t.why || '')} (${t.sc}점)${u && u.dk && u.n !== t.n ? ` · 단권화 "${esc(u.n)}" ${gb(u.gk)}` : ''}</div>
      <div class="acts"><a class="btn on" href="#/rel/${t.id}">관계 보기</a><a class="btn" href="#/map/${enc(t.d)}/${t.id}">큰 지도에서 보기</a>
        ${nu ? `<a class="btn" href="${nu}">노트</a>` : ''}</div>
      ${t.kw && t.kw.length ? `<h3>키워드</h3>${t.kw.map(k => `<span class="kw" data-q="${esc(k)}">${esc(k)}</span>`).join('')}` : ''}
      ${im ? `<h3>마인드맵 그림</h3><a href="${im}" target="_blank" rel="noopener"><img loading="lazy" src="${im}" alt=""></a>` : ''}
      <h3>관련 기출 (${g.length})</h3>${g.length ? `<ul class="list card">${g.slice(0, 15).map(y => gRow(y, '', true)).join('')}</ul>` : '<div class="sub">이름으로 찾은 기출이 없습니다.</div>'}
      ${an.length ? `<h3>내 답안 (${an.length})</h3>${an.slice(0, 6).map(a => `<a class="note" href="${noteUrl(a.f) || '#'}">${esc(a.t)}<small>${esc(a.kind)} ${a.g ? a.g + '교시' : ''}</small></a>`).join('')}` : ''}`);
  }
  document.addEventListener('click', e => {
    const r = e.target.closest('[data-g]');
    if (r) { showGichul(G[+r.dataset.g]); return; }
    const k = e.target.closest('[data-q]');
    if (k) { closeDrawer(); go('#/home/' + enc(k.dataset.q)); return; }
    const t = e.target.closest('[data-t]');
    if (t && TID[t.dataset.t]) { showTopic(TID[t.dataset.t]); return; }
    const u = e.target.closest('[data-u]');
    if (u && U[+u.dataset.u]) { const x = U[+u.dataset.u]; if (x.tid) showTopic(TID[x.tid], x); else showDk(x); return; }
    if (e.target.closest('[data-nolink]')) e.preventDefault();
  });

  // ---------- 찾기 (홈)
  let notesIndex = null, notesLoading = null;
  function loadNotesIndex() {
    if (notesIndex) return Promise.resolve(notesIndex);
    if (!notesLoading) {
      notesLoading = fetch(P.base + 'static/contentIndex.json').then(r => r.json()).then(d => {
        notesIndex = Object.values(d).filter(v => v.filePath && v.slug !== 'index' && !/(^|\/)index$/.test(v.slug)).map(v => { const text = String(v.content || '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); const title = String(v.title || '').replace(/_/g, ' '); return ix({ slug: v.slug, title, text }, title + ' ' + text); });
        return notesIndex;
      }).catch(() => (notesIndex = []));
    }
    return notesLoading;
  }
  function snippet(text, q) {
    const tok = String(q).trim().split(/[\s|]+/)[0] || '';
    const i = text.toLowerCase().indexOf(tok.toLowerCase());
    const s = Math.max(0, i - 40);
    return (s > 0 ? '…' : '') + text.slice(s, s + 130).replace(/\s+/g, ' ') + '…';
  }
  function viewHome(arg) {
    const q0 = arg ? decodeURIComponent(arg) : '';
    main.innerHTML = `<h1>무엇을 찾을까요?</h1>
      <div class="search"><input id="q" type="search" placeholder="키워드 (예: RAG, SLA, 격리수준, AI 기본법)" value="${esc(q0)}" autocomplete="off"></div>
      <p class="hint">띄어 쓰면 모두 포함, <b>|</b> 는 둘 중 하나 (예: <code>데이터 품질|거버넌스</code>) · 기출 · 내 답안 · 마인드맵 토픽 · 단어 · 노트 본문을 한 번에 찾습니다</p>
      <div id="res"></div>`;
    const input = $('#q'), res = $('#res');
    const render = () => {
      const q = input.value.trim();
      history.replaceState(null, '', q ? '#/home/' + enc(q) : '#/home');
      if (!q) { res.innerHTML = homeMenu(); return; }
      const gs = parseQuery(q);
      const g = G.filter(x => match(x, gs)), a = A.filter(x => match(x, gs)), t = U.filter(x => match(x, gs));
      const ab = W.abbr.filter(x => match(x, gs)), du = W.dueum.filter(x => match(x, gs)), te = W.terms.filter(x => match(x, gs));
      const st = [];
      Object.entries(S).forEach(([d, s]) => s.steps.forEach(p => { if (match(p._ix || (p._ix = ix({}, p.s + ' ' + p.q + ' ' + p.k.join(' '))), gs)) st.push({ d, p }); }));
      const sec = (title, n, body, more) => n ? `<h2>${title} <small>${n}건</small>${more || ''}</h2>${body}` : '';
      res.innerHTML =
        sec('기출', g.length, `<ul class="list card">${g.slice(0, 12).map(x => gRow(x, q, true)).join('')}</ul>`, g.length > 12 ? ` <a href="#/gichul/${enc(q)}" style="font-size:13px">전체 보기 →</a>` : '') +
        sec('내 답안', a.length, `<div class="grid">${a.slice(0, 8).map(ansCard).join('')}</div>`) +
        sec('토픽', t.length, `<div class="card kv">${t.slice().sort((a, b) => a.gk - b.gk || b.sc - a.sc).slice(0, 40).map(x => `<span class="kw" data-u="${x._i}">${gb(x.gk)} ${hl(x.n, q)} <small class="sub">${esc(x.d)}</small></span>`).join('')}</div>`) +
        sec('단어', ab.length + du.length + te.length, `<div class="card"><table class="t"><tbody>` +
          ab.slice(0, 10).map(x => `<tr><td class="k">${hl(x.a, q)}</td><td>${hl(x.f, q)}</td><td>${hl(x.m, q)}</td></tr>`).join('') +
          du.slice(0, 8).map(x => `<tr><td class="k">${hl(x.t, q)}</td><td><b>${hl(x.a, q)}</b> <span class="sub">두음</span></td><td>${hl(x.m, q)}</td></tr>`).join('') +
          te.slice(0, 6).map(x => `<tr><td class="k">${hl(x.a, q)}</td><td>${hl(x.ko, q)}</td><td>${hl(x.m, q)}</td></tr>`).join('') +
          `</tbody></table></div>`, ` <a href="#/words/abbr/${enc(q)}" style="font-size:13px">단어에서 보기 →</a>`) +
        sec('분야 흐름(스토리)', st.length, `<div class="card">${st.slice(0, 8).map(x => `<a class="note" href="#/flow/${enc(x.d)}">${esc(x.d)} · ${esc(x.p.no)}. ${hl(x.p.s, q)}<small>${hl(x.p.k.join(' · '), q)}</small></a>`).join('')}</div>`) +
        `<div id="nres"></div>` +
        (g.length + a.length + t.length + ab.length + du.length + te.length + st.length ? '' : '<div class="empty card">기출·답안·토픽·단어에서는 찾지 못했습니다. 노트 본문을 찾는 중…</div>');
      loadNotesIndex().then(idx => {
        if (input.value.trim() !== q) return;
        const found = idx.filter(x => match(x, gs)).slice(0, 12);
        const box = $('#nres');
        if (box) box.innerHTML = found.length ? `<h2>노트 본문 <small>${found.length}건</small></h2><div class="card">${found.map(x => `<a class="note" href="${P.base + encodeURI(x.slug)}">${hl(x.title, q)}<small>${hl(snippet(x.text, q), q)}</small></a>`).join('')}</div>` : '';
      });
    };
    input.addEventListener('input', debounce(render, 120));
    render();
    if (window.matchMedia('(min-width: 700px)').matches) input.focus();
  }
  function homeMenu() {
    const last = Math.max(...G.map(x => x.r));
    const rounds = [...new Set(G.map(x => x.r))].sort((a, b) => b - a).slice(0, 6);
    return `<div class="menu">
      <a class="card top" href="#/top"><i>${U.filter(t => t.gk === 0).length}토픽</i><b>★ 최상 — 무조건 나올 것</b><span>최상·상·중·하 등급별로 토픽 · 꼭 나올 것 · 기출을 한 화면에</span></a>
      <a class="card" href="#/gichul"><i>${G.length}문제</i><b>기출</b><span>116~${last}회 정관·컴시응. 키워드·회차·분야로 바로 찾기</span></a>
      <a class="card" href="#/map"><i>${T.length}토픽</i><b>큰 마인드맵</b><span>11개 분야 → 상위 토픽 → 토픽 → 목차·키워드·두음. 펼치고 확대</span></a>
      <a class="card" href="#/rel"><i>관계</i><b>토픽 관계</b><span>같은 묶음 · 안에 나온 개념 · 나를 언급한 토픽 + 관련 기출</span></a>
      <a class="card" href="#/flow"><i>${Object.keys(S).length}분야</i><b>분야 흐름</b><span>분야 전체를 한 이야기로 (장면 → 키워드 → 다음 이유)</span></a>
      <a class="card" href="#/words"><i>${W.abbr.length + W.dueum.length + W.terms.length}개</i><b>단어</b><span>약어 · 두음 · 답안 용어. 뜻 가리고 맞히기</span></a>
      <a class="card" href="#/answers"><i>${A.length}개</i><b>내 답안</b><span>기출 · 모의 · 예상 답안지를 그림으로 훑어보기</span></a>
    </div>
    <h2>최근 회차</h2><div class="chips">${rounds.map(r => `<a class="chip" href="#/gichul/${r}회">${r}회</a>`).join('')}</div>
    <h2>분야별 기출</h2><div class="chips">${DOMS.map(d => `<a class="chip" href="#/gichul/?d=${enc(d)}">${esc(d)} <small>${G.filter(x => x.d === d).length}</small></a>`).join('')}</div>
    <p class="sub" style="margin-top:26px">${noteUrl('1_공부/꿀팁_강사.md') ? `<a href="${noteUrl('1_공부/꿀팁_강사.md')}"><b>강사 꿀팁 모음</b></a> · ` : ''}노트 전체 목록은 <a href="#/notes">노트</a> · 폰 셀프 테스트 단어장은 <a href="https://oronaminc.github.io/itpe-cards/" target="_blank" rel="noopener">itpe-cards</a></p>`;
  }

  // ---------- 기출
  const gState = { q: '', j: '정관', g: 0, d: '', gr: -1, from: 0, group: false, n: 150 };
  function viewGichul(arg) {
    if (arg != null) {
      const s = decodeURIComponent(arg);
      const m = s.match(/^\?d=(.*)$/);
      if (m) { gState.d = m[1]; gState.q = ''; } else { gState.q = s; }
    }
    const rounds = [...new Set(G.map(x => x.r))].sort((a, b) => b - a);
    main.innerHTML = `<h1>기출 찾기</h1>
      <div class="bar"><input id="gq" type="search" placeholder="키워드 (띄어쓰기 = 모두 포함, | = 또는) 예: 품질 AI" value="${esc(gState.q)}" autocomplete="off">
        <select id="gfrom"><option value="0">전체 회차</option>${[135, 130, 125, 120].map(r => `<option value="${r}">${r}회 이후</option>`).join('')}${rounds.map(r => `<option value="=${r}">${r}회만</option>`).join('')}</select>
        <button class="btn" id="ggroup">토픽별로 묶기</button></div>
      <div class="chips" id="gj">${['정관', '컴시응', '전체'].map(j => `<span class="chip" data-j="${j}">${j}</span>`).join('')}
        <span style="width:10px"></span>${[0, 1, 2, 3, 4].map(g => `<span class="chip" data-gy="${g}">${g ? g + '교시' : '모든 교시'}</span>`).join('')}
        <span style="width:10px"></span>${[-1, 0, 1, 2, 3].map(k => `<span class="chip" data-gk="${k}">${k < 0 ? '모든 등급' : GR[k]}</span>`).join('')}</div>
      <div class="chips" id="gd"><span class="chip" data-d="">모든 분야</span>${DOMS.map(d => `<span class="chip" data-d="${esc(d)}">${esc(d)}</span>`).join('')}</div>
      <p class="sub" id="gcount"></p><div class="card" id="glist"></div>`;
    const input = $('#gq');
    $('#gfrom').value = String(gState.from);
    const render = () => {
      main.querySelectorAll('[data-j]').forEach(c => c.classList.toggle('on', c.dataset.j === gState.j));
      main.querySelectorAll('[data-gy]').forEach(c => c.classList.toggle('on', +c.dataset.gy === gState.g));
      main.querySelectorAll('[data-d]').forEach(c => c.classList.toggle('on', c.dataset.d === gState.d));
      main.querySelectorAll('[data-gk]').forEach(c => c.classList.toggle('on', +c.dataset.gk === gState.gr));
      $('#ggroup').classList.toggle('on', gState.group);
      const gs = parseQuery(gState.q), f = String(gState.from);
      const rows = G.filter(x => (gState.j === '전체' || x.j === gState.j) && (!gState.g || x.g === gState.g) && (!gState.d || x.d === gState.d) && (gState.gr < 0 || x.gk === gState.gr) &&
        (f[0] === '=' ? x.r === +f.slice(1) : x.r >= +f) && match(x, gs));
      $('#gcount').textContent = `${rows.length}문제` + (rows.length ? ` · ${Math.min(...rows.map(x => x.r))}~${Math.max(...rows.map(x => x.r))}회` : '');
      const list = $('#glist');
      if (!rows.length) { list.innerHTML = '<div class="empty">조건에 맞는 기출이 없습니다. 키워드를 줄이거나 종목·교시를 "전체"로 바꿔 보세요.</div>'; return; }
      if (gState.group) {
        const by = {};
        rows.forEach(x => { const k = norm(x.tp || x.q); (by[k] = by[k] || []).push(x); });
        const grp = Object.values(by).sort((a, b) => b.length - a.length || b[0].r - a[0].r).slice(0, gState.n);
        list.innerHTML = '<ul class="list">' + grp.map(v => `<li class="row" data-g="${v[0]._i}"><span class="tag">${v.length}회 출제</span>${gb(Math.min(...v.map(x => x.gk)))}<span class="q">${hl(v[0].tp || v[0].q, gState.q)}<br><span class="sub">${v.map(x => `${x.r}-${x.g}${x.j === '컴시응' ? '컴' : ''}`).join(' · ')}</span></span><span class="tag g">${esc(v[0].d)}</span></li>`).join('') + '</ul>';
      } else {
        list.innerHTML = '<ul class="list">' + rows.slice(0, gState.n).map(x => gRow(x, gState.q)).join('') + '</ul>' +
          (rows.length > gState.n ? `<button class="more" id="gmore">더 보기 (${rows.length - gState.n}문제 남음)</button>` : '');
        const mb = $('#gmore'); if (mb) mb.onclick = () => { gState.n += 300; render(); };
      }
    };
    input.addEventListener('input', debounce(() => { gState.q = input.value; gState.n = 150; render(); }, 120));
    $('#gfrom').onchange = e => { gState.from = e.target.value; render(); };
    $('#ggroup').onclick = () => { gState.group = !gState.group; render(); };
    main.addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return;
      if (c.dataset.j) gState.j = c.dataset.j; else if (c.dataset.gk != null) gState.gr = +c.dataset.gk; else if (c.dataset.gy != null) gState.g = +c.dataset.gy; else if (c.dataset.d != null) gState.d = c.dataset.d; else return;
      gState.n = 150; render();
    });
    render();
    if (window.matchMedia('(min-width: 700px)').matches) input.focus();
  }

  // ---------- 큰 마인드맵
  const ROW = 30, GAP = 40;
  let mapRoot = null, mapUid = 0;
  const mapView = { x: 30, y: 80, k: 1, dom: '', hits: [], hi: 0, cur: null, gf: 9 };
  function prep(n, depth, parent) {
    n._d = depth; n._p = parent; n._u = ++mapUid;
    (n.c || []).forEach(c => prep(c, depth + 1, n));
  }
  function buildMapRoot() {
    if (mapRoot) return;
    mapRoot = { t: '정보관리기술사', c: M.order.map(d => M.trees[d]) };
    prep(mapRoot, 0, null);
    // 등급: 토픽 = 자기 등급, 위쪽 가지 = 아래 토픽 중 가장 높은 등급, 토픽 아래(목차) = 그대로 보임
    (function best(n, inTopic) { if (inTopic) { n._best = 0; (n.c || []).forEach(c => best(c, true)); return 0; } if (n.id) { n._gk = TID[n.id] ? TID[n.id].gk : 2; n._best = n._gk; (n.c || []).forEach(c => best(c, true)); return n._best; } n._best = Math.min(9, ...(n.c || []).map(c => best(c, false))); return n._best; })(mapRoot, false);
    mapRoot.c.forEach(d => { d._tc = 0; (function mark(n) { n._dom = d.t; if (n.id) d._tc++; (n.c || []).forEach(mark); })(d); });
  }
  const meas = (() => { const c = document.createElement('canvas').getContext('2d'); return (s, bold, size) => { c.font = `${bold ? 700 : 400} ${size || 13}px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`; return c.measureText(s).width; }; })();
  const label = n => { const t = (n._gk === 0 ? '★ ' : '') + n.t; return t.length > 44 ? t.slice(0, 43) + '…' : t; };
  const shown = n => (mapView.gf >= 3 ? n.c : n.c.filter(c => c._best <= mapView.gf));
  function setOpenDepth(root, depth) { (function w(n) { n._o = n._d - root._d < depth && !!(n.c && n.c.length); (n.c || []).forEach(w); })(root); }
  function viewMap(a1, a2) {
    buildMapRoot();
    main.classList.add('wide');
    const dom = a1 ? decodeURIComponent(a1) : '';
    main.innerHTML = `<div class="mapwrap">
      <div class="maptools"><input id="mq" type="search" placeholder="지도에서 찾기" autocomplete="off"><span class="sub" id="mcount"></span>
        <button class="btn" id="mprev" hidden>◀</button><button class="btn" id="mnext" hidden>▶</button>
        <span style="flex:1"></span>
        <button class="btn" data-gf="0">★ 최상만</button><button class="btn" data-gf="1">상 이상</button><span style="width:6px"></span>
        <button class="btn" data-lv="1">분야</button><button class="btn" data-lv="2">상위 토픽</button><button class="btn" data-lv="3">토픽</button><button class="btn" data-lv="4">목차</button><button class="btn" data-lv="9">전부</button>
        <button class="btn" id="mminus">−</button><button class="btn" id="mplus">＋</button><button class="btn" id="mfit">맞춤</button></div>
      <div id="mapPan"><div id="mapInner"><svg><g id="mapLinks"></g></svg><div id="mapNodes"></div></div></div>
      <div class="mapdom"><span class="chip" data-md="">전체</span>${M.order.map(d => `<span class="chip" data-md="${esc(d)}">${esc(d)}</span>`).join('')}</div></div>`;
    const pan = $('#mapPan'), inner = $('#mapInner'), nodesEl = $('#mapNodes'), linksEl = $('#mapLinks');
    let root = mapRoot, visible = [];
    const apply = () => { inner.style.transform = `translate(${mapView.x}px,${mapView.y}px) scale(${mapView.k})`; };
    const widthOf = (n, d) => Math.ceil(meas(label(n), true, d === 0 ? 15 : 13) * 1.04) + 24 + (n.c && n.c.length ? 16 : 0) + (n.id ? 20 : 0);
    function layoutSide(kids, side, startX) {
      const list = [], maxW = [];
      const collect = (n, d) => { n._vd = d; n._side = side; n._w = widthOf(n, d); maxW[d] = Math.max(maxW[d] || 0, n._w); list.push(n); n._k = n._o ? shown(n) : []; if (!n._k.length) n._k = null; if (n._k) n._k.forEach(c => collect(c, d + 1)); };
      kids.forEach(k => collect(k, 1));
      const colX = []; colX[1] = startX; for (let d = 1; d < maxW.length; d++) colX[d + 1] = colX[d] + maxW[d] + GAP;
      let y = 0;
      const place = n => { if (n._k) { n._k.forEach(place); n._y = (n._k[0]._y + n._k[n._k.length - 1]._y) / 2; } else { n._y = y; y += ROW; } };
      kids.forEach(place);
      const off = -(y - ROW) / 2;
      list.forEach(n => { n._y += off; n._x = side > 0 ? colX[n._vd] : -(colX[n._vd] + n._w); });
      return list;
    }
    /** 가운데 뿌리에서 좌우로 뻗는 마인드맵 배치 (전체 보기일 때만 좌우, 한 분야는 오른쪽으로) */
    function layout() {
      root._vd = 0; root._side = 1; root._w = widthOf(root, 0); root._x = -root._w / 2; root._y = 0;
      visible = [root];
      if (!root._o) return;
      let right = shown(root), left = [];
      if (root === mapRoot) {
        const total = root.c.reduce((a, d) => a + d._tc, 0); let acc = 0; right = [];
        shown(root).forEach(d => { (acc < total / 2 ? right : left).push(d); acc += d._tc; });
      }
      visible = visible.concat(layoutSide(right, 1, root._w / 2 + GAP), layoutSide(left, -1, root._w / 2 + GAP));
    }
    function draw() {
      layout();
      nodesEl.innerHTML = visible.map(n => {
        const cls = ['mn', 'd' + Math.min(n._vd + (root === mapRoot ? 0 : 1), 3)];
        if (n.c && n.c.length) cls.push('has'); if (n._o) cls.push('open'); if (n.id) cls.push('tp', 'k' + n._gk);
        if (mapView.hits.includes(n)) cls.push('hit'); if (mapView.cur === n) cls.push('cur');
        const isDom = n._p === mapRoot;
        return `<div class="${cls.join(' ')}" data-u="${n._u}" style="left:${n._x}px;top:${n._y}px;width:${n._w}px${isDom ? `;background:${domColor(n.t)}` : ''}" title="${esc(n.t)}">${esc(label(n))}${n.id ? `<span class="go" data-t="${n.id}">↗</span>` : ''}</div>`;
      }).join('');
      linksEl.innerHTML = visible.filter(n => n !== root).map(n => {
        const p = n._p, r = n._side > 0, x1 = r ? p._x + p._w : p._x, x2 = r ? n._x : n._x + n._w, mx = (x1 + x2) / 2;
        return `<path d="M${x1},${p._y}C${mx},${p._y} ${mx},${n._y} ${x2},${n._y}"${n._vd <= 2 ? ` style="stroke:${domColor(n._dom)};opacity:.6"` : ''}/>`;
      }).join('');
      apply();
    }
    const byU = u => visible.find(n => n._u === +u);
    function fit() {
      const xs = visible.map(n => n._x), xe = visible.map(n => n._x + n._w), ys = visible.map(n => n._y);
      const x0 = Math.min(...xs), x1 = Math.max(...xe), y0 = Math.min(...ys) - ROW / 2, y1 = Math.max(...ys) + ROW / 2;
      const r = pan.getBoundingClientRect(), padT = 58, padB = 54, h = r.height - padT - padB;
      mapView.k = Math.max(0.12, Math.min(1.15, h / (y1 - y0), (r.width - 36) / (x1 - x0)));
      mapView.x = (r.width - (x0 + x1) * mapView.k) / 2; mapView.y = padT + h / 2 - (y0 + y1) / 2 * mapView.k; apply();
    }
    function center(n) { const r = pan.getBoundingClientRect(); mapView.x = r.width / 2 - (n._x + n._w / 2) * mapView.k; mapView.y = r.height / 2 - n._y * mapView.k; apply(); }
    function setDom(d, keep) {
      mapView.dom = d; root = d ? mapRoot.c.find(x => x.t === d) || mapRoot : mapRoot;
      if (!keep) setOpenDepth(root, 2);
      main.querySelectorAll('[data-md]').forEach(c => c.classList.toggle('on', c.dataset.md === d));
      draw(); fit();
    }
    nodesEl.addEventListener('click', e => {
      if (e.target.closest('[data-t]')) return;
      const el = e.target.closest('.mn'); if (!el) return;
      const n = byU(el.dataset.u); if (!n || !(n.c && n.c.length)) return;
      const ox = n._x, oy = n._y; n._o = !n._o; draw();
      mapView.x += (ox - n._x) * mapView.k; mapView.y += (oy - n._y) * mapView.k; apply();
    });
    main.querySelector('.maptools').addEventListener('click', e => {
      const f = e.target.closest('[data-gf]');
      if (f) { const v = +f.dataset.gf; mapView.gf = mapView.gf === v ? 9 : v; main.querySelectorAll('[data-gf]').forEach(x => x.classList.toggle('on', +x.dataset.gf === mapView.gf)); setOpenDepth(root, mapView.gf < 3 ? (root === mapRoot ? 3 : 2) : 2); draw(); fit(); return; }
      const b = e.target.closest('[data-lv]'); if (!b) return; const whole = root === mapRoot; setOpenDepth(root, Math.min(+b.dataset.lv, whole ? 5 : 99) - (whole ? 0 : 1) || 1); draw(); fit(); });
    main.querySelector('.mapdom').addEventListener('click', e => { const c = e.target.closest('[data-md]'); if (c) { history.replaceState(null, '', '#/map' + (c.dataset.md ? '/' + enc(c.dataset.md) : '')); setDom(c.dataset.md); } });
    const zoom = (f, cx, cy) => { const r = pan.getBoundingClientRect(); cx = cx == null ? r.width / 2 : cx; cy = cy == null ? r.height / 2 : cy; const k = Math.max(0.1, Math.min(2.5, mapView.k * f)); mapView.x = cx - (cx - mapView.x) * (k / mapView.k); mapView.y = cy - (cy - mapView.y) * (k / mapView.k); mapView.k = k; apply(); };
    $('#mplus').onclick = () => zoom(1.25); $('#mminus').onclick = () => zoom(0.8); $('#mfit').onclick = fit;
    pan.addEventListener('wheel', e => { e.preventDefault(); const r = pan.getBoundingClientRect(); if (e.ctrlKey || e.metaKey) zoom(e.deltaY < 0 ? 1.12 : 0.89, e.clientX - r.left, e.clientY - r.top); else { mapView.x -= e.deltaX; mapView.y -= e.deltaY; apply(); } }, { passive: false });
    let dragging = null;
    pan.addEventListener('pointerdown', e => { if (e.target.closest('.mn')) return; dragging = { x: e.clientX - mapView.x, y: e.clientY - mapView.y }; pan.classList.add('drag'); pan.setPointerCapture(e.pointerId); });
    pan.addEventListener('pointermove', e => { if (!dragging) return; mapView.x = e.clientX - dragging.x; mapView.y = e.clientY - dragging.y; apply(); });
    pan.addEventListener('pointerup', () => { dragging = null; pan.classList.remove('drag'); });
    function reveal(n) { for (let p = n._p; p; p = p._p) p._o = true; }
    function focusHit() {
      const n = mapView.hits[mapView.hi]; if (!n) return;
      mapView.cur = n; draw(); center(n);
      $('#mcount').textContent = `${mapView.hi + 1} / ${mapView.hits.length}`;
    }
    const mq = $('#mq');
    mq.addEventListener('input', debounce(() => {
      const t = norm(mq.value); mapView.hits = []; mapView.cur = null;
      if (t.length >= 2) { (function f(n) { if (norm(n.t).includes(t)) mapView.hits.push(n); (n.c || []).forEach(f); })(root); }
      mapView.hits = mapView.hits.slice(0, 200); mapView.hits.forEach(reveal); mapView.hi = 0;
      $('#mprev').hidden = $('#mnext').hidden = mapView.hits.length < 2;
      if (mapView.hits.length) focusHit(); else { $('#mcount').textContent = t.length >= 2 ? '없음' : ''; draw(); }
    }, 200));
    $('#mnext').onclick = () => { mapView.hi = (mapView.hi + 1) % mapView.hits.length; focusHit(); };
    $('#mprev').onclick = () => { mapView.hi = (mapView.hi - 1 + mapView.hits.length) % mapView.hits.length; focusHit(); };
    mapView.hits = []; mapView.cur = null; mapView.gf = 9;
    setDom(dom && M.trees[dom] ? dom : '');
    if (a2) { let tgt = null; (function f(n) { if (n.id === a2) tgt = n; (n.c || []).forEach(f); })(root); if (tgt) { reveal(tgt); tgt._o = true; mapView.cur = tgt; draw(); mapView.k = 1; center(tgt); } }
  }

  // ---------- 관계
  const REL = { '같은 묶음': ['같은 묶음', 'var(--c0)'], '지도 안 개념': ['안에 나온 개념', 'var(--c1)'], '이 토픽을 언급한 지도': ['나를 언급한 토픽', 'var(--c3)'] };
  function neighbors(t) {
    const out = [], seen = new Set();
    (t.rel || []).forEach(r => r.v.forEach(v => { const k = v.id || v.n; if (seen.has(k)) return; seen.add(k); out.push({ id: v.id, n: v.id && TID[v.id] ? TID[v.id].n : v.n, k: r.k }); }));
    (INBOUND[t.id] || []).forEach(id => { if (!seen.has(id) && TID[id]) { seen.add(id); out.push({ id, n: TID[id].n, k: '이 토픽을 언급한 지도' }); } });
    return out;
  }
  function relSvg(t) {
    const ns = neighbors(t).slice(0, 18), W0 = 920, H0 = Math.max(420, 300 + ns.length * 14), cx = W0 / 2, cy = H0 / 2, rx = 330, ry = H0 / 2 - 50;
    const short = s => (s.length > 16 ? s.slice(0, 15) + '…' : s);
    const box = (x, y, text, cls, attr, col) => { const big = cls === 'n c', w = Math.max(70, meas(text, big, big ? 15 : 13) + 26); return `<g class="${cls}" ${attr || ''} transform="translate(${x - w / 2},${y - 17})"><rect width="${w}" height="34" rx="8"${col ? ` style="stroke:${col}"` : ''}/><text x="${w / 2}" y="22" text-anchor="middle">${esc(text)}</text></g>`; };
    let edges = '', nodes = '';
    ns.forEach((n, i) => {
      const a = -Math.PI / 2 + (i / ns.length) * Math.PI * 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), col = (REL[n.k] || ['', 'var(--sub)'])[1];
      edges += `<line class="e" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" style="stroke:${col}"/>`;
      nodes += box(x, y, short(n.n), 'n ' + (n.id ? 'link' : 'ext'), n.id ? `data-rel="${n.id}"` : '', col);
    });
    return `<svg id="relSvg" viewBox="0 0 ${W0} ${H0}" role="img" aria-label="${esc(t.n)} 관계도">${edges}${nodes}${box(cx, cy, short(t.n), 'n c')}</svg>` +
      (ns.length ? '' : '<div class="empty">이 토픽은 지도에 적힌 연관 토픽이 없습니다.</div>');
  }
  function viewRel(arg) {
    const cur = TID[arg] || null;
    main.innerHTML = `<h1>토픽 관계</h1><p class="sub">1순위 ${T.length}토픽 · 마인드맵의 "🔗 연관" 줄에서 뽑은 관계입니다. 실선 = 지도에 있는 토픽(누르면 이동), 점선 = 지도 밖 토픽</p>
      <div class="split"><div class="card pick"><div class="bar" style="margin:8px"><input id="rq" type="search" placeholder="토픽 찾기" autocomplete="off"></div><div id="rlist"></div></div>
      <div id="rmain"></div></div>`;
    const list = $('#rlist'), rq = $('#rq');
    const renderList = () => {
      const gs = parseQuery(rq.value);
      list.innerHTML = DOMS.map(d => { const ts = T.filter(t => t.d === d && match(t, gs)).sort((a, b) => a.gk - b.gk); return ts.length ? `<h4>${esc(d)} (${ts.length})</h4>` + ts.map(t => `<a class="row${cur && t.id === cur.id ? ' on' : ''}" href="#/rel/${t.id}" style="color:inherit"><span class="q">${esc(t.n)}</span>${gb(t.gk)}</a>`).join('') : ''; }).join('') || '<div class="empty">없음</div>';
    };
    rq.addEventListener('input', debounce(renderList, 120)); renderList();
    const on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'center' });
    const rm = $('#rmain');
    if (!cur) { rm.innerHTML = '<div class="card empty">왼쪽에서 토픽을 고르거나, 찾기에서 토픽을 누르면 관계도가 나옵니다.</div>'; return; }
    const g = gichulFor(cur.n), an = answersFor(cur.n), im = assetUrl(cur.img), nu = noteUrl(cur.note);
    rm.innerHTML = `<div class="card">${relSvg(cur)}<div class="legend">${Object.values(REL).map(v => `<span><i style="background:${v[1]}"></i>${v[0]}</span>`).join('')}</div></div>
      <div class="card kv" style="margin-top:14px"><div class="sub">${esc(cur.d)} › ${esc(cur.g)} · ${cur.id}</div><div style="font-size:18px;font-weight:700;margin:2px 0 2px">${gb(cur.gk)} ${esc(cur.n)}</div><div class="sub" style="margin-bottom:8px">등급 근거: ${esc(cur.why || '')} (${cur.sc}점)</div>
        <div class="acts" style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn" href="#/map/${enc(cur.d)}/${cur.id}">큰 지도에서 보기</a><a class="btn" href="#/flow/${enc(cur.d)}">${esc(cur.d)} 흐름</a>${nu ? `<a class="btn" href="${nu}">노트</a>` : ''}</div>
        ${cur.kw && cur.kw.length ? `<h3>키워드</h3>${cur.kw.map(k => `<span class="kw" data-q="${esc(k)}">${esc(k)}</span>`).join('')}` : ''}
        <h3>관련 기출 (${g.length})</h3>${g.length ? `<ul class="list">${g.slice(0, 20).map(y => gRow(y, '', true)).join('')}</ul>` : '<span class="sub">이름으로 찾은 기출이 없습니다.</span>'}
        ${an.length ? `<h3>내 답안 (${an.length})</h3><div class="grid">${an.slice(0, 4).map(ansCard).join('')}</div>` : ''}
        ${im ? `<h3>마인드맵 그림</h3><a href="${im}" target="_blank" rel="noopener"><img loading="lazy" src="${im}" alt="" style="max-width:100%;border:1px solid var(--line);border-radius:8px;background:#fff"></a>` : ''}</div>`;
    rm.addEventListener('click', e => { const n = e.target.closest('[data-rel]'); if (n) go('#/rel/' + n.dataset.rel); });
  }

  // ---------- 분야 흐름
  function viewFlow(arg) {
    const ds = Object.keys(S), d = arg && S[decodeURIComponent(arg)] ? decodeURIComponent(arg) : ds[0];
    const s = S[d]; if (!s) { main.innerHTML = '<div class="empty card">스토리 지도가 없습니다.</div>'; return; }
    const nu = noteUrl(s.note);
    main.innerHTML = `<h1>분야 흐름</h1><p class="sub">분야 전체를 한 이야기로 읽기 — 장면 순서대로 키워드가 어떻게 이어지는지 봅니다. 키워드를 누르면 전체에서 찾습니다.</p>
      <div class="chips">${ds.map(x => `<a class="chip${x === d ? ' on' : ''}" href="#/flow/${enc(x)}">${esc(x)}</a>`).join('')}</div>
      ${s.quote ? `<div class="card quote">${esc(s.quote)}</div>` : ''}
      ${s.one ? `<p class="sub" style="margin:10px 4px">${esc(s.one)}</p>` : ''}
      <h2>이야기 줄기 <small>${s.steps.length}장면</small>${nu ? ` <a href="${nu}" style="font-size:13px">노트 원문 →</a>` : ''}</h2>
      <div class="flow">${s.steps.map(p => `<div class="card step"><span class="no">${esc(p.no)}</span><b>${esc(p.s)}</b><p>${esc(p.q)}</p>${p.k.map(k => `<span class="kw" data-q="${esc(k.replace(/[★\[\]]|\(.*?\)|↔.*$/g, '').trim())}">${esc(k)}</span>`).join('')}${p.nx ? `<div class="nx">→ ${esc(p.nx)}</div>` : ''}</div>`).join('')}</div>
      ${s.must.length ? `<h2>꼭 나올 것 <small>근거</small></h2><div class="card"><table class="t"><tbody>${s.must.map(m => `<tr><td class="k" style="white-space:normal;min-width:180px">${esc(m.t)}</td><td>${esc(m.w)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  }

  // ---------- 단어
  const wState = { tab: 'abbr', q: '', d: '', veil: false };
  function viewWords(a1, a2) {
    if (a1 && W[a1]) wState.tab = a1;
    if (a2 != null) wState.q = decodeURIComponent(a2);
    const tabs = { abbr: '약어', dueum: '두음', terms: '답안 용어' };
    main.innerHTML = `<h1>단어</h1>
      <div class="bar">${Object.entries(tabs).map(([k, v]) => `<button class="btn" data-wt="${k}">${v} <small>${W[k].length}</small></button>`).join('')}
        <input id="wq" type="search" placeholder="단어·뜻으로 찾기" value="${esc(wState.q)}" autocomplete="off">
        <label><input type="checkbox" id="wveil"> 뜻 가리기 (눌러서 확인)</label></div>
      <div class="chips" id="wd"></div><p class="sub" id="wcount"></p><div class="card" id="wlist"></div>`;
    $('#wveil').checked = wState.veil;
    const render = () => {
      main.querySelectorAll('[data-wt]').forEach(b => b.classList.toggle('on', b.dataset.wt === wState.tab));
      const all = W[wState.tab], ds = [...new Set(all.map(x => x.d))];
      if (wState.d && !ds.includes(wState.d)) wState.d = '';
      $('#wd').innerHTML = `<span class="chip${wState.d ? '' : ' on'}" data-wd="">전체</span>` + ds.map(d => `<span class="chip${wState.d === d ? ' on' : ''}" data-wd="${esc(d)}">${esc(d)}</span>`).join('');
      const gs = parseQuery(wState.q), rows = all.filter(x => (!wState.d || x.d === wState.d) && match(x, gs)), q = wState.q;
      $('#wcount').textContent = rows.length + '개';
      const head = { abbr: ['약어', '뭐의 약자', '해석'], dueum: ['토픽', '두음', '풀이'], terms: ['용어', '뜻', '짝·반대', '표 8글자', '예문'] }[wState.tab];
      const body = rows.slice(0, 700).map(x => wState.tab === 'abbr' ? `<tr><td class="k">${hl(x.a, q)}</td><td class="v">${hl(x.f, q)}</td><td class="v">${hl(x.m, q)}</td></tr>`
        : wState.tab === 'dueum' ? `<tr><td class="k" style="white-space:normal">${hl(x.t, q)}</td><td class="k">${hl(x.a, q)}</td><td class="v">${hl(x.m, q)}</td></tr>`
          : `<tr><td class="k" style="white-space:normal">${hl(x.a, q)}<br><span class="sub">${hl(x.ko, q)}</span></td><td class="v">${hl(x.m, q)}</td><td class="v">${esc(x.p)}</td><td class="v"><b>${esc(x.s)}</b></td><td class="v">${esc(x.e)}</td></tr>`).join('');
      $('#wlist').innerHTML = rows.length ? `<table class="t${wState.veil ? ' veil' : ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>` : '<div class="empty">없음</div>';
    };
    $('#wq').addEventListener('input', debounce(e => { wState.q = $('#wq').value; render(); }, 120));
    $('#wveil').onchange = e => { wState.veil = e.target.checked; render(); };
    main.addEventListener('click', e => {
      const b = e.target.closest('[data-wt]'); if (b) { wState.tab = b.dataset.wt; wState.d = ''; render(); return; }
      const c = e.target.closest('[data-wd]'); if (c) { wState.d = c.dataset.wd; render(); return; }
      const v = e.target.closest('.veil td.v'); if (v) v.parentNode.querySelectorAll('td.v').forEach(td => td.classList.toggle('show'));
    });
    render();
  }

  // ---------- 답안
  const aState = { kind: '', g: '', q: '' };
  function viewAnswers() {
    const kinds = [...new Set(A.map(a => a.kind))];
    main.innerHTML = `<h1>내 답안</h1><div class="bar"><input id="aq" type="search" placeholder="토픽·태그로 찾기" value="${esc(aState.q)}" autocomplete="off"></div>
      <div class="chips"><span class="chip" data-ak="">전체</span>${kinds.map(k => `<span class="chip" data-ak="${esc(k)}">${esc(k)} <small>${A.filter(a => a.kind === k).length}</small></span>`).join('')}
        <span style="width:10px"></span>${['', '1', '2', '3', '4'].map(g => `<span class="chip" data-ag="${g}">${g ? g + '교시' : '모든 교시'}</span>`).join('')}</div>
      <p class="sub" id="acount"></p><div class="grid" id="alist"></div>`;
    const render = () => {
      main.querySelectorAll('[data-ak]').forEach(c => c.classList.toggle('on', c.dataset.ak === aState.kind));
      main.querySelectorAll('[data-ag]').forEach(c => c.classList.toggle('on', c.dataset.ag === aState.g));
      const gs = parseQuery(aState.q), rows = A.filter(a => (!aState.kind || a.kind === aState.kind) && (!aState.g || a.g === aState.g) && match(a, gs));
      $('#acount').textContent = rows.length + '개';
      $('#alist').innerHTML = rows.map(ansCard).join('') || '<div class="empty">없음</div>';
    };
    $('#aq').addEventListener('input', debounce(() => { aState.q = $('#aq').value; render(); }, 120));
    main.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; if (c.dataset.ak != null) aState.kind = c.dataset.ak; else if (c.dataset.ag != null) aState.g = c.dataset.ag; else return; render(); });
    render();
  }

  // ---------- 노트
  const NGROUPS = [
    ['단권화 · 계획 · 꿀팁', f => /^1_공부\/[^/]+$/.test(f)], ['토픽 노트', f => f.startsWith('1_공부/토픽/')], ['마인드맵 · 스토리 지도', f => f.startsWith('1_공부/마인드맵/')],
    ['백지 쓰기', f => f.startsWith('1_공부/백지/')], ['답안 규칙 (기준)', f => f.startsWith('2_답안/기준/')], ['법제도', f => f.startsWith('2_답안/법제도/')],
    ['예상 문제 · 주제 노트', f => f.startsWith('2_답안/예상/')], ['모의 정리', f => f.startsWith('2_답안/모의/')], ['기출 분석', f => f.startsWith('3_기출/분석/')],
    ['기출 색인 · 기출찾기', f => f.startsWith('3_기출/')], ['그 밖', () => true]];
  function viewNotes() {
    main.innerHTML = `<h1>노트</h1><div class="bar"><input id="nq" type="search" placeholder="노트 제목·설명으로 찾기 (본문은 '찾기'에서)" autocomplete="off"></div><div id="nlist"></div>`;
    const render = () => {
      const q = $('#nq').value, gs = parseQuery(q), used = new Set();
      $('#nlist').innerHTML = NGROUPS.map(([name, test]) => {
        const rows = N.filter(n => !used.has(n) && test(n.f) && noteUrl(n.f)); rows.forEach(n => used.add(n));
        const got = rows.filter(n => match(n, gs));
        return got.length ? `<div class="grp"><h3>${name} <small class="sub">${got.length}</small></h3><div class="card">${got.map(n => noteRow(n, q)).join('')}</div></div>` : '';
      }).join('') || '<div class="empty card">없음</div>';
    };
    $('#nq').addEventListener('input', debounce(render, 120)); render();
  }

  // ---------- 등급별 보기
  function viewTop(arg) {
    const k = Math.max(0, GR.indexOf(arg ? decodeURIComponent(arg) : '최상'));
    const ts = U.filter(t => t.gk === k), gs = G.filter(x => x.gk === k && x.j === '정관');
    const must = k === 0 ? DOMS.map(d => [d, (S[d] && S[d].must) || []]).filter(x => x[1].length) : [];
    main.innerHTML = `<h1>등급별 보기</h1>
      <div class="chips">${GR.map((g, i) => `<a class="chip${i === k ? ' on' : ''}" href="#/top/${enc(g)}">${i === 0 ? '★ ' : ''}${g} <small>토픽 ${U.filter(t => t.gk === i).length} · 기출 ${G.filter(x => x.gk === i && x.j === '정관').length}</small></a>`).join('')}</div>
      <details class="card rule"><summary>등급은 이렇게 정했습니다 (누르면 펼침)</summary>
        <table class="t"><tbody>
        <tr><td class="k">대상</td><td>단권화 ${DK.length}토픽 + 단권화에 이어지지 않은 1순위 토픽 ${U.length - DK.length}개 = ${U.length}토픽. 1순위와 이어진 토픽은 둘 중 높은 점수</td></tr>
        <tr><td class="k">토픽 점수</td><td>중요도(ITPE 엑셀 상·출제예상 3 · 중 1 / 1순위는 서브노트 상 3 · 중 1) + 정관 기출 회차 수(4회↑ 3 · 2~3회 2 · 1회 1) + 최근 출제(135회↑ 2 · 130~134회 1) + 분야 흐름 "꼭 나올 것"(3)</td></tr>
        <tr><td class="k">토픽 등급</td><td>최상 9점↑ · 상 6~8 · 중 3~5 · 하 0~2 — 최상은 "꼭 나올 것"에 올라 있어야만 나옵니다</td></tr>
        <tr><td class="k">기출 점수</td><td>같은 토픽 반복(3회↑ 3 · 2회 2) + 최근(135회↑ 2 · 130~134회 1) + 걸린 토픽 등급(최상 3 · 상 2 · 중 1)</td></tr>
        <tr><td class="k">기출 등급</td><td>최상 6점↑ · 상 4~5 · 중 2~3 · 하 0~1</td></tr></tbody></table></details>
      <h2>${gb(k)} 토픽 <small>${ts.length}개 · 누르면 기출·답안 (1순위 지도 표시는 그림·관계까지)</small> <a href="#/map" style="font-size:13px">지도에서 보기 →</a></h2>
      ${DOMS.map(d => { const r = ts.filter(t => t.d === d).sort((a, b) => b.sc - a.sc); return r.length ? `<div class="grp"><h3 style="color:${domColor(d)}">${esc(d)} <small class="sub">${r.length}</small></h3><div class="card"><ul class="list">${r.map(t => `<li class="row" data-u="${t._i}">${gb(t.gk)}<span class="q"><b>${esc(t.n)}</b><br><span class="sub">${esc(t.why || '')}</span></span>${t.tid ? '<span class="tag ok">1순위 지도</span>' : ''}<span class="tag g">${t.sc}점</span></li>`).join('')}</ul></div></div>` : ''; }).join('') || '<div class="empty card">없음</div>'}
      ${must.length ? `<h2>꼭 나올 것 <small>분야 흐름 지도에서 · ${must.reduce((a, x) => a + x[1].length, 0)}개</small></h2>` + must.map(([d, ms]) => `<div class="grp"><h3 style="color:${domColor(d)}">${esc(d)} <small class="sub">${ms.length}</small> <a href="#/flow/${enc(d)}" style="font-size:12px;font-weight:400">흐름 보기 →</a></h3><div class="card"><table class="t"><tbody>${ms.map(m => `<tr><td class="k" style="white-space:normal;min-width:170px"><span data-q="${esc(m.t.replace(/\(.*?\)|vs\.?|↔|·/g, ' ').trim().split(/\s+/).slice(0, 2).join(' '))}" style="cursor:pointer">${esc(m.t)}</span></td><td>${esc(m.w)}</td></tr>`).join('')}</tbody></table></div></div>`).join('') : ''}
      <h2>${gb(k)} 기출 <small>정관 ${gs.length}문제</small></h2>
      <div class="card"><ul class="list">${gs.slice(0, 300).map(x => gRow(x, '')).join('')}</ul>${gs.length > 300 ? `<a class="more" href="#/gichul" style="display:block;text-align:center">기출 화면에서 등급으로 더 보기 →</a>` : ''}</div>`;
  }

  // ---------- 라우터
  const VIEWS = { home: viewHome, top: viewTop, gichul: viewGichul, map: viewMap, rel: viewRel, flow: viewFlow, words: viewWords, answers: viewAnswers, notes: viewNotes };
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const v = VIEWS[parts[0]] ? parts[0] : 'home';
    closeDrawer();
    const fresh = document.createElement('main'); fresh.id = 'main';
    main.replaceWith(fresh); main = fresh; // 매번 새로 만들어 이전 화면의 이벤트를 버린다
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v || (v === 'flow' && a.dataset.v === 'rel')));
    VIEWS[v](parts[1] !== undefined ? parts.slice(1, v === 'map' || v === 'words' ? 2 : undefined).join('/') : undefined, parts[2]);
    if (v !== 'map') window.scrollTo(0, 0);
  }
  const d = Math.ceil((EXAM - new Date()) / 864e5);
  $('#dday').textContent = d > 0 ? `141회 D-${d}` : d === 0 ? '141회 D-DAY' : '';
  window.addEventListener('hashchange', route);
  route();
})();
