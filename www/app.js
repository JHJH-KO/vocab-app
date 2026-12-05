// ===== 데이터 =====
const REPO = 'JHJH-KO/vocab-app';
const MAXLV = 12, IV = [0, 1, 3, 7, 14, 30, 60]; // 복습 간격(일)
const BASE = WORDS_RAW.trim().split('\n').map(l => {
  const [lv, word, ans, mean, ko, en] = l.split('|');
  return { id: word, lv: +lv, word, ans, mean, ko, en };
});
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const dkey = d => new Date(d * 864e5).toISOString().slice(0, 10);
let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem('vu1')); if (s) return s; } catch (e) {}
  return { level: 0, goal: 20, tts: true, w: {}, days: {}, recent: [], custom: [], reports: [] };
}
const save = () => localStorage.setItem('vu1', JSON.stringify(S));
const all = () => BASE.concat(S.custom);
const byId = id => all().find(x => x.id === id);
const dayRec = (d = today()) => (S.days[d] ||= { n: 0, r: 0, c: 0, t: 0 });
function toast(t) { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 1800); }

// ===== TTS =====
function speak(t) {
  const C = window.Capacitor, T = C && (C.Plugins?.TextToSpeech || C.registerPlugin?.('TextToSpeech'));
  if (T) return T.speak({ text: t, lang: 'en-US', rate: 0.9 }).catch(() => {});
  if (window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .9; speechSynthesis.speak(u); }
}
const fullEn = q => q.en.replace('___', q.ans);

// ===== 스트릭 =====
function streak() {
  let d = today(), n = 0;
  if (!S.days[d]?.t) d--;
  while (S.days[d]?.t) { n++; d--; }
  return n;
}

// ===== 라우팅 =====
const R = { home, stats, words, settings };
function route() {
  const h = location.hash.slice(1) || 'home';
  document.body.className = '';
  if (!S.level && h !== 'test') return location.hash = 'test';
  if (h === 'test') return startTest();
  if (h === 'study') return startStudy(false);
  if (h === 'more') return startStudy(true);
  (R[h] || home)();
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === h));
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

// ===== 홈 =====
function home() {
  const t = today(), r = dayRec(), st = streak();
  const due = all().filter(q => S.w[q.id]?.b > 0 && S.w[q.id].d <= t).length;
  const pct = Math.min(100, Math.round(r.n / S.goal * 100));
  const pool = all().filter(q => q.lv === S.level), got = pool.filter(q => S.w[q.id]?.b >= 2).length;
  let days = '';
  for (let i = 6; i >= 0; i--) {
    const d = t - i, w = '일월화수목금토'[new Date(d * 864e5).getUTCDay()];
    days += `<div class="day ${S.days[d]?.t ? 'on' : ''} ${i ? '' : 'today'}">${w}</div>`;
  }
  app.innerHTML = `
  <h1>보카업 <span class="chip">레벨 ${S.level}</span></h1>
  ${S.upd ? `<div class="banner" onclick="doUpdate()">새 버전 v${S.upd} 있어요 · 눌러서 업데이트</div>` : ''}
  <div class="card"><div class="row"><h2 style="margin:0">연속 학습 · <span style="color:var(--hi)">${st}일</span></h2></div><div class="days">${days}</div></div>
  <div class="card">
    <div class="row"><div><div class="mu">복습 대기 ${due}개</div><h2 style="margin:6px 0">오늘의 단어</h2>
    <div class="mu">하루 목표 <b style="font-size:20px;color:var(--tx)">${S.goal}</b>개 · 오늘 ${r.n}개</div></div>
    <div class="ring" style="--v:${pct}"><b>${pct}%</b></div></div>
    <div style="margin-top:18px">${pct < 100 || due
      ? `<button class="btn" onclick="location.hash='study'">학습 시작</button>`
      : `<button class="btn" onclick="location.hash='more'">★ 추가 학습</button>`}</div>
  </div>
  <div class="card"><div class="row"><h2 style="margin:0">레벨 ${S.level} <span class="mu">/ ${MAXLV}</span></h2><span class="mu">${got}/${pool.length}</span></div>
    <div class="bar"><i style="width:${pool.length ? got / pool.length * 100 : 0}%"></i></div>
    <div class="mu">이 레벨 단어를 익히면 다음 레벨로 올라가요</div></div>`;
}

// ===== 학습 세션 =====
let Q = [], qi = 0, total = 0, done = 0, mode = 'study', test = null;
function startStudy(extra) {
  const t = today(), r = dayRec();
  mode = 'study';
  const due = all().filter(q => S.w[q.id]?.b > 0 && S.w[q.id].d <= t).sort((a, b) => S.w[a.id].d - S.w[b.id].d).slice(0, 40);
  const need = extra ? 10 : Math.max(0, S.goal - r.n);
  let fresh = [];
  for (let lv = S.level; lv <= MAXLV && fresh.length < need; lv++)
    fresh = fresh.concat(shuffle(all().filter(q => q.lv === lv && !S.w[q.id])).slice(0, need - fresh.length));
  Q = shuffle(due.map(q => ({ q, rv: 1 }))).concat(fresh.map(q => ({ q, rv: 0 })));
  if (extra) Q = fresh.map(q => ({ q, rv: 0 }));
  if (!Q.length) { toast('지금 학습할 단어가 없어요'); return location.hash = 'home'; }
  total = Q.length; done = 0; qi = 0; card();
}
function startTest() {
  mode = 'test'; test = { lv: 3, n: 0, max: 24, hist: [], used: new Set() };
  Q = []; total = test.max; done = 0; qi = 0; nextTestQ(); card();
}
function nextTestQ() {
  const c = shuffle(BASE.filter(q => q.lv === test.lv && !test.used.has(q.id)))[0] || shuffle(BASE)[0];
  test.used.add(c.id); Q.push({ q: c, rv: 0 });
}
function shuffle(a) { a = a.slice(); for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; }

let hint = 0, answered = false;
function card() {
  document.body.className = 'study';
  const { q, rv } = Q[qi]; hint = 0; answered = false;
  const [pre, post] = q.en.split('___');
  const ko = esc(q.ko).replace(/\[(.+?)\]/, '<em>$1</em>');
  const rep = S.reports.includes(q.id);
  app.innerHTML = `
  <div class="top"><button class="x" onclick="quit()">‹</button>
    <div class="prog"><i style="width:${done / total * 100}%"></i></div><span class="cnt">${done}/${total}</span></div>
  ${mode === 'test' ? '<div class="mu" style="margin:-16px 4px 12px">레벨 테스트 · 모르면 "모르겠어요"를 눌러주세요</div>' : ''}
  <div class="qc"><span class="tag l">레벨 ${q.lv}</span>
    ${mode === 'study' ? `<span class="tag r ${rv ? 'rv' : ''}">${rv ? '복습' : 'New'}</span>` : ''}
    <div class="ko">${ko}</div>
    <div class="en">${esc(pre)}<input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(3, q.ans.length) * 0.62 + 1}em">${esc(post)}</div>
    <div class="foot"><button class="ic" onclick="speak(fullEn(Q[qi].q))">🔊 듣기</button>
      ${mode === 'study' ? `<button class="ic ${rep ? 'on' : ''}" onclick="report(this)">⚑ 문장 신고</button>` : ''}</div>
  </div>
  <div class="res" id="res"></div>
  <div class="acts" id="acts">${mode === 'study' ? '<button onclick="giveHint()">💡 힌트</button>' : ''}<button onclick="submit(true)">모르겠어요</button></div>
  <button class="btn" id="go" onclick="submit()">확인</button>`;
  const inp = $('#in'); inp.focus();
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); answered ? next() : submit(); } };
}
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
function giveHint() {
  const a = Q[qi].q.ans; hint = Math.min(hint + 1, Math.max(1, a.length - 1));
  const n = hint === 1 ? 1 : Math.ceil(a.length / 2);
  $('#in').value = a.slice(0, n); $('#in').focus();
}
function report(b) {
  const id = Q[qi].q.id, i = S.reports.indexOf(id);
  i < 0 ? S.reports.push(id) : S.reports.splice(i, 1);
  b.classList.toggle('on'); save(); toast(i < 0 ? '신고했어요. 설정에서 볼 수 있어요' : '신고 취소');
}
function submit(giveUp) {
  if (answered) return next();
  const it = Q[qi], q = it.q, inp = $('#in');
  if (!giveUp && !inp.value.trim()) return inp.focus();
  const ok = !giveUp && norm(inp.value) === norm(q.ans);
  answered = true; inp.readOnly = true;
  inp.classList.add(ok ? 'ok' : 'bad');
  if (!ok) inp.value = q.ans;
  $('#res').innerHTML = (ok ? '<b style="color:var(--ok)">정답!</b>' : `<b style="color:var(--bad)">정답: ${esc(q.ans)}</b>`) +
    `<br><b style="font-size:16px">${esc(q.word)}</b> <span class="mu">${esc(q.mean)}</span>`;
  $('#acts').style.visibility = 'hidden'; $('#go').textContent = '다음';
  if (S.tts) speak(fullEn(q));
  mode === 'test' ? gradeTest(ok) : grade(it, ok);
  $('#go').focus();
}
function grade(it, ok) {
  const q = it.q, t = today(), r = dayRec(), w = S.w[q.id] ||= { b: 0, d: t, c: 0, x: 0 };
  const first = !it.tried; it.tried = 1;
  if (first) {
    r.t++; ok && r.c++;
    if (!it.rv) { r.n++; S.recent.push(ok && !hint ? 1 : 0); S.recent = S.recent.slice(-30); } else r.r++;
    if (ok && !hint) { w.b = Math.min(IV.length - 1, w.b + 1); w.c++; }
    else { w.b = 1; w.x++; }
    w.d = t + IV[w.b];
  }
  if (!ok || hint) Q.push({ ...it }); // 틀리면 세션 끝에 다시
  else done++;
  save();
}
function gradeTest(ok) {
  test.hist.push({ lv: test.lv, ok }); test.n++; done++;
  test.lv = Math.max(1, Math.min(MAXLV, test.lv + (ok ? 1 : -1)));
  if (test.n < test.max) nextTestQ();
}
function next() {
  qi++;
  if (qi < Q.length) return card();
  mode === 'test' ? finishTest() : finishStudy();
}
function finishTest() {
  const h = test.hist.slice(-12), lv = Math.max(1, Math.round(h.reduce((s, x) => s + x.lv, 0) / h.length) - 1);
  S.level = lv; S.recent = []; save();
  document.body.className = 'study';
  app.innerHTML = `<div class="card" style="margin-top:40px;text-align:center"><div class="mu">레벨 테스트 결과</div>
    <h1 style="justify-content:center;font-size:44px;color:var(--pd)">레벨 ${lv}</h1>
    <p class="mu">정답 ${test.hist.filter(x => x.ok).length}/${test.max} · 이 레벨부터 시작해요.<br>학습하면서 실력에 맞게 자동으로 조정돼요.</p>
    <button class="btn" onclick="location.hash='home'">시작하기</button></div>`;
}
function finishStudy() {
  let msg = '';
  const lvLeft = all().filter(q => q.lv === S.level && !S.w[q.id]).length;
  if (S.recent.length >= 30) {
    const acc = S.recent.reduce((a, b) => a + b, 0) / S.recent.length;
    if (acc >= .85 && S.level < MAXLV) { S.level++; S.recent = []; msg = `정답률이 높아서 레벨 ${S.level}로 올렸어요!`; }
    else if (acc < .55 && S.level > 1) { S.level--; S.recent = []; msg = `조금 어려워 보여서 레벨 ${S.level}로 조정했어요.`; }
  }
  if (!msg && !lvLeft && S.level < MAXLV) { S.level++; msg = `레벨 ${S.level - 1} 단어를 다 봤어요. 레벨 ${S.level}로!`; }
  save();
  const r = dayRec();
  app.innerHTML = `<div class="card" style="margin-top:40px;text-align:center"><h1 style="justify-content:center">🎉 학습 완료</h1>
    <p>오늘 ${r.t}문제 · 정답률 ${r.t ? Math.round(r.c / r.t * 100) : 0}%</p>${msg ? `<p style="color:var(--hi);font-weight:700">${msg}</p>` : ''}
    <button class="btn" onclick="location.hash='home'">홈으로</button>
    <button class="btn sub" onclick="location.hash='more';route()">추가 학습 10개</button></div>`;
}
function quit() { if (mode === 'test' && !S.level) return toast('레벨 테스트를 먼저 끝내주세요'); location.hash = 'home'; route(); }

// ===== 기록 =====
function stats() {
  const ws = Object.values(S.w), seen = ws.length, mast = ws.filter(w => w.b >= 4).length;
  const c = ws.reduce((a, w) => a + w.c, 0), x = ws.reduce((a, w) => a + w.x, 0);
  const t = today(); let bars = '', mx = 1;
  for (let i = 13; i >= 0; i--) mx = Math.max(mx, S.days[t - i]?.t || 0);
  for (let i = 13; i >= 0; i--) bars += `<div title="${dkey(t - i)}" style="height:${(S.days[t - i]?.t || 0) / mx * 100}%"></div>`;
  app.innerHTML = `<h1>학습 기록</h1>
  <div class="stat"><div><span class="mu">본 단어</span><b>${seen}</b></div><div><span class="mu">외운 단어</span><b>${mast}</b></div>
  <div><span class="mu">연속 학습</span><b>${streak()}일</b></div><div><span class="mu">전체 정답률</span><b>${c + x ? Math.round(c / (c + x) * 100) : 0}%</b></div></div>
  <div class="card" style="margin-top:14px"><h2>최근 14일</h2><div class="chart">${bars}</div>
  <div class="row mu" style="font-size:12px;margin-top:6px"><span>${dkey(t - 13).slice(5)}</span><span>오늘</span></div></div>`;
}

// ===== 단어장 =====
let wf = 'all', wq = '';
function words() {
  let list = all().filter(q => S.w[q.id] || S.custom.includes(q));
  if (wf === 'bad') list = list.filter(q => S.w[q.id]?.x >= 2).sort((a, b) => S.w[b.id].x - S.w[a.id].x);
  if (wf === 'rep') list = all().filter(q => S.reports.includes(q.id));
  if (wf === 'my') list = S.custom;
  if (wq) list = list.filter(q => (q.word + q.mean).toLowerCase().includes(wq.toLowerCase()));
  const dots = b => [1, 2, 3, 4, 5, 6].map(i => `<i class="${b >= i ? 'f' : ''}"></i>`).join('');
  app.innerHTML = `<h1>단어장 <span class="chip">${list.length}</span></h1>
  <input class="f" placeholder="검색" value="${esc(wq)}" oninput="wq=this.value;words();this.focus&&setTimeout(()=>{const e=document.querySelector('input.f');e.focus();e.setSelectionRange(99,99)})">
  <div class="seg">${[['all', '전체'], ['bad', '자주 틀림'], ['my', '내 단어'], ['rep', '신고']].map(([k, n]) => `<button class="${wf === k ? 'on' : ''}" onclick="wf='${k}';words()">${n}</button>`).join('')}</div>
  ${wf === 'my' ? `<div class="card"><h2>단어 추가</h2>
    <input class="f" id="aw" placeholder="영어 단어 (예: commute)">
    <input class="f" id="am" placeholder="뜻 (예: 통근하다)">
    <input class="f" id="ae" placeholder="영어 예문 (단어 포함)">
    <input class="f" id="ak" placeholder="한국어 예문 (뜻을 [대괄호]로)">
    <button class="btn" onclick="addWord()">추가</button></div>` : ''}
  <div class="card"><ul class="wl">${list.map(q => `<li onclick="speak('${esc(q.word).replace(/'/g, "\\'")}')"><div><b>${esc(q.word)}</b><br><span class="mu">${esc(q.mean)}</span></div><span class="dots">${dots(S.w[q.id]?.b || 0)}</span></li>`).join('') || '<li class="mu">아직 없어요</li>'}</ul></div>`;
}
function addWord() {
  const w = $('#aw').value.trim(), m = $('#am').value.trim(), e = $('#ae').value.trim(), k = $('#ak').value.trim();
  if (!w || !m || !e) return toast('단어, 뜻, 영어 예문은 필수예요');
  const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), mt = e.match(re);
  if (!mt) return toast('영어 예문에 그 단어가 그대로 들어가야 해요');
  if (all().some(q => q.id === 'my:' + w)) return toast('이미 있는 단어예요');
  S.custom.push({ id: 'my:' + w, lv: S.level, word: w, ans: mt[0], mean: m, ko: k.includes('[') ? k : (k || `[${m}]`), en: e.replace(re, '___') });
  save(); toast('추가했어요'); words();
}

// ===== 설정 / 업데이트 =====
function settings() {
  const reps = S.reports.map(id => byId(id)).filter(Boolean);
  app.innerHTML = `<h1>설정</h1><div class="card"><ul style="margin:0;padding:0" class="set">
  <li><span>하루 목표</span><select class="f" style="width:auto;margin:0" onchange="S.goal=+this.value;save()">${[10, 15, 20, 30, 40, 50].map(n => `<option ${n === S.goal ? 'selected' : ''}>${n}</option>`).join('')}</select></li>
  <li><span>정답 후 자동 발음</span><input type="checkbox" ${S.tts ? 'checked' : ''} onchange="S.tts=this.checked;save()"></li>
  <li><span>레벨 (${S.level})</span><button class="chip" onclick="if(confirm('레벨 테스트를 다시 볼까요?')){S.level=0;save();location.hash='test'}">레벨 테스트 다시</button></li>
  <li><span>앱 버전 v${window.APP_VERSION}</span><button class="chip" onclick="checkUpdate(true)">업데이트 확인</button></li>
  </ul></div>
  <div class="card"><div class="row"><h2 style="margin:0">신고한 문장 ${reps.length}</h2>${reps.length ? '<button class="chip" onclick="copyReports()">복사</button>' : ''}</div>
  <ul class="wl">${reps.map(q => `<li><div><b>${esc(q.word)}</b><br><span class="mu">${esc(fullEn(q))}</span></div></li>`).join('')}</ul></div>
  <div class="card"><button class="btn sub" style="margin:0;color:var(--bad)" onclick="if(confirm('모든 학습 기록을 지울까요? 되돌릴 수 없어요.')){localStorage.removeItem('vu1');S=load();location.hash='test'}">학습 기록 초기화</button></div>`;
}
function copyReports() {
  const t = S.reports.map(id => byId(id)).filter(Boolean).map(q => `${q.word} | ${fullEn(q)} | ${q.ko}`).join('\n');
  navigator.clipboard?.writeText(t).then(() => toast('복사했어요. 채팅에 붙여넣어 주세요'), () => prompt('복사하세요', t));
}
async function checkUpdate(manual) {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { cache: 'no-store' });
    const v = +(await r.json()).tag_name.slice(1);
    S.upd = v > window.APP_VERSION ? v : 0; save();
    if (manual) S.upd ? doUpdate() : toast('최신 버전이에요');
    else if ((location.hash || '#home') === '#home') home();
  } catch (e) { if (manual) toast('확인 실패 (인터넷 연결 확인)'); }
}
function doUpdate() {
  if (confirm(`v${S.upd}을 내려받아 설치할까요?\n다운로드 후 파일을 열어 설치하면 돼요. 학습 기록은 유지돼요.`))
    location.href = `https://github.com/${REPO}/releases/latest/download/vocab.apk`;
}

route();
if (window.APP_VERSION) checkUpdate(false);
