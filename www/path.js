// ================= 코스 (듀오링고식 커리큘럼) =================
// 레벨 1~12 = 유닛 1~12. 유닛마다 단어 10개씩 레슨으로 나누고, 문법 20레슨을 앞에서부터 순서대로 섞어 넣음.
let PATH, PL = null, AC;
const UC = ['#10a58c', '#6c7bff', '#ff6a3d', '#2a9bbd', '#d9488f', '#e0a100'];
const getPath = () => PATH ||= (() => {
  const out = [];
  for (let u = 1; u <= MAXLV; u++) { const ws = BASE.filter(q => q.lv === u); for (let k = 0; k * 10 < ws.length; k++) out.push({ u, k, ws: ws.slice(k * 10, k * 10 + 10) }); }
  out.forEach((p, i) => p.g = Math.floor(i * GRAMMAR.length / out.length));
  return out;
})();

// 효과음 (파일 없이 소리 합성)
function sfx(type) {
  if (S.sfx === false) return;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    const t0 = AC.currentTime, N = { ok: [[660, 0], [990, .09]], bad: [[200, 0], [160, .13]], tap: [[520, 0]], done: [[523, 0], [659, .12], [784, .24], [1047, .38]] }[type];
    N.forEach(([f, d]) => {
      const o = AC.createOscillator(), g = AC.createGain(), v = type === 'bad' ? .05 : type === 'tap' ? .07 : .16;
      o.type = type === 'bad' ? 'square' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(v, t0 + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + (type === 'done' ? .45 : .22));
      o.connect(g).connect(AC.destination); o.start(t0 + d); o.stop(t0 + d + .5);
    });
  } catch (e) {}
}

// ---------- 코스 지도 ----------
// 진도는 '유닛-레슨'으로 저장 (순번으로 저장하면 단어가 늘 때 밀림)
const pk = p => p.u + '-' + p.k;
function pathMigrate() {
  if (S.pathV === 2) return;
  const P = getPath(), old = [], N = [100, 118, 120, 129, 128, 126, 125, 115, 109, 104, 98, 98];
  N.forEach((n, i) => { for (let k = 0; k * 10 < n; k++) old.push(i + 1 + '-' + k); });
  const d = {}; for (const i in S.pathDone || {}) if (old[i]) d[old[i]] = 1;
  S.pathDone = d;
  if (S.path != null) { const at = P.findIndex(p => pk(p) === old[Math.min(S.path, old.length - 1)]); S.path = pk(P[Math.max(0, at, P.findIndex(p => p.u === S.level))]); }
  S.pathV = 2; save();
}
const pathAt = () => Math.max(0, getPath().findIndex(p => pk(p) === S.path));
function pathInit() {  // 처음엔 내 레벨 유닛부터 열어 둠 (그 앞 레슨도 자유롭게 가능)
  const P = getPath(); pathMigrate(); S.pathDone ||= {};
  if (S.path == null) { S.path = pk(P[Math.max(0, P.findIndex(p => p.u === Math.max(1, S.level)))]); save(); }
  return P;
}
function pathPage() {
  const P = pathInit(), at = pathAt();
  const unitDesc = u => [...new Set(P.filter(p => p.u === u).map(p => GRAMMAR[p.g].title))].join(' · ');
  let h = `<div class="topbar"><b>코스</b><span class="xpb">⚡ ${S.xp || 0} XP</span></div>`;
  P.forEach((p, i) => {
    const c = UC[(p.u - 1) % UC.length];
    if (p.k === 0) {
      const n = P.filter(x => x.u === p.u).length, d = P.filter(x => x.u === p.u && S.pathDone[pk(x)]).length;
      h += `<div class="unit" style="--uc:${c}"><b>유닛 ${p.u}</b><span>단어 레벨 ${p.u} · ${esc(unitDesc(p.u))}</span><div class="ubar"><i style="width:${d / n * 100}%"></i></div></div>`;
    }
    const st = i === at && !S.pathDone[pk(p)] ? 'cur' : S.pathDone[pk(p)] ? 'done' : i < at ? 'open' : 'lock';
    h += `<div class="nw" style="transform:translateX(${Math.round(Math.sin(p.k * .85) * 72)}px)">${st === 'cur' ? '<div class="bubble">시작</div>' : ''}
      <button class="node ${st}" style="--uc:${c};animation-delay:${(p.k % 10) * .03}s" onclick="pathTap(${i})">${st === 'done' ? '✓' : st === 'lock' ? '🔒' : st === 'cur' ? '★' : p.k + 1}</button></div>`;
  });
  app.innerHTML = h + '<div style="height:40px"></div>';
  later(() => $('.node.cur')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80);
}
function pathTap(i) {
  const p = getPath()[i];
  if (i > pathAt()) { vib(30); return toast('앞 레슨을 먼저 끝내주세요'); }
  sfx('tap');
  const m = modal(`<h2>유닛 ${p.u} · 레슨 ${p.k + 1}</h2><p class="mu" style="line-height:1.7">새 단어 ${p.ws.length}개 + 문법 「${esc(GRAMMAR[p.g].title)}」<br>뜻 고르기, 듣기, 짝 맞추기, 빈칸, 문장 배열</p>
    <button class="btn" id="ps">${S.pathDone[pk(p)] ? '다시 하기' : '시작'} (+${10 + p.ws.length * 2} XP)</button><button class="btn sub" data-x>닫기</button>`);
  m.querySelector('#ps').onclick = () => { m.remove(); go('pl/' + i); };
}

// ---------- 레슨 ----------
function startPath(i) {
  const P = pathInit(), p = P[i]; if (!p || i > pathAt()) return go('path');
  const w = shuffle(p.ws), qs = [], g = shuffle(GRAMMAR[p.g].quiz).slice(0, 2);
  const T = ['mean', 'listen', 'fill', 'order', 'mean'], okOrder = q => { const n = fullEn(q).split(' ').length; return n >= 4 && n <= 12; };
  if (w.length >= 5) qs.push({ t: 'match', ws: w.slice(0, 5) });
  (w.length >= 5 ? w.slice(5) : w).forEach((q, j) => { const t = T[j % T.length]; qs.push({ t: t === 'order' && !okOrder(q) ? 'fill' : t, q }); });
  qs.splice(3, 0, { t: 'gram', x: g[0] }); if (g[1]) qs.splice(qs.length - 1, 0, { t: 'gram', x: g[1] });
  PL = { i, p, qs, k: 0, ok: 0, combo: 0, best: 0 }; mode = 'path'; total = qs.length; done = 0;
  plCard();
}
const senses = m => m.split(/[,/]/).map(x => x.replace(/\(.*?\)/g, '').trim()).filter(Boolean);
function distract(q, key, n = 3) {  // 정답·다른 보기와 뜻이 겹치는 단어는 뺌
  const used = new Set(senses(q.mean)), seen = new Set([q[key].toLowerCase()]), out = [];
  for (const x of shuffle(BASE.filter(x => x.lv === q.lv))) {
    const m = senses(x.mean); if (m.some(v => used.has(v)) || seen.has(x[key].toLowerCase())) continue;
    m.forEach(v => used.add(v)); seen.add(x[key].toLowerCase()); out.push(x[key]); if (out.length === n) break;
  }
  return out;
}
function plCard() {
  document.body.className = 'study'; cur = null;
  const x = PL.qs[PL.k], q = x.q;
  const top = `<div class="top"><button onclick="plQuit()">${IC.back}</button>${progressBar()}<span class="combo" id="cmb"></span></div>`;
  const tab = t => `<div class="tab">${t}</div>${x.again ? '<div class="new rv">다시</div>' : ''}`;
  const opts = (list, big) => `<div class="popts">${shuffle(list).map((o, k) => `<button class="opt popin ${big ? 'big' : ''}" style="animation-delay:${.1 + k * .05}s" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  let body = '', ans = '';
  if (x.t === 'mean') { ans = q.mean; body = `${tab('뜻 고르기')}<div class="qbox"><div class="en" style="text-align:center;font-size:34px;font-weight:800">${esc(q.word)} <button class="spk" onclick="speak(PL.qs[PL.k].q.word)">🔊</button></div><div class="src"><span>${esc(q.cat)}</span></div></div>${opts([ans, ...distract(q, 'mean')])}`; }
  if (x.t === 'listen') { ans = q.word; body = `${tab('듣고 고르기')}<div class="qbox"><div class="en" style="text-align:center"><button class="bigspk" onclick="speak(PL.qs[PL.k].q.word)">🔊</button><div class="mu">들리는 단어를 고르세요</div></div></div>${opts([ans, ...distract(q, 'word')], 1)}`; }
  if (x.t === 'fill') { ans = q.ans; body = `${tab('빈칸 채우기')}<div class="qbox"><div class="ko">${esc(q.ko).replace(/\[(.+?)\]/, '<em>$1</em>')}</div><div class="en">${esc(q.en).replace('___', '<span class="blank" id="bl">&nbsp;</span>')}</div></div>${opts([ans, ...distract(q, 'ans')], 1)}`; }
  if (x.t === 'gram') { ans = x.x.o[0]; body = `${tab('문법')}<div class="qbox"><div class="ko">${esc(x.x.ko)}</div><div class="en" style="font-size:22px">${esc(x.x.s).replace('___', '<span class="blank" id="bl">&nbsp;</span>')}</div></div>${opts(x.x.o, 1)}`; }
  if (x.t === 'order') { ans = fullEn(q); body = `${tab('문장 배열')}<div class="qbox"><div class="ko">${esc(koPlain(q))}</div><div class="order-ans" id="oa"></div><div class="order-pool" id="op">${shuffle(ans.split(' ')).map((w, k) => `<button class="chipw popin" style="animation-delay:${.1 + k * .035}s">${esc(w)}</button>`).join('')}</div></div><div style="margin-top:16px"><button class="btn" id="oc">확인</button></div>`; }
  if (x.t === 'match') body = `${tab('짝 맞추기')}<div class="match">${['word', 'mean'].map(k => `<div>${shuffle(x.ws).map((w, j) => `<button class="mt popin" style="animation-delay:${.1 + j * .05}s" data-id="${esc(w.id)}" data-side="${k}">${esc(w[k])}</button>`).join('')}</div>`).join('')}</div>`;
  app.innerHTML = `${top}<div class="stage" style="justify-content:flex-start;padding-top:22px"><div class="qc anim-in" id="qc">${body}</div></div>`;
  PL.lock = false;
  if (x.t === 'listen') later(() => speak(q.word), 350);
  app.querySelectorAll('.popts .opt').forEach(b => b.onclick = () => {
    if (PL.lock) return; const ok = b.dataset.o === ans;
    b.classList.add(ok ? 'ok' : 'bad');
    if (!ok) app.querySelectorAll('.popts .opt').forEach(o => o.dataset.o === ans && o.classList.add('ok'));
    const bl = $('#bl'); if (bl) { bl.textContent = ans; bl.classList.add(ok ? 'ok' : 'bad'); }
    if (x.t === 'mean' || x.t === 'listen') speak(q.word); else if (x.t === 'fill') speak(fullEn(q)); else if (x.t === 'gram') speak(x.x.s.replace('___', ans));
    plResult(ok, x.t === 'gram' ? `${ans} · ${x.x.why || ''}` : x.t === 'fill' ? `${q.ans} : ${q.mean}` : `${q.word} : ${q.mean}`);
  });
  if (x.t === 'order') bindOrder(ans);
  if (x.t === 'match') bindMatch(x);
}
function bindOrder(ans) {
  const sel = [], oa = $('#oa'), draw = () => {
    oa.innerHTML = sel.map((b, i) => `<button class="chipw" data-i="${i}">${esc(b.textContent)}</button>`).join('');
    oa.querySelectorAll('.chipw').forEach(c => c.onclick = () => { if (PL.lock) return; sfx('tap'); sel.splice(+c.dataset.i, 1)[0].classList.remove('used'); draw(); });
  };
  app.querySelectorAll('#op .chipw').forEach(b => b.onclick = () => { if (PL.lock || b.classList.contains('used')) return; sfx('tap'); vib(); b.classList.add('used'); sel.push(b); draw(); });
  $('#oc').onclick = () => {
    if (PL.lock || !sel.length) return; const ok = sel.map(b => b.textContent).join(' ') === ans;
    oa.classList.add(ok ? 'ok' : 'bad'); speak(ans); $('#oc').style.visibility = 'hidden';
    plResult(ok, ans);
  };
}
function bindMatch(x) {
  let pick = null, left = x.ws.length, miss = 0;
  app.querySelectorAll('.mt').forEach(b => b.onclick = () => {
    if (b.classList.contains('gone')) return;
    if (!pick || pick.dataset.side === b.dataset.side) { pick?.classList.remove('sel'); pick = b; b.classList.add('sel'); sfx('tap'); if (b.dataset.side === 'word') speak(b.textContent); return; }
    const a = pick; pick = null; a.classList.remove('sel');
    const W = byId((a.dataset.side === 'word' ? a : b).dataset.id), M = byId((a.dataset.side === 'word' ? b : a).dataset.id);
    if (W.mean === M.mean) {
      sfx('ok'); vib(15); [a, b].forEach(e => { e.classList.add('hit'); setTimeout(() => e.classList.add('gone'), 380); });
      learn(W, true); save();
      if (!--left) { PL.combo += miss ? 0 : 1; PL.ok += miss ? 0 : 1; done++; setProg(); comboPop(); later(plNext, 700); }
    } else { miss++; sfx('bad'); vib(40); PL.combo = 0; [a, b].forEach(e => { e.classList.remove('miss'); void e.offsetWidth; e.classList.add('miss'); }); learn(W, false); save(); }
  });
}
function learn(q, ok) {
  if (!q) return; const t = today(), r = dayRec(), w = S.w[q.id];
  if (!w) { S.w[q.id] = { b: 1, d: t + (ok ? 1 : 0), c: ok ? 1 : 0, x: ok ? 0 : 1, t }; r.n++; }
  else if (!ok) { w.x++; w.b = 1; w.d = t; }
}
function plResult(ok, info) {
  PL.lock = true; const x = PL.qs[PL.k], r = dayRec();
  if (!x.again) { r.t++; if (ok) r.c++; }
  if (x.q) learn(x.q, ok);
  if (ok) { sfx('ok'); vib(20); PL.combo++; if (!x.again) PL.ok++; done++; }
  else { sfx('bad'); vib(40); PL.combo = 0; if (!x.again) PL.qs.push({ ...x, again: 1 }); else done++; }
  PL.best = Math.max(PL.best, PL.combo); setProg(); comboPop(); save();
  const sh = document.createElement('div'); sh.className = 'sheet ' + (ok ? 'ok' : 'bad');
  sh.innerHTML = `<div class="sh-t">${ok ? ['정답!', '좋아요!', '완벽해요!'][Math.random() * 3 | 0] : '정답은'}</div><div class="sh-i">${esc(info)}</div><button class="btn ${ok ? '' : 'hot'}">계속</button>`;
  app.append(sh); sh.querySelector('button').onclick = () => { if (sh.classList.contains('out')) return; sh.classList.add('out'); later(plNext, 180); };
}
function comboPop() {
  const c = $('#cmb'); if (!c) return;
  c.textContent = PL.combo >= 2 ? `🔥${PL.combo}` : ''; c.classList.remove('bump'); void c.offsetWidth; if (PL.combo >= 2) c.classList.add('bump');
}
function plNext() { PL.k++; PL.k < PL.qs.length ? plCard() : plFinish(); }
function plQuit() {
  const m = modal(`<h2>레슨을 그만할까요?</h2><p class="mu">이 레슨 진행은 저장되지 않아요.</p><button class="btn" data-x>계속하기</button><button class="btn sub" id="qq">그만하기</button>`);
  m.querySelector('#qq').onclick = () => { m.remove(); go('path'); };
}
function plFinish() {
  const { i, p } = PL, P = getPath(), n = PL.qs.filter(x => !x.again).length, acc = Math.round(PL.ok / n * 100);
  const xp = 10 + PL.ok * 2 + (PL.best >= 5 ? 5 : 0), unitEnd = !P[i + 1] || P[i + 1].u !== p.u;
  S.pathDone ||= {}; const first = !S.pathDone[pk(p)]; S.pathDone[pk(p)] = 1; if (i >= pathAt() && P[i + 1]) S.path = pk(P[i + 1]);
  S.xp = (S.xp || 0) + xp; S.stars += PL.ok;
  if (unitEnd && first) S.level = Math.max(S.level, Math.min(MAXLV, p.u + 1));
  const st = streak(); if (st > S.best) S.best = st; save(); checkWeek(); cur = null;
  app.innerHTML = `<div class="card done"><h1>${unitEnd && first ? `🏆 유닛 ${p.u} 완료!` : '🎉 레슨 완료'}</h1>
    <div class="fin"><div><span>XP</span><b id="xc">0</b></div><div><span>정확도</span><b>${acc}%</b></div><div><span>최고 콤보</span><b>${PL.best}</b></div></div>
    ${P[i + 1] ? `<button class="btn" onclick="go('pl/${i + 1}')">다음 레슨</button>` : ''}<button class="btn sub" onclick="go('path')">코스로</button></div>`;
  sfx('done'); confetti();
  let v = 0; const xc = $('#xc'), tm = setInterval(() => { v = Math.min(xp, v + 1); if (xc) xc.textContent = '+' + v; if (v >= xp) clearInterval(tm); }, 40);
}
