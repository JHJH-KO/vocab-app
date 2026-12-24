// ================= 기본 =================
const REPO = 'JHJH-KO/vocab-app', MAXLV = 12, IV = [0, 1, 3, 7, 14, 30, 60];
const BASE = WORDS_RAW.trim().split('\n').map(l => {
  const [lv, word, ans, mean, ko, en, cat, ctx] = l.split('|');
  return { id: word, lv: +lv, word, ans, mean, ko, en, cat: cat || '일상 회화', ctx: ctx || '' };
});
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const dkey = d => new Date(d * 864e5).toISOString().slice(0, 10);
const WD = '일월화수목금토', wday = d => WD[new Date(d * 864e5).getUTCDay()];
const shuffle = a => { a = a.slice(); for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
let S = load();
function load() {
  let s; try { s = JSON.parse(localStorage.getItem('vu1')); } catch (e) {}
  return Object.assign({ level: 0, goal: 20, tts: true, auto: true, autoOk: true, vib: true, w: {}, days: {}, recent: [], custom: [], reports: [], gram: {}, stars: 0, gifts: {}, start: today(), best: 0 }, s || {});
}
if (!S.ui2) { S.ui2 = 1; S.auto = false; }
const save = () => { try { localStorage.setItem('vu1', JSON.stringify(S)); } catch (e) {} };
const all = () => BASE.concat(S.custom);
const byId = id => all().find(x => x.id === id);
const dayRec = (d = today()) => (S.days[d] ||= { n: 0, r: 0, c: 0, t: 0 });
const plug = n => { const C = window.Capacitor; return C && C.isNativePlatform?.() && (C.Plugins?.[n] || C.registerPlugin?.(n)); };
// 닫힐 때도 애니메이션: remove()를 바로 지우지 않고 .out 후 제거
function softRemove(el, ms = 190) { const r = Element.prototype.remove.bind(el); el.remove = () => { if (el._c) return; el._c = 1; el.classList.add('out'); setTimeout(r, ms); }; return el; }
function toast(t) { document.querySelectorAll('.toast').forEach(e => e.remove()); const e = softRemove(document.createElement('div'), 210); e.className = 'toast'; e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 2000); }
function vib(ms = 8) { if (!S.vib) return; const H = plug('Haptics'); H ? H.impact({ style: 'LIGHT' }).catch(() => {}) : navigator.vibrate?.(ms); }
function modal(html) { const m = softRemove(document.createElement('div')); m.className = 'modal'; m.innerHTML = `<div>${html}</div>`; m.onclick = e => { if (e.target === m || e.target.closest('[data-x]')) m.remove(); }; document.body.append(m); return m; }
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const col = ['#10a58c', '#ff6a3d', '#ffc21a', '#6c7bff', '#ff8fb1'];
  for (let i = 0; i < 60; i++) c.innerHTML += `<i style="left:${Math.random() * 100}%;background:${col[i % 5]};animation-delay:${Math.random() * .6}s;animation-duration:${1.4 + Math.random()}s"></i>`;
  document.body.append(c); setTimeout(() => c.remove(), 3200);
}
function speak(t, rate = 0.9) {
  const T = plug('TextToSpeech');
  if (T) return T.speak({ text: t, lang: 'en-US', rate }).catch(() => {});
  if (window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate; speechSynthesis.speak(u); }
}
const fullEn = q => q.en.replace('___', q.ans);
const koPlain = q => q.ko.replace(/[\[\]]/g, '');
const setProg = () => { const f = $('.fill'), p = total ? done / total * 100 : 0; if (!f) return; f.style.transform = `translateX(${p - 100}%)`; $('.starw').style.transform = `translateX(${Math.max(10, p)}%)`; $('.pg .n').textContent = `${done}/${total}`; };

// ================= 아이콘 =================
const IC = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.6 5.1v-3.2l-2.3-.5a7 7 0 0 0-.7-1.7l1.3-2-2.3-2.3-2 1.3a7 7 0 0 0-1.7-.7l-.5-2.3h-3.2l-.5 2.3a7 7 0 0 0-1.7.7l-2-1.3L2.8 6.2l1.3 2a7 7 0 0 0-.7 1.7l-2.3.5v3.2l2.3.5c.2.6.4 1.2.7 1.7l-1.3 2 2.3 2.3 2-1.3c.5.3 1.1.5 1.7.7l.5 2.3h3.2l.5-2.3c.6-.2 1.2-.4 1.7-.7l2 1.3 2.3-2.3-1.3-2c.3-.5.5-1.1.7-1.7z"/></svg>',
  flameChk: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2c1 3.5 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1-4 2.4-5.2.2 1.6.9 2.6 1.9 3.1C10.5 8 11 5 12 2z"/><path fill="none" stroke="#10a58c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M9.6 14.3l1.8 1.8 3.2-3.6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path fill="#7fe3ff" stroke="#fff" stroke-width="2" stroke-linejoin="round" d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"/></svg>',
  q: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#9aa3b5"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M9.3 9.3a2.8 2.8 0 1 1 3.6 2.7c-.6.2-.9.7-.9 1.3v.7"/><circle cx="12" cy="17.3" r="1.4" fill="#fff"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="#9aa3b5"><rect x="8.5" y="2" width="7" height="13" rx="3.5"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="#9aa3b5" stroke-width="2" stroke-linecap="round"/><path d="M12 18v4" stroke="#9aa3b5" stroke-width="2.2" stroke-linecap="round"/></svg>',
  del: '<svg viewBox="0 0 28 24" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"><path d="M9 4h15a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-7-8z"/><path d="M13 9l6 6M19 9l-6 6" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="#ffc21a" d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v4.2L3.6 16.6c-.4.7.1 1.4.8 1.4h15.2c.8 0 1.2-.7.8-1.4l-1.9-3.4V9A6.5 6.5 0 0 0 12 2.5z"/><path fill="#ffc21a" d="M9.2 19.5a2.8 2.8 0 0 0 5.6 0z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 3h10v2h3v2.5a4.5 4.5 0 0 1-4.2 4.5A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.2 12 4.5 4.5 0 0 1 4 7.5V5h3zm0 4H6v.5c0 1 .5 1.9 1.3 2.3A5 5 0 0 1 7 8zm10 0v1a5 5 0 0 1-.3 1.8c.8-.4 1.3-1.3 1.3-2.3V7z"/></svg>',
  person: '<svg viewBox="0 0 32 32"><circle cx="16" cy="8" r="4.5" fill="#6c7bff"/><path fill="#6c7bff" d="M4 25c0-5.5 4.5-10 10-10h2.5c-1 1.4-1.5 3-1.5 4.8 0 2.4 1 4.5 2.6 6H5a1 1 0 0 1-1-.8z"/><circle cx="23.5" cy="21" r="6" fill="#6c7bff" stroke="#fff" stroke-width="2"/><path d="M20.8 21.2l1.9 1.9 3.4-3.7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gram: '<svg viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="21" rx="4" fill="#45c6e6"/><rect x="5" y="25" width="22" height="3" rx="1.5" fill="#45c6e6"/><path d="M20.5 12.5a5 5 0 1 0 .3 3H16" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  plus: '<svg viewBox="0 0 32 32"><path d="M16 6v20M6 16h20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  starW: '<svg viewBox="0 0 24 24" width="26" height="26"><path fill="#fff" d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#6c7bff" d="M12 2l2.4 1.6 2.9-.2 1 2.7 2.5 1.5-.6 2.8 1.2 2.6-2.1 2-.2 2.9-2.8.6-1.7 2.3-2.6-1.2-2.6 1.2-1.7-2.3-2.8-.6-.2-2.9-2.1-2 1.2-2.6-.6-2.8L5.7 5.6l1-2.7 2.9.2z"/><path d="M8.5 12.2l2.3 2.3 4.5-4.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pencil: '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="#c9d0ce" d="M15.5 4.5l4 4L9 19H5v-4z"/><path d="M4 21.5h16" stroke="#c9d0ce" stroke-width="2"/></svg>',
};
const flameSvg = (on, td) => `<svg viewBox="0 0 42 48"><path fill="${on ? (td ? '#ff6a3d' : '#ff9a6b') : '#e6eae9'}" d="M21 2c2.6 7.6 16 12.2 16 26.3A16 16 0 0 1 5 28.3c0-6.2 2.7-10.5 6.4-13.5.6 4.1 2.4 6.7 5 8C15.6 15.2 17.8 8.6 21 2z"/></svg>`;
function giftSvg(open) {
  return `<svg viewBox="0 0 160 160"><defs><radialGradient id="gg"><stop offset="0" stop-color="#ffd9c9" stop-opacity=".9"/><stop offset="1" stop-color="#ffd9c9" stop-opacity="0"/></radialGradient></defs>
  <circle cx="80" cy="85" r="78" fill="url(#gg)"/><ellipse cx="80" cy="140" rx="52" ry="7" fill="#0000000f"/>
  <rect x="34" y="70" width="92" height="68" rx="6" fill="#ffb59b"/><rect x="34" y="70" width="92" height="12" fill="#ff9d7c" opacity=".6"/><rect x="72" y="70" width="16" height="68" fill="#ff6a3d"/>
  <g style="transform-origin:80px 62px;transition:transform .5s;${open ? 'transform:translateY(-34px) rotate(-14deg)' : ''}">
  <rect x="28" y="52" width="104" height="22" rx="6" fill="#ffc6b2"/><rect x="72" y="52" width="16" height="22" fill="#ff6a3d"/>
  <path fill="#ff6a3d" d="M80 52c-12-22-36-24-36-10 0 8 14 10 36 10zm0 0c12-22 36-24 36-10 0 8-14 10-36 10z"/></g></svg>`;
}
const badgeSvg = c => `<svg viewBox="0 0 100 104" class="badge"><path fill="#e9e6ff" d="M50 2l45 32-17 54H22L5 34z"/><path fill="#1f2a44" d="M50 12l36 26-14 44H28L14 38z"/>
  <circle cx="50" cy="50" r="20" fill="#2fbf9f"/><path d="M50 72V48m0 8l-8-7m8 1l8-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path fill="#fff" d="M26 36l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5zM74 60l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z"/>
  <text x="50" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#6c7bff">${c}</text></svg>`;

// ================= 통계 =================
const isBad = q => { const w = S.w[q.id]; return !!w && w.x >= 1 && w.b < 4; };  // 틀린 뒤 아직 못 외운 단어
function streak() { let d = today(), n = 0; if (!S.days[d]?.t) d--; while (S.days[d]?.t) { n++; d--; } return n; }
const VOC = [0, 300, 600, 1000, 1500, 2000, 2700, 3500, 4300, 5200, 6500, 8000, 10000];
function vocabEst() {
  const L = Math.max(1, S.level), pool = all().filter(q => q.lv === L);
  const got = pool.filter(q => S.w[q.id]?.b >= 2).length / (pool.length || 1);
  const lower = all().filter(q => q.lv < L && S.w[q.id]?.b >= 2).length;
  return Math.round(VOC[L - 1] + (VOC[L] - VOC[L - 1]) * got + lower * 3);
}
const CEFR = [['A1', 0], ['A2', 600], ['B1', 1500], ['B2', 3000], ['C1', 5500], ['C2', 9000], ['', 14000]];
function cefr(v = vocabEst()) {
  let i = 0; while (i < 5 && v >= CEFR[i + 1][1]) i++;
  const [n, a] = CEFR[i], b = CEFR[i + 1][1], p = (v - a) / (b - a);
  return { name: n + (p >= .5 && i < 5 ? '+' : ''), next: i < 5 ? CEFR[i + 1][0] : '원어민 수준', pct: Math.min(99, Math.round(p * 100)) };
}
function reviewAcc() {
  let c = 0, t = 0; for (let i = 0; i < 7; i++) { const r = S.days[today() - i]; if (r) { c += r.rc || 0; t += r.r || 0; } }
  return t ? Math.round(c / t * 100) + '%' : '-%';
}

// ================= 라우팅 =================
const R = { path: pathPage, home, record, vocab, all: allPage, settings, me, add: addPage, grammar: grammarList, wordlist };
let nav = 0;  // 화면이 바뀔 때마다 증가 → 이전 화면에서 건 타이머는 무시
const later = (fn, ms) => { const n = nav; setTimeout(() => { if (n === nav) fn(); }, ms); };
function hush() { const T = plug('TextToSpeech'); T ? T.stop().catch(() => {}) : window.speechSynthesis?.cancel(); }
let barSt; const bars = st => { if (barSt !== st) { barSt = st; plug('SystemBars')?.setStyle({ style: st })?.catch?.(() => {}); } };  // 상태 바 글자색 (DARK = 어두운 배경용 흰 글자)
function route() {
  nav++; hush(); bars('LIGHT');
  const [h, arg] = (location.hash.slice(1) || 'home').split('/');
  document.body.className = ''; cur = null; document.querySelectorAll('.modal,.listen').forEach(e => e.remove());
  if (!S.level && h !== 'test') return location.hash = 'test';
  if (h === 'test') return startTest();
  if (h === 'study') return startStudy(arg);
  if (h === 'order') return startOrder();
  if (h === 'g') return lesson(+arg);
  if (h === 'pl') return startPath(+arg);
  (R[h] || home)(arg);
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === h));
  app.classList.remove('pgin'); if (!document.body.classList.contains('study')) { void app.offsetWidth; app.classList.add('pgin'); }
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

// ================= 홈 =================
function home() {
  const t = today(), r = dayRec(), st = streak(), did = !!S.days[t]?.t;
  const due = all().filter(q => S.w[q.id]?.b > 0 && S.w[q.id].d <= t).length;
  const pct = Math.min(100, Math.round(r.n / S.goal * 100)), goalDone = pct >= 100;
  const first = did ? t - ((st - 1) % 7) : t - (st % 7);
  let days = '';
  for (let i = 0; i < 6; i++) {
    const d = first + i, on = !!S.days[d]?.t && d <= t;
    days += `<div class="flame ${on ? 'on' : ''} ${d === t ? 'today' : ''}" style="animation-delay:${i * .06}s">${flameSvg(on, d === t)}<span>${on && d === t ? '✓' : wday(d)}</span></div>`;
  }
  const v = vocabEst(), c = cefr(v), arc = 2 * Math.PI * 52 * 0.75;
  app.innerHTML = `
  <div class="topbar"><b>보카업</b><button class="bell" onclick="${S.upd ? 'doUpdate()' : 'checkUpdate(true)'}">${IC.bell}${S.upd ? '<i></i>' : ''}</button></div>
  ${S.upd ? `<div class="banner" onclick="doUpdate()">새 버전 v${S.upd} 있어요 · 눌러서 업데이트</div>` : ''}
  <div class="card" onclick="go('record')"><div class="row"><h2 style="margin:0">연속 학습 · <span style="color:var(--hi)">${st}</span>일</h2><span class="mu" style="font-size:22px">›</span></div>
    <div class="days">${days}<div class="flame" onclick="event.stopPropagation();weekGift()"><svg viewBox="0 0 42 48" style="${st && st % 7 === 6 ? 'animation:wiggle 1.4s infinite' : ''}"><rect x="6" y="20" width="30" height="24" rx="4" fill="#ffad5e"/><rect x="3" y="13" width="36" height="9" rx="3" fill="#ff8a3d"/><rect x="18" y="13" width="6" height="31" fill="#ffd38a"/><path fill="#ff8a3d" d="M21 13c-4-8-12-8-12-3 0 3 5 3 12 3zm0 0c4-8 12-8 12-3 0 3-5 3-12 3z"/></svg></div></div></div>
  <div class="card main" style="background:none;box-shadow:none">
    <div class="body">
      <div class="ribbon" onclick="modal('<h2>⭐ 모은 별 ${S.stars}개</h2><p class=mu>정답을 맞히면 별이 쌓여요. 오늘 목표를 채우면 선물 상자에서 보너스 별을 받아요.</p><button class=btn data-x>확인</button>')">${IC.trophy}</div>
      <div class="gift ${goalDone && !S.gifts[t] ? 'ready' : ''}" onclick="openGift(this)">${giftSvg(S.gifts[t])}</div>
      <div class="acc" onclick="go('record')">${IC.shield} 복습 정답률 ${reviewAcc()} ›</div>
      <div class="row" style="align-items:flex-end;margin-top:6px">
        <div><h1 style="margin:4px 0 2px;font-size:28px;white-space:nowrap">어휘 학습</h1>
          <div class="goal">하루 목표 <b>${S.goal}</b> 개 <span onclick="editGoal()" style="cursor:pointer">${IC.pencil}</span></div>
          <div class="mu" style="margin-top:4px">복습 대기 ${due}개</div></div>
        <div class="gauge"><svg viewBox="0 0 130 110"><circle cx="65" cy="62" r="52" fill="none" stroke="#e8eceb" stroke-width="9" stroke-linecap="round" stroke-dasharray="${arc} 999" transform="rotate(135 65 62)"/>
          <circle id="gv" cx="65" cy="62" r="52" fill="none" stroke="var(--p)" stroke-width="9" stroke-linecap="round" stroke-dasharray="0 999" transform="rotate(135 65 62)" style="transition:stroke-dasharray 1s"/></svg><b>${pct}<small>%</small></b></div>
      </div>
      <div style="margin-top:18px">${!goalDone || due
      ? `<button class="btn" onclick="go('study')">${IC.starW} 학습 시작</button>`
      : `<button class="btn" style="background:var(--vio);box-shadow:0 5px 0 #4b57d6" onclick="go('study/more')">${IC.starW} 추가 어휘</button>`}</div>
    </div>
    <div class="side">
      <button onclick="go('me')">${IC.person}</button>
      <button class="g" onclick="go('grammar')">${IC.gram}</button>
      <button onclick="go('add')">${IC.plus}</button>
      <button onclick="go('settings')"><div style="width:30px;height:30px">${IC.gear}</div></button>
    </div>
  </div>
  <div class="card" onclick="go('vocab')"><div class="row" style="gap:16px">${badgeSvg(c.name)}
    <div class="vk"><div class="row"><span class="mu" style="font-size:15px">아는 단어</span><span>약 <b>${v.toLocaleString()}</b> 개</span></div>
    <div class="row"><span class="mu" style="font-size:15px">CEFR 기준</span><b>${c.name}</b></div></div></div>
    <div class="bar"><i id="cb" style="width:0"></i></div><div style="text-align:right" class="mu">${c.next}까지 <b style="color:var(--tx)">${c.pct}%</b> 달성</div></div>`;
  requestAnimationFrame(() => setTimeout(() => { $('#gv')?.setAttribute('stroke-dasharray', `${arc * pct / 100} 999`); const cb = $('#cb'); if (cb) cb.style.width = c.pct + '%'; }, 60));
}
function editGoal() {
  const m = modal(`<h2>하루 목표</h2><div class="seg">${[10, 15, 20, 30, 40, 50].map(n => `<button class="${n === S.goal ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}</div><button class="btn" data-x>확인</button>`);
  m.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { S.goal = +b.dataset.n; save(); m.remove(); route(); });
}
function openGift(el) {
  const t = today();
  if (S.gifts[t]) return toast('오늘 선물은 이미 받았어요');
  if (dayRec().n < S.goal) return toast(`오늘 목표 ${S.goal}개를 채우면 열 수 있어요`);
  S.gifts[t] = 1; S.stars += 30; save(); vib(30);
  el.innerHTML = giftSvg(true); el.classList.remove('ready'); confetti();
  const pick = shuffle(all().filter(q => S.w[q.id]))[0];
  setTimeout(() => modal(`<div style="text-align:center"><div class="big">+30 ⭐</div><p>오늘 목표 달성!</p>${pick ? `<div class="ex" style="text-align:left"><b>오늘의 복습 문장</b><br>${esc(fullEn(pick))}<br><span class="mu">${esc(koPlain(pick))}</span></div>` : ''}<button class="btn" data-x>좋아요</button></div>`), 600);
}
function weekGift() { const st = streak(); modal(`<h2>🎁 7일 연속 학습 선물</h2><p class="mu">7일 연속으로 학습하면 별 100개를 받아요. 지금 ${st % 7}/7일째예요.</p><button class="btn" data-x>확인</button>`); }
function checkWeek() {
  const st = streak();
  if (st && st % 7 === 0 && S.weekGift !== today()) { S.weekGift = today(); S.stars += 100; save(); confetti(); toast(`${st}일 연속! 별 100개 받았어요`); }
}

// ================= 사전 =================
const IRR = { went: 'go', gone: 'go', saw: 'see', seen: 'see', took: 'take', taken: 'take', made: 'make', got: 'get', gotten: 'get', gave: 'give', given: 'give', came: 'come', knew: 'know', known: 'know', thought: 'think', told: 'tell', said: 'say', found: 'find', left: 'leave', felt: 'feel', kept: 'keep', brought: 'bring', bought: 'buy', paid: 'pay', met: 'meet', ran: 'run', sat: 'sit', stood: 'stand', lost: 'lose', sent: 'send', spent: 'spend', built: 'build', heard: 'hear', held: 'hold', wrote: 'write', written: 'write', ate: 'eat', eaten: 'eat', drank: 'drink', drunk: 'drink', drove: 'drive', driven: 'drive', spoke: 'speak', spoken: 'speak', broke: 'break', broken: 'break', chose: 'choose', chosen: 'choose', forgot: 'forget', forgotten: 'forget', began: 'begin', begun: 'begin', fell: 'fall', fallen: 'fall', woke: 'wake', woken: 'wake', wore: 'wear', worn: 'wear', taught: 'teach', caught: 'catch', fought: 'fight', sold: 'sell', slept: 'sleep', understood: 'understand', won: 'win', became: 'become', did: 'do', done: 'do', was: 'be', were: 'be', been: 'be', is: 'be', are: 'be', am: 'be', had: 'have', has: 'have', children: 'child', men: 'man', women: 'woman', people: 'person', feet: 'foot', teeth: 'tooth', better: 'good', best: 'good', worse: 'bad', worst: 'bad', led: 'lead', meant: 'mean', lent: 'lend', hung: 'hang', shot: 'shoot', threw: 'throw', thrown: 'throw', grew: 'grow', grown: 'grow', flew: 'fly', flown: 'fly', hid: 'hide', hidden: 'hide', rode: 'ride', ridden: 'ride', rose: 'rise', risen: 'rise', shook: 'shake', stole: 'steal', stolen: 'steal', swam: 'swim', underwent: 'undergo', overcame: 'overcome', withdrew: 'withdraw', fed: 'feed', bit: 'bite', bitten: 'bite', dealt: 'deal', dug: 'dig', forgave: 'forgive', forgiven: 'forgive', froze: 'freeze', frozen: 'freeze', laid: 'lay', lay: 'lie', lain: 'lie', sang: 'sing', sung: 'sing', sank: 'sink', spun: 'spin', stuck: 'stick', struck: 'strike', swore: 'swear', sworn: 'swear', tore: 'tear', torn: 'tear', wept: 'weep', wound: 'wind' };
function forms(w) {
  const f = [w]; if (IRR[w]) f.push(IRR[w]);
  const add = (re, r) => { if (re.test(w)) f.push(w.replace(re, r)); };
  add(/'s$/, ''); add(/ies$/, 'y'); add(/es$/, ''); add(/s$/, ''); add(/ied$/, 'y'); add(/ed$/, ''); add(/ed$/, 'e'); add(/d$/, '');
  add(/([bdgklmnprt])\1(ed|ing|er|est)$/, '$1'); add(/ing$/, ''); add(/ing$/, 'e'); add(/ier$/, 'y'); add(/iest$/, 'y'); add(/er$/, ''); add(/est$/, ''); add(/r$/, ''); add(/ily$/, 'y'); add(/ly$/, '');
  return [...new Set(f)];
}
function lookup(raw) {
  const w = norm(raw), out = []; if (!w) return null;
  for (const q of all()) if (norm(q.word) === w || norm(q.ans) === w) out.push(q.mean);
  let base = w;
  for (const f of forms(w)) if (window.DICT?.[f]) { out.push(DICT[f].join(', ')); base = f; break; }
  return out.length ? { base, mean: [...new Set(out)].join(' / ') } : null;
}
let COMMON;
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i]; let mn = i;
    for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); mn = Math.min(mn, c[j]); }
    if (mn > max) return 9; p = c;
  }
  return p[b.length];
}
function suggest(raw) {
  const w = norm(raw); if (w.length < 2) return null;
  COMMON ||= [...new Set(all().map(q => norm(q.word)).concat((window.DICT_COMMON || '').split(' ')))];
  let best = null, bd = w.length > 4 ? 2 : 1;
  for (const c of COMMON) { const d = lev(w, c, bd); if (d <= bd && (!best || d < bd)) { best = c; bd = d; } }
  return best && best !== w ? best : null;
}
function meaningFeedback(typed, q) {
  const t = norm(typed), L = lookup(t);
  const same = forms(t).some(f => forms(norm(q.ans)).includes(f)) || t === norm(q.word);
  if (same) return `<b>${esc(typed)}</b> · 뜻은 맞아요! 문장에 맞는 <b>형태</b>로 바꿔 보세요.`;
  if (L) return `<b>${esc(typed)}</b>${L.base !== t ? ` <span class="mu">(${esc(L.base)})</span>` : ''} : ${esc(L.mean)}`;
  const s = suggest(t), SL = s && lookup(s);
  if (SL) return `<b>${esc(typed)}</b>는 사전에 없어요. 혹시 <b>${esc(s)}</b>? : ${esc(SL.mean)}`;
  return `<b>${esc(typed)}</b>는 사전에 없는 단어예요.`;
}

// ================= 학습 세션 =================
let Q = [], qi = 0, total = 0, done = 0, mode = 'study', test = null, cur = null;
function startStudy(kind) {
  combo = 0;
  const t = today(), r = dayRec(); mode = 'study';
  const TH = { toeic: q => q.cat.startsWith('토익'), abroad: q => /여행|식당|교통|집·생활|병원|은행|통신|장보기|긴급|관공서/.test(q.cat) };
  if (TH[kind]) {  // 주제별: 안 배운 단어 우선, 레벨 낮은 순으로 섞어서 20개
    const L = all().filter(TH[kind]), fresh = L.filter(q => !S.w[q.id]).sort((a, b) => a.lv - b.lv);
    const pick = fresh.length >= 20 ? shuffle(fresh.slice(0, 30)) : shuffle(fresh).concat(shuffle(L.filter(q => S.w[q.id])));
    Q = shuffle(pick.slice(0, 20)).map(q => ({ q, rv: S.w[q.id] ? 1 : 0 }));
    total = Q.length; done = 0; qi = 0; return card();
  }
  const pool = kind === 'bad' ? all().filter(isBad).sort((a, b) => S.w[b.id].x - S.w[a.id].x) : kind === 'my' ? S.custom : null;
  if (pool) Q = shuffle(pool.slice(0, 20)).map(q => ({ q, rv: 1 }));
  else {
    const SESSION = 20;  // 한 번 학습 = 최대 20문제 (복습 + 새 단어)
    let due = kind === 'more' ? [] : all().filter(q => S.w[q.id]?.b > 0 && S.w[q.id].d <= t).sort((a, b) => S.w[a.id].d - S.w[b.id].d);
    let need = kind === 'review' ? 0 : kind === 'more' ? 10 : Math.max(0, S.goal - r.n);
    due = due.slice(0, kind === 'review' ? SESSION : Math.max(SESSION / 2, SESSION - need));
    need = Math.min(need, SESSION - due.length);
    let fresh = [];
    for (let lv = S.level; lv <= MAXLV && fresh.length < need; lv++)
      fresh = fresh.concat(shuffle(all().filter(q => q.lv === lv && !S.w[q.id])).slice(0, need - fresh.length));
    Q = shuffle(due.map(q => ({ q, rv: 1 }))).concat(fresh.map(q => ({ q, rv: 0 })));
  }
  if (!Q.length) { toast('지금 학습할 단어가 없어요'); return go('home'); }
  total = Q.length; done = 0; qi = 0; card();
}
const STEP = [3, 2, 2, 1, 1, 1, 1, 1, 1, 1];
function startTest() {
  mode = 'test'; test = { lv: 5, n: 0, max: STEP.length, hist: [], used: new Set() }; Q = []; total = test.max; done = 0; qi = 0; nextTestQ(); card();
  if (!S.level) modal(`<h2>레벨 테스트</h2><p class="mu" style="line-height:1.7">최대 10문제예요. 맞히면 크게 올라가고 틀리면 내려가면서 내 수준을 빠르게 찾아요.<br>틀리거나 힌트를 쓴 단어는 복습 목록에 들어가요.</p><button class="btn" data-x>시작</button><button class="btn sub" onclick="pickLevel()">레벨 직접 고르기</button>`);
}
function pickLevel() {
  document.querySelectorAll('.modal').forEach(m => m.remove());
  const m = modal(`<h2>시작 레벨 고르기</h2><p class="mu">1 기초 ~ 12 고급</p><div class="seg">${Array.from({ length: MAXLV }, (_, i) => `<button data-l="${i + 1}" style="flex:0 0 22%">${i + 1}</button>`).join('')}</div><button class="btn sub" data-x>테스트 볼게요</button>`);
  m.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.level = +b.dataset.l; S.recent = []; save(); m.remove(); cur = null; go('home'); });
}
function nextTestQ() {
  const c = shuffle(BASE.filter(q => q.lv === test.lv && !test.used.has(q.id)))[0] || shuffle(BASE)[0];
  test.used.add(c.id); Q.push({ q: c, rv: 0 });
}
function progressBar() {
  const p = total ? done / total * 100 : 0;
  return `<div class="pg"><div class="icon">${mode === 'study' || mode === 'test' ? IC.trophy : IC.flameChk}</div><span class="n">${done}/${total}</span><div class="track"><div class="clip"><div class="fill" style="transform:translateX(${p - 100}%)"></div></div><div class="starw" style="transform:translateX(${Math.max(10, p)}%)"><div class="star">${IC.star}</div></div></div></div>`;
}
const ROWS = ['qwertyuiop', 'asdfghjkl', "'zxcvbnm⌫"];
function keyboard(tools) {
  return `<div class="kb">${tools}<div class="fb" id="fb"></div>
  ${ROWS.map(r => `<div class="kr">${[...r].map(k => k === '⌫' ? `<button class="k w" data-k="⌫">${IC.del}</button>` : `<button class="k ${k === "'" ? 'w' : ''}" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}
  <div class="kr"><button class="k w" data-k="-">-</button><button class="k sp" data-k=" "><svg viewBox="0 0 40 16" style="width:40px"><path d="M3 4v8h34V4" fill="none" stroke="#222" stroke-width="2.4"/></svg></button><button class="k ok" data-k="⏎">✓ 확인</button></div></div>`;
}
function bindKeys(onKey) {
  app.querySelectorAll('.k').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); vib(); b.classList.add('dn'); setTimeout(() => b.classList.remove('dn'), 110); onKey(b.dataset.k); }));
}
document.addEventListener('keydown', e => {
  if (!cur || e.ctrlKey || e.metaKey || e.target.tagName === 'INPUT') return;
  if (e.key === 'Backspace') { e.preventDefault(); typeKey('⌫'); } else if (e.key === 'Enter') typeKey('⏎'); else if (/^[a-zA-Z' -]$/.test(e.key)) typeKey(e.key.toLowerCase());
});

let combo = 0;
const PARTICLES = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 100}%;animation-delay:${-i * 1.7}s;animation-duration:${14 + (i % 5) * 4}s;width:${3 + (i % 3) * 2}px;height:${3 + (i % 3) * 2}px"></i>`).join('');
function card() {
  document.body.className = 'study dark';
  bars('DARK');
  const it = Q[qi], q = it.q;
  cur = { typed: '', hint: 0, wrong: 0, state: 'ask' };
  const [pre, post] = q.en.split('___'), ko = esc(q.ko).replace(/\[(.+?)\]/, '<em>$1</em>');
  const tag = mode === 'test' ? '' : it.again ? '<span class="tg re">재도전</span>' : `<span class="tg ${it.rv ? 'rv' : 'fresh'}">${it.rv ? '복습' : 'New'}</span>`;
  const hadKb = !!$('#dock .kb');
  if (!$('.parts')) { const d = document.createElement('div'); d.className = 'parts'; d.innerHTML = PARTICLES; document.body.prepend(d); }
  app.innerHTML = `<div class="top"><button onclick="quit()">${IC.back}</button>${progressBar()}<button onclick="studySettings()">${IC.gear}</button></div>
  <div class="stage"><div class="qc anim-in" id="qc">
    <div class="ctab"><span class="lvl">${mode === 'test' ? '레벨 테스트' : '레벨 ' + q.lv} <i onclick="lvHelp()">?</i></span><span id="tagbox">${tag}</span></div>
    <div class="qbox"><div class="ktop">${q.ctx ? `<div class="ctx">${esc(q.ctx)}</div>` : ''}<div class="ko">${ko}</div>
      <div class="nudge" id="nudge"></div></div>
      <div class="en">${esc(pre)}<span class="blank cur" id="bl"></span>${esc(post)}</div>
      <div class="src"><span>[상황] ${esc(q.cat)}</span></div></div>
    <div class="chk" id="chk"></div><div class="cstar" id="cstar"></div>
  </div></div>
  <div class="tbub" id="tb"></div>
  <div id="dock" class="${hadKb ? '' : 'kbin'}">${keyboard(`<div class="tools"><button id="hb" onclick="giveHint()">${IC.q} 힌트 보기</button><button id="vb" onclick="voice()">${IC.mic} 음성 모드</button></div>`)}</div>`;
  bindKeys(typeKey); paint();
  if (mode === 'test') setFb('모르면 힌트 보기 → 첫 글자, 한 번 더 → 정답');
}
function nudge(html) { const nd = $('#nudge'); if (!nd) return; nd.innerHTML = html; nd.classList.remove('on'); void nd.offsetWidth; nd.classList.add('on'); }
// 한국어 조사 고르기
const jong = w => { const c = w.trim().slice(-1).charCodeAt(0); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 > 0; };
const enJong = w => /(n|m|l|ng)$/i.test(w.trim());   // 영어 단어를 한글로 읽었을 때 받침 여부 (대략)
function nudgeText(typed, q) {
  const t = norm(typed), L = lookup(t), target = (q.ko.match(/\[(.+?)\]/) || [, q.mean])[1];
  const ask = `"${esc(target)}"${jong(target) ? '은' : '는'} 어떻게 표현할까요?`;
  if (forms(t).some(f => forms(norm(q.ans)).includes(f)) || t === norm(q.word)) return `뜻은 맞아요! 문장에 맞는 <b>형태</b>로 바꿔 보세요.`;
  if (L) return `<b>${esc(typed)}</b>${enJong(typed) ? '을' : '를'} 쓰면, "${esc([...new Set(L.mean.split(/[,/]/).map(x => x.trim()).filter(Boolean))].slice(0, 3).join(', '))}"라는 뜻이 됩니다. ${ask}`;
  const sg = suggest(t), SL = sg && lookup(sg);
  if (SL) return `<b>${esc(typed)}</b>는 사전에 없어요. 혹시 <b>${esc(sg)}</b>(${esc(SL.mean.split(',')[0])})? ${ask}`;
  return `<b>${esc(typed)}</b>는 사전에 없는 단어예요. ${ask}`;
}
function ivLabel(d) { return d <= 0 ? '오늘 다시' : d < 30 ? `${d}일 뒤 복습` : `${Math.round(d / 30)}개월 뒤 복습`; }
function dictPopup(word) {
  const q = Q[qi].q, ws = word ? [...new Set([norm(word), ...forms(norm(word)).filter(f => f !== norm(word) && window.DICT?.[f]).slice(0, 1)])] : [...new Set([norm(q.ans), norm(q.word)])];
  const rows = ws.map(w => { const L = lookup(w); return L ? `<div class="dr"><div><b>${esc(w)}</b><div class="mu">${esc(L.mean)}</div></div><button class="chip" data-s="${esc(w)}">🔊</button></div>` : ''; }).join('');
  const m = modal(`<div class="dpop"><h3>사전 검색 결과입니다.</h3>${rows || '<p class="mu">사전에 없어요</p>'}<button class="btn sub" data-x>닫기</button></div>`);
  m.classList.add('dark-m'); m.querySelectorAll('[data-s]').forEach(b => b.onclick = () => speak(b.dataset.s));
}
function wordInfo(id) {
  const q = id ? byId(id) : Q[qi].q, w = S.w[q.id] || {}, base = norm(q.word);
  const senses = [{ m: q.mean, ex: q, lv: q.lv }];
  for (const f of [norm(q.ans), base]) (window.DICT?.[f] || []).forEach(m => { if (!senses.some(x => x.m.includes(m))) senses.push({ m }); });
  const sh = softRemove(document.createElement('div')); sh.className = 'wsheet';
  sh.innerHTML = `<div class="sh-top"><button data-x>${IC.back}</button><span></span></div>
  <div class="sh-head"><h1>${esc(q.word)}</h1><button class="say">🔊 발음 듣기</button></div>
  <div class="sh-list">${senses.slice(0, 8).map((x, i) => `<div class="sense ${i ? '' : 'first'}">
    <div class="row"><b>${esc(x.m)}</b>${x.lv ? `<span class="chip">레벨 ${x.lv}</span>` : '<span class="mu" style="font-size:12px">사전</span>'}</div>
    ${x.ex ? `<div class="sx"><span class="mu" style="font-size:12px">예문</span><p>${esc(x.ex.en).replace('___', `<em>${esc(x.ex.ans)}</em>`)}</p><p class="mu">${esc(koPlain(x.ex))}</p></div>
    <div class="row mu" style="font-size:13px"><span>기록 · 총 ${(w.c || 0) + (w.x || 0)}회 학습${w.d != null ? ` · ${ivLabel(w.d - today())}` : ''}</span><button class="add">${S.fav?.[q.id] ? '♥ 단어장에 있음' : '+ 단어장에 추가'}</button></div>` : ''}</div>`).join('')}</div>`;
  document.body.append(sh);
  sh.querySelector('[data-x]').onclick = () => sh.remove();
  sh.querySelector('.say').onclick = () => speak(q.word);
  const ad = sh.querySelector('.add'); if (ad) ad.onclick = () => { S.fav ||= {}; S.fav[q.id] = 1; save(); ad.textContent = '♥ 단어장에 있음'; };
}
function actionPanel() {
  const bad = all().filter(isBad).length, rep = S.reports.includes(Q[qi].q.id);
  const tool = (ic, t, fn, badge) => `<button class="tl" onclick="${fn}"><span class="ti">${ic}${badge ? `<b class="bd">${badge}</b>` : ''}</span>${t}</button>`;
  $('#dock').innerHTML = `<div class="panel">
    <div class="tools2">${tool('📒', '오답 노트', "go('study/bad')", bad)}${tool('📖', '단어 정보', 'wordInfo()')}${tool('🔍', '사전 검색', 'dictPopup()')}${tool('⚑', rep ? '신고됨' : '문장 신고', 'report(this)')}</div>
    <div class="bigs"><button onclick="speak(fullEn(Q[qi].q), 0.55)"><span>🐢</span>느리게 듣기</button><button onclick="speak(fullEn(Q[qi].q))"><span>🔊</span>다시 듣기</button><button class="nx" onclick="next()"><span>▶</span>다음 문제</button></div></div>`;
}
function paint() {
  const bl = $('#bl'); if (!bl) return;
  const tb = $('#tb'); if (tb && cur.state === 'ask') { tb.textContent = cur.typed; tb.classList.toggle('on', !!cur.typed.trim()); tb.onclick = () => cur.typed.trim() && dictPopup(cur.typed); }
  const a = Q[qi].q.ans, ws = a.split(' ');
  if (ws.length > 1 && cur.state === 'ask') {  // 여러 단어 정답: 단어 수만큼 칸 나누기
    const tw = cur.typed.split(' '), on = Math.min(tw.length, ws.length) - 1;
    if (tw.length > ws.length) tw[ws.length - 1] = tw.slice(ws.length - 1).join(' ');
    bl.classList.add('multi'); bl.style.minWidth = '';
    bl.innerHTML = ws.map((w, i) => `<span class="bseg ${i === on ? 'on' : ''}" style="min-width:${Math.max(1.6, w.length * 0.6 + .4)}em">${esc(tw[i] || '')}${cur.hint >= 2 ? `<span class="ghost">${esc(w.slice((tw[i] || '').length))}</span>` : ''}</span>`).join('');
    return;
  }
  bl.classList.remove('multi');
  bl.innerHTML = esc(cur.typed) + (cur.hint >= 2 && cur.state === 'ask' ? `<span class="ghost">${esc(a.slice(cur.typed.length))}</span>` : '');
  bl.style.minWidth = Math.max(3.2, a.length * 0.6 + 1) + 'em';
}
function setFb(html, ok) { const f = $('#fb'); if (!f) return; f.className = 'fb show' + (ok ? ' ok' : ''); f.innerHTML = html; }
function typeKey(k) {
  if (!cur) return;
  if (cur.state === 'done') { if (k === '⏎') next(); return; }
  if (cur.state !== 'ask') return;
  if (k === '⌫') cur.typed = cur.typed.slice(0, -1);
  else if (k === '⏎') return check();
  else if (k === ' ' && (!cur.typed || cur.typed.endsWith(' '))) return;
  else if (cur.typed.length < 40) cur.typed += k;
  $('#bl').classList.remove('bad'); paint();
  if (S.autoOk && k !== '⌫' && norm(cur.typed) === norm(Q[qi].q.ans)) check();  // 정답이면 확인 없이 바로
}
function giveHint() {
  if (!cur || cur.state !== 'ask') return;
  const a = Q[qi].q.ans;
  if (mode === 'test' && cur.hint === 1) return testReveal();
  if (cur.hint === 0) { cur.hint = 1; cur.typed = a[0]; $('#hb').innerHTML = '✓ 정답 보기'; nudge(`첫 글자는 <b>${esc(a[0])}</b>예요.${a.includes(' ') ? ` (${a.split(' ').length}단어)` : ''}`); }
  else if (cur.hint === 1) { cur.hint = 2; cur.typed = ''; nudge('정답을 확인하고, 다시 입력해 보세요.'); speak(a); }
  $('#hb').classList.remove('pulse'); paint();
}
function check() {
  const q = Q[qi].q, bl = $('#bl');
  if (!cur.typed.trim()) { bl.classList.remove('bad'); void bl.offsetWidth; bl.classList.add('bad'); return; }
  if (norm(cur.typed) === norm(q.ans)) return pass();
  cur.wrong++; vib(40); sfx('bad');
  bl.classList.remove('bad'); void bl.offsetWidth; bl.classList.add('bad');
  if (mode === 'test') return testReveal();
  nudge(nudgeText(cur.typed, q)); combo = 0;
  if (cur.wrong >= 2 && cur.hint < 2) $('#hb').classList.add('pulse');
}
function pass() {
  const it = Q[qi], q = it.q, bl = $('#bl');
  cur.state = 'done'; bl.classList.remove('cur', 'bad', 'multi'); bl.style.minWidth = ''; bl.classList.add('ok'); bl.textContent = q.ans; vib(20); sfx('ok');
  const perfect = !cur.wrong && !cur.hint;
  setFb(`${perfect ? '정답! ' : ''}<b>${esc(q.word)}</b> : ${esc(q.mean)}`, true);
  if (S.tts && mode !== 'test') speak(fullEn(q));
  mode === 'test' ? testScore(cur.hint ? 0 : 1) : finishCard(perfect);
  $('#chk').innerHTML = '<svg viewBox="0 0 60 50"><path d="M6 27l15 15L54 7" /></svg>';
  const tb = $('#tb'); tb.textContent = q.ans; tb.classList.add('on', 'ans'); tb.onclick = () => dictPopup(); $('#nudge').classList.remove('on');
  if (mode !== 'test') {
    combo = perfect ? combo + 1 : 0;
    if (combo >= 2) { const c = $('#cstar'); c.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"/></svg><b>${combo}</b><small>COMBO!</small>`; c.classList.add('on'); }
    const w = S.w[q.id]; $('#tagbox').innerHTML = `<button class="fav ${S.fav?.[q.id] ? 'on' : ''}" onclick="toggleFav(this)">♥</button><span class="tg iv">${ivLabel(w ? w.d - today() : 1)}</span>`;
    actionPanel();
  }
  if (S.auto || mode === 'test') later(() => { if (cur?.state === 'done' && Q[qi] === it) next(); }, mode === 'test' ? 700 : 1600);
}
function finishCard(perfect) {
  const it = Q[qi];
  const q = it.q, t = today(), r = dayRec(), w = S.w[q.id] ||= { b: 0, d: t, c: 0, x: 0 };
  const weak = !perfect && cur.hint === 1 && !cur.wrong;
  if (!it.tried) {
    it.tried = 1; r.t++; if (perfect) { r.c++; S.stars++; }
    if (!it.rv) { r.n++; S.recent.push(perfect ? 1 : 0); S.recent = S.recent.slice(-30); } else { r.r++; if (perfect) r.rc = (r.rc || 0) + 1; }
    if (perfect) { w.b = Math.min(IV.length - 1, w.b + 1); w.c++; }
    else if (weak) w.b = Math.max(1, w.b);
    else { w.b = 1; w.x++; }
    w.d = t + IV[w.b]; w.t = t;
  }
  if (!perfect && !weak && !it.again) Q.push({ ...it, again: 1 }); else done++;
  const st = streak(); if (st > S.best) S.best = st;
  save(); checkWeek(); setProg();
}
function testReveal() {
  const q = Q[qi].q, bl = $('#bl');
  cur.state = 'done'; bl.textContent = q.ans; bl.classList.remove('cur', 'multi'); bl.classList.add('bad');
  setFb(`정답은 <b>${esc(q.ans)}</b> · ${esc(q.mean)} <span class="mu">(복습에 추가)</span>`);
  testScore(0); later(() => { if (cur?.state === 'done') next(); }, 1800);
}
function testScore(sc) {
  const q = Q[qi].q, t = today();
  test.hist.push({ lv: test.lv, sc }); test.n++; done++;
  if (sc < 1) S.w[q.id] = { b: 1, d: t, c: 0, x: 1, t };  // 틀리거나 힌트 쓴 단어는 바로 복습 목록에
  test.lv = Math.max(1, Math.min(MAXLV, test.lv + (sc ? 1 : -1) * STEP[test.n - 1]));
  const l2 = test.hist.slice(-2), l3 = test.hist.slice(-3);
  test.edge = l2.length === 2 && (l2.every(x => x.sc === 1 && x.lv === MAXLV) || l2.every(x => x.sc === 0 && x.lv === 1));
  const settled = test.n >= 4 && l3.every(x => x.lv === l3[0].lv);  // 같은 레벨에서 3번 연속이면 수렴
  if (test.n < test.max && !test.edge && !settled) nextTestQ(); else total = done;
  save(); setProg();
}
function toggleFav(b) { const id = Q[qi].q.id; S.fav ||= {}; S.fav[id] ? delete S.fav[id] : (S.fav[id] = 1); b.classList.toggle('on'); save(); }
function next() {
  if (!cur || cur.state !== 'done') return;
  cur.state = 'leaving'; const qc = $('#qc'); qc && qc.classList.replace('anim-in', 'anim-out');
  later(() => { qi++; if (qi < Q.length) card(); else mode === 'test' ? finishTest() : finishStudy(); }, 220);
}
function lvHelp() { modal(`<h2>레벨이란?</h2><p class="mu" style="line-height:1.7">단어 난이도예요. 1은 기초 생활 단어, 12는 주로 글에서 쓰는 고급 단어예요. 정답률에 따라 내 레벨이 자동으로 오르내려요.</p><button class="btn" data-x>확인</button>`); }
function studySettings() {
  const m = modal(`<h2>학습 설정</h2><ul class="set" style="padding:0;margin:0 0 14px">
  <li>정답 후 자동 발음<input type="checkbox" ${S.tts ? 'checked' : ''} data-s="tts"></li>
  <li>정답이면 확인 없이 바로 채점<input type="checkbox" ${S.autoOk ? 'checked' : ''} data-s="autoOk"></li>
  <li>정답 후 자동 넘김<input type="checkbox" ${S.auto ? 'checked' : ''} data-s="auto"></li>
  <li>키보드 진동<input type="checkbox" ${S.vib ? 'checked' : ''} data-s="vib"></li></ul><button class="btn" data-x>닫기</button>`);
  m.querySelectorAll('[data-s]').forEach(c => c.onchange = () => { S[c.dataset.s] = c.checked; save(); });
}
function report(b) {
  const id = Q[qi].q.id, i = S.reports.indexOf(id);
  i < 0 ? S.reports.push(id) : S.reports.splice(i, 1);
  b.classList.toggle('on'); save(); toast(i < 0 ? '신고했어요. 설정에서 볼 수 있어요' : '신고 취소');
}
async function voice() {
  if (!cur || cur.state !== 'ask') return;
  const SR = plug('SpeechRecognition'), q = Q[qi].q;
  const ov = document.createElement('div'); ov.className = 'listen';
  ov.innerHTML = `<div class="mic">${IC.mic.replace(/#9aa3b5/g, '#10a58c')}</div><div>빈칸을 채워서 문장을 말해 보세요</div><div style="color:#ffffffc0;padding:0 24px;text-align:center">${esc(q.en.replace('___', '_____'))}</div><button class="btn sub" style="width:auto;padding:10px 28px">취소</button>`;
  document.body.append(ov); ov.querySelector('button').onclick = () => { ov.remove(); SR?.stop?.().catch(() => {}); };
  let res = [];
  try {
    if (SR) {
      const p = await SR.requestPermissions(); if (p.speechRecognition !== 'granted') throw '마이크 권한이 필요해요';
      res = (await SR.start({ language: 'en-US', maxResults: 5, popup: false, partialResults: false })).matches || [];
    } else {
      const W = window.SpeechRecognition || window.webkitSpeechRecognition; if (!W) throw '이 기기는 음성 인식을 지원하지 않아요';
      res = await new Promise((ok, no) => { const r = new W(); r.lang = 'en-US'; r.maxAlternatives = 5; r.onresult = e => ok([...e.results[0]].map(x => x.transcript)); r.onerror = () => no('음성 인식 실패'); r.start(); });
    }
  } catch (e) { ov.remove(); return toast(typeof e === 'string' ? e : '음성 인식 실패'); }
  if (!ov.isConnected) return; ov.remove();
  const a = norm(q.ans), hit = res.some(m => (' ' + norm(m).replace(/[.,!?]/g, '') + ' ').includes(' ' + a + ' '));
  if (hit) { cur.typed = q.ans; paint(); return check(); }
  cur.wrong++; $('#bl').classList.add('bad');
  setFb(res[0] ? `"${esc(res[0])}"(으)로 들렸어요. 빈칸 단어가 안 들렸어요.` : '잘 안 들렸어요. 다시 해 보세요.');
}
function finishTest() {
  const h = test.hist.slice(-4), avg = h.reduce((s, x) => s + x.lv, 0) / h.length, lv = test.edge ? test.lv : Math.max(1, Math.min(MAXLV, Math.round((avg + test.lv) / 2)));
  S.level = lv; S.recent = []; save(); cur = null;
  app.innerHTML = `<div class="card done"><div class="mu">레벨 테스트 결과</div><div class="big">레벨 ${lv}</div>
    <p class="mu" style="line-height:1.7">정답 ${test.hist.filter(x => x.sc).length} / ${test.n} · 이 레벨부터 시작해요.${test.hist.some(x => x.sc < 1) ? `<br>틀린 단어 ${test.hist.filter(x => x.sc < 1).length}개는 복습에 넣었어요.` : ''}<br>학습하면서 실력에 맞게 자동으로 조정돼요.</p>
    <button class="btn" onclick="go('home')">시작하기</button>${test.hist.some(x => x.sc < 1) ? `<button class="btn sub" onclick="go('study/bad')">틀린 단어 바로 복습</button>` : ''}</div>`; confetti();
}
function finishStudy() {
  let msg = ''; cur = null;
  const lvLeft = all().filter(q => q.lv === S.level && !S.w[q.id]).length;
  if (S.recent.length >= 30) {
    const acc = S.recent.reduce((a, b) => a + b, 0) / S.recent.length;
    if (acc >= .85 && S.level < MAXLV) { S.level++; S.recent = []; msg = `정답률이 높아서 레벨 ${S.level}로 올렸어요!`; }
    else if (acc < .55 && S.level > 1) { S.level--; S.recent = []; msg = `조금 어려워 보여서 레벨 ${S.level}로 조정했어요.`; }
  }
  if (!msg && !lvLeft && S.level < MAXLV) { S.level++; msg = `레벨 ${S.level - 1} 단어를 다 봤어요. 레벨 ${S.level}로!`; }
  save();
  const r = dayRec();
  app.innerHTML = `<div class="card done"><h1>🎉 학습 완료</h1><div class="big">${r.t ? Math.round(r.c / r.t * 100) : 0}%</div><p class="mu">오늘 ${r.t}문제 정답률 · 별 ${S.stars}개</p>${msg ? `<p style="color:var(--hi);font-weight:800">${msg}</p>` : ''}
    <button class="btn" onclick="go('home')">홈으로</button>
    ${all().some(isBad) ? `<button class="btn sub" onclick="go('study/bad')">틀린 단어 다시 복습</button>` : ''}
    <button class="btn sub" onclick="go('order')">오늘 단어로 문장 배열하기</button>
    <button class="btn sub" onclick="go('study/more')">추가 어휘 10개</button></div>`; confetti();
}
function quit() {
  if (mode === 'test' && !S.level) return toast('레벨 테스트를 먼저 끝내주세요');
  const m = modal(`<h2>학습을 그만할까요?</h2><p class="mu">지금까지 푼 문제는 저장돼요.</p><button class="btn" data-x>계속하기</button><button class="btn sub" id="qq">그만하기</button>`);
  m.querySelector('#qq').onclick = () => { m.remove(); go('home'); };
}

// ================= 문장 배열 =================
let OQ = [], oi = 0, osel = [], lastAdd = null;
function startOrder() {
  mode = 'order'; document.body.className = 'study';
  const t = today(), ok = q => { const n = fullEn(q).split(' ').length; return n >= 4 && n <= 12; };
  let pool = all().filter(q => S.w[q.id]?.t === t && ok(q));
  if (pool.length < 5) pool = all().filter(q => S.w[q.id] && ok(q));
  if (pool.length < 5) pool = all().filter(q => q.lv <= Math.max(1, S.level) && ok(q));
  OQ = shuffle(pool).slice(0, 10);
  if (!OQ.length) { toast('배열할 문장이 없어요'); return go('all'); }
  total = OQ.length; done = 0; oi = 0; orderCard();
}
function orderCard() {
  const q = OQ[oi], words = fullEn(q).split(' ');
  let pool = shuffle(words.map((w, i) => ({ w, i })));
  if (pool.every((p, i) => p.i === i) && words.length > 1) pool = pool.reverse();
  osel = [];
  app.innerHTML = `<div class="top"><button onclick="go('home')">${IC.back}</button>${progressBar()}<button onclick="speak(fullEn(OQ[oi]))"><span style="font-size:24px">🔊</span></button></div>
  <div class="stage"><div class="qc anim-in" id="qc"><div class="tab">문장 배열 <i id="oh">?</i></div>
  <div class="qbox"><div class="ko">${esc(koPlain(q))}</div><div class="order-ans" id="oa"></div>
  <div class="order-pool" id="op">${pool.map((p, k) => `<button class="chipw popin" style="animation-delay:${.15 + k * .035}s" data-w="${esc(p.w)}">${esc(p.w)}</button>`).join('')}</div></div></div></div>
  <div style="padding:14px 0 calc(18px + var(--sb))"><button class="btn" id="oc">확인</button></div>`;
  $('#oh').onclick = () => modal('<h2>문장 배열</h2><p class="mu" style="line-height:1.7">한국어 문장을 보고 아래 단어를 순서대로 눌러 영어 문장을 완성하세요. 놓은 단어를 다시 누르면 빠져요.</p><button class="btn" data-x>확인</button>');
  app.querySelectorAll('#op .chipw').forEach(b => b.onclick = () => { if (b.classList.contains('used') || $('#oc').dataset.next) return; vib(); b.classList.add('used'); osel.push(b); lastAdd = b; drawOrder(); });
  $('#oc').onclick = checkOrder;
}
function drawOrder() {
  const oa = $('#oa'); oa.classList.remove('bad');
  oa.innerHTML = osel.map((b, i) => `<button class="chipw${b === lastAdd ? ' popin' : ''}" data-i="${i}">${esc(b.dataset.w)}</button>`).join(''); lastAdd = null;
  oa.querySelectorAll('.chipw').forEach(c => c.onclick = () => { if ($('#oc').dataset.next) return; osel.splice(+c.dataset.i, 1)[0].classList.remove('used'); drawOrder(); });
}
function checkOrder() {
  const q = OQ[oi], oa = $('#oa'), btn = $('#oc'), r = dayRec();
  if (btn.dataset.next) { oi++; return oi < OQ.length ? orderCard() : finishOrder(); }
  if (!osel.length) return;
  if (osel.map(b => b.dataset.w).join(' ') === fullEn(q)) {
    oa.classList.add('ok'); vib(20); speak(fullEn(q)); done++; r.t++; if (!btn.dataset.try) { r.c++; S.stars++; } save();
    btn.textContent = '다음'; btn.dataset.next = 1; setProg();
  } else {
    vib(40); oa.classList.remove('bad'); void oa.offsetWidth; oa.classList.add('bad');
    if (!btn.dataset.try) { btn.dataset.try = 1; r.t++; save(); toast('순서가 달라요. 한 번 더!'); }
    else { oa.innerHTML = `<div style="font-size:18px;line-height:1.6">정답: <b style="color:var(--pd)">${esc(fullEn(q))}</b></div>`; speak(fullEn(q)); btn.textContent = '다음'; btn.dataset.next = 1; done++; setProg(); }
  }
}
function finishOrder() { app.innerHTML = `<div class="card done"><h1>👏 문장 배열 완료</h1><div class="big">${OQ.length}문장</div><button class="btn" onclick="go('home')">홈으로</button><button class="btn sub" onclick="go('order')">한 번 더</button></div>`; confetti(); }

// ================= 문법 =================
const backBar = (to, title) => `<div class="topbar"><button onclick="go('${to}')" style="color:var(--tx);width:30px">${IC.back}</button><b>${title}</b><span style="width:30px"></span></div>`;
function grammarList() {
  app.innerHTML = `${backBar('home', '문법')}
  <div class="card"><p class="mu" style="margin-top:0">실제 회화에서 자주 쓰는 문법을 순서대로 익혀요. 설명을 읽고 문제를 70% 이상 맞히면 완료돼요.</p>
  ${GRAMMAR.map((g, i) => `<div class="lesson ${S.gram[i]?.done ? 'done' : ''}" onclick="go('g/${i}')"><div class="no">${S.gram[i]?.done ? '✓' : i + 1}</div><div style="flex:1"><b>${esc(g.title)}</b><div class="mu">${esc(g.sub)}${S.gram[i] ? ` · 최고 ${S.gram[i].best}/${g.quiz.length}` : ''}</div></div><span class="mu">›</span></div>`).join('')}</div>`;
}
let GQ = null;
function lesson(i) {
  nav++;
  const g = GRAMMAR[i]; if (!g) return go('grammar');
  document.body.className = 'study';
  app.innerHTML = `<div class="top"><button onclick="go('grammar')">${IC.back}</button><div style="flex:1;font-weight:800;color:var(--pd);font-size:18px">${i + 1}. ${esc(g.title)}</div></div>
  <div style="overflow:auto;flex:1;padding:14px 2px"><div class="card gx">${g.body}</div><p class="mu" style="text-align:center;font-size:13px">예문을 누르면 발음을 들을 수 있어요</p></div>
  <div style="padding:10px 0 calc(18px + var(--sb))"><button class="btn" onclick="gquiz(${i})">문제 풀기 (${g.quiz.length}문제)</button></div>`;
  app.querySelectorAll('.gx .ex').forEach(e => e.onclick = () => speak([...e.querySelectorAll('b')].map(b => b.textContent).join(' ') || e.textContent));
}
function gquiz(i) { GQ = { i, k: 0, ok: 0, miss: 0, qs: shuffle(GRAMMAR[i].quiz) }; total = GQ.qs.length; done = 0; gcard(); }
function gcard() {
  const g = GRAMMAR[GQ.i], x = GQ.qs[GQ.k], opts = shuffle(x.o.map((o, j) => ({ o, j })));
  app.innerHTML = `<div class="top"><button onclick="lesson(${GQ.i})">${IC.back}</button>${progressBar()}</div>
  <div class="stage" style="justify-content:flex-start;padding-top:20px"><div class="qc anim-in" id="qc"><div class="tab">문법 ${GQ.i + 1}</div>
  <div class="qbox"><div class="ko">${esc(x.ko)}</div><div class="en" style="font-size:22px">${esc(x.s).replace('___', '<span class="blank">&nbsp;</span>')}</div><div class="src"><span>${esc(g.title)}</span></div></div></div>
  <div style="margin-top:18px">${opts.map(p => `<button class="opt" data-j="${p.j}">${esc(p.o)}</button>`).join('')}</div><div class="fb" id="fb"></div></div>`;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (app.querySelector('.opt.ok')) return;
    if (+b.dataset.j === 0) {
      b.classList.add('ok'); vib(20); const bl = app.querySelector('.blank'); bl.textContent = x.o[0]; bl.classList.add('ok');
      if (!GQ.miss) GQ.ok++; GQ.miss = 0; done++; setProg(); speak(x.s.replace('___', x.o[0]));
      setFb(`<b>정답!</b> ${esc(x.why || '')}`, true);
      later(() => { GQ.k++; GQ.k < GQ.qs.length ? gcard() : gfinish(); }, 2000);
    } else { b.classList.add('bad'); vib(40); GQ.miss = 1; setFb(esc(x.why || '다시 골라 보세요.')); }
  });
}
function gfinish() {
  const i = GQ.i, n = GQ.qs.length, prev = S.gram[i] || { best: 0 };
  S.gram[i] = { done: GQ.ok >= Math.ceil(n * .7) || !!prev.done, best: Math.max(prev.best, GQ.ok) };
  const r = dayRec(); r.t += n; r.c += GQ.ok; S.stars += GQ.ok; save();
  app.innerHTML = `<div class="card done"><h1>${S.gram[i].done ? '🎉 레슨 완료' : '조금만 더!'}</h1><div class="big">${GQ.ok}/${n}</div><p class="mu">${S.gram[i].done ? '잘했어요. 다음 레슨으로 넘어가요.' : '70% 이상 맞히면 완료돼요.'}</p>
  ${GRAMMAR[i + 1] ? `<button class="btn" onclick="go('g/${i + 1}')">다음 레슨</button>` : ''}<button class="btn sub" onclick="gquiz(${i})">다시 풀기</button><button class="btn sub" onclick="go('grammar')">목록</button></div>`;
  if (S.gram[i].done) confetti();
}

// ================= 학습 기록 =================
function record() {
  const ws = Object.values(S.w), c = ws.reduce((a, w) => a + w.c, 0), x = ws.reduce((a, w) => a + w.x, 0);
  const t = today(), now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const first = Math.floor(Date.UTC(y, m, 1) / 864e5), dim = new Date(y, m + 1, 0).getDate(), off = new Date(Date.UTC(y, m, 1)).getUTCDay();
  let cal = WD.split('').map(d => `<span class="mu">${d}</span>`).join('') + '<span></span>'.repeat(off);
  for (let i = 0; i < dim; i++) cal += `<span class="${S.days[first + i]?.t ? 'on' : ''} ${first + i === t ? 'td' : ''}">${i + 1}</span>`;
  let bars = '', mx = 1;
  for (let i = 13; i >= 0; i--) mx = Math.max(mx, S.days[t - i]?.t || 0);
  for (let i = 13; i >= 0; i--) bars += `<div style="height:${(S.days[t - i]?.t || 0) / mx * 100}%;animation-delay:${(13 - i) * .03}s"></div>`;
  app.innerHTML = `<h1>학습 기록</h1>
  <div class="stat"><div><span class="mu">연속 학습</span><b>${streak()}일</b></div><div><span class="mu">최고 연속</span><b>${Math.max(S.best, streak())}일</b></div>
  <div><span class="mu">학습한 단어</span><b>${ws.length}</b></div><div><span class="mu">단어 정답률</span><b>${c + x ? Math.round(c / (c + x) * 100) : 0}%</b></div>
  <div><span class="mu">복습 정답률 (7일)</span><b>${reviewAcc()}</b></div><div><span class="mu">모은 별</span><b>${S.stars}</b></div></div>
  <div class="card"><h2>${y}년 ${m + 1}월</h2><div class="cal">${cal}</div></div>
  <div class="card"><h2>최근 14일 푼 문제</h2><div class="chart">${bars}</div><div class="row mu" style="font-size:12px;margin-top:6px"><span>${dkey(t - 13).slice(5)}</span><span>오늘</span></div></div>`;
}

// ================= 내 어휘력 =================
function vocab() {
  const v = vocabEst(), c = cefr(v);
  const lv = Array.from({ length: MAXLV }, (_, i) => { const p = all().filter(q => q.lv === i + 1), g = p.filter(q => S.w[q.id]?.b >= 2).length; return `<div class="${i + 1 === S.level ? 'cur' : ''}"><b>${i + 1}</b>${g}/${p.length}</div>`; }).join('');
  app.innerHTML = `<h1>내 어휘력</h1>
  <div class="card" style="text-align:center">${badgeSvg(c.name).replace('class="badge"', 'class="badge" style="width:130px;height:136px;margin:0 auto"')}
  <div class="big" style="font-size:40px">${c.name}</div><p class="mu">아는 단어 약 ${v.toLocaleString()}개 (추정)</p>
  <div class="bar"><i id="cb" style="width:0"></i></div><div class="mu">${c.next}까지 ${c.pct}%</div></div>
  <div class="card"><h2>레벨별 익힌 단어</h2><div class="lvmap">${lv}</div><p class="mu" style="margin-bottom:0">2번 이상 맞혀서 복습 단계가 오른 단어를 익힌 단어로 세요.</p></div>
  <button class="btn" onclick="go('wordlist')">단어장 보기</button>
  <button class="btn sub" onclick="if(confirm('레벨 테스트를 다시 볼까요?')){S.level=0;save();go('test')}">레벨 테스트 다시 보기</button>
  <p class="mu" style="font-size:12px;line-height:1.6">CEFR과 아는 단어 수는 레벨 테스트와 학습 결과로 계산한 추정치예요.</p>`;
  setTimeout(() => { const cb = $('#cb'); if (cb) cb.style.width = c.pct + '%'; }, 60);
}
let wf = 'all', wq = '';
function wordlist() {
  app.innerHTML = `${backBar('vocab', '단어장 <span class="chip" id="wn"></span>')}
  <input class="f" id="ws" placeholder="검색 (영어 또는 뜻)" autocapitalize="off" value="${esc(wq)}">
  <div class="seg">${[['all', '학습한 단어'], ['bad', '자주 틀림'], ['my', '내 단어'], ['rep', '신고']].map(([k, n]) => `<button class="${wf === k ? 'on' : ''}" onclick="wf='${k}';wordlist()">${n}</button>`).join('')}</div>
  <div class="card"><ul class="wl" id="wl"></ul></div>`;
  $('#ws').oninput = e => { wq = e.target.value; drawWords(); };
  drawWords();
}
function drawWords() {
  let list = all().filter(q => S.w[q.id]);
  if (wf === 'bad') list = list.filter(q => S.w[q.id].x >= 2).sort((a, b) => S.w[b.id].x - S.w[a.id].x);
  if (wf === 'rep') list = all().filter(q => S.reports.includes(q.id));
  if (wf === 'my') list = S.custom;
  if (wq.trim()) list = list.filter(q => (q.word + q.mean).toLowerCase().includes(wq.trim().toLowerCase()));
  const dots = b => [1, 2, 3, 4, 5, 6].map(i => `<i class="${b >= i ? 'f' : ''}"></i>`).join('');
  $('#wn').textContent = list.length;
  $('#wl').innerHTML = list.slice(0, 300).map(q => `<li data-id="${esc(q.id)}"><div><b>${esc(q.word)}</b><br><span class="mu">${esc(q.mean)}</span></div><span class="dots">${dots(S.w[q.id]?.b || 0)}</span></li>`).join('') || `<li class="mu">${wq.trim() ? '찾는 단어가 없어요' : '아직 없어요'}</li>`;
  app.querySelectorAll('.wl li[data-id]').forEach(li => li.onclick = () => {
    const q = byId(li.dataset.id);
    const m = modal(`<h2>${esc(q.word)} <span class="chip">레벨 ${q.lv}</span></h2><p>${esc(q.mean)}</p><div class="ex"><b>${esc(fullEn(q))}</b><br><span class="mu">${esc(koPlain(q))}</span></div><button class="btn" id="sp">🔊 듣기</button><button class="btn sub" data-x>닫기</button>`);
    m.querySelector('#sp').onclick = () => speak(fullEn(q));
  });
}

// ================= 전체 학습 =================
function allPage() {
  const t = today(), due = all().filter(q => S.w[q.id]?.b > 0 && S.w[q.id].d <= t).length, bad = all().filter(isBad).length;
  const tile = (h, ic, b, s, i) => `<button class="tile" style="animation-delay:${i * .04}s" onclick="go('${h}')"><span style="font-size:32px">${ic}</span><div><b>${b}</b><div class="mu">${s}</div></div></button>`;
  app.innerHTML = `<h1>전체 학습</h1><div class="tiles">
  ${tile('study', '📘', '어휘 학습', `오늘 ${dayRec().n}/${S.goal}`, 0)}${tile('study/review', '🔁', '복습만 하기', `${due}개 대기`, 1)}
  ${tile('order', '🧩', '문장 배열', '단어 순서 맞추기', 2)}${tile('grammar', '📐', '문법', `${Object.values(S.gram).filter(g => g.done).length}/${GRAMMAR.length} 완료`, 3)}
  ${tile('study/bad', '🎯', '틀린 단어 복습', `${bad}개`, 4)}${tile('study/my', '✏️', '내 단어 학습', `${S.custom.length}개`, 5)}
  ${tile('study/more', '⭐', '추가 어휘', '새 단어 10개', 6)}${tile('wordlist', '📒', '단어장', '검색·듣기', 7)}
  ${tile('study/toeic', '💼', '토익 단어', `${all().filter(q => q.cat.startsWith('토익')).length}개`, 8)}${tile('study/abroad', '✈️', '해외 생활 실전', '공항·병원·집·은행', 9)}</div>`;
}

// ================= 내 정보 / 단어 추가 / 설정 =================
function me() {
  const days = Object.values(S.days).filter(d => d.t).length;
  app.innerHTML = `${backBar('home', '내 정보')}
  <div class="card" style="text-align:center"><div style="width:90px;margin:0 auto">${IC.person}</div><h2 style="margin-top:10px">${esc(S.name || '학습자')}</h2>
  <button class="chip" id="nm">이름 바꾸기</button></div>
  <div class="stat"><div><span class="mu">레벨</span><b>${S.level}</b></div><div><span class="mu">CEFR (추정)</span><b>${cefr().name}</b></div>
  <div><span class="mu">학습한 날</span><b>${days}일</b></div><div><span class="mu">시작한 지</span><b>${today() - S.start + 1}일</b></div>
  <div><span class="mu">최고 연속</span><b>${Math.max(S.best, streak())}일</b></div><div><span class="mu">모은 별</span><b>${S.stars}</b></div></div>`;
  $('#nm').onclick = () => { const n = prompt('이름', S.name || ''); if (n !== null) { S.name = n.trim(); save(); me(); } };
}
function addPage() {
  app.innerHTML = `${backBar('home', '단어 추가')}
  <div class="card"><p class="mu" style="margin-top:0">직접 추가한 단어는 내 레벨의 새 단어와 함께 나와요.</p>
  <input class="f" id="aw" placeholder="영어 단어 (예: commute)" autocapitalize="off"><div class="mu" id="ah" style="margin:-4px 0 10px"></div>
  <input class="f" id="am" placeholder="뜻 (예: 통근하다)">
  <input class="f" id="ae" placeholder="영어 예문 (단어 포함)" autocapitalize="off">
  <input class="f" id="ak" placeholder="한국어 예문 (뜻 부분을 [대괄호]로)">
  <button class="btn" id="ab">추가</button></div>
  <div class="card"><h2>내 단어 ${S.custom.length}</h2><ul class="wl">${S.custom.map((q, i) => `<li><div><b>${esc(q.word)}</b><br><span class="mu">${esc(q.mean)}</span></div><button class="chip" data-d="${i}">삭제</button></li>`).join('') || '<li class="mu">아직 없어요</li>'}</ul></div>`;
  $('#aw').oninput = e => { const L = lookup(e.target.value); $('#ah').textContent = L ? '사전: ' + L.mean : ''; };
  $('#ab').onclick = addWord;
  app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (confirm('삭제할까요?')) { S.custom.splice(+b.dataset.d, 1); COMMON = null; save(); addPage(); } });
}
function addWord() {
  const w = $('#aw').value.trim(), e = $('#ae').value.trim(), k = $('#ak').value.trim();
  const m = $('#am').value.trim() || (lookup(w)?.mean.split(',')[0] || '');
  if (!w || !m || !e) return toast('단어, 뜻, 영어 예문은 필수예요');
  const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*`, 'i'), mt = e.match(re);
  if (!mt) return toast('영어 예문에 그 단어가 들어가야 해요');
  if (/[^a-zA-Z'’ -]/.test(mt[0])) return toast('영문자, 띄어쓰기, - 와 \' 만 쓸 수 있어요');
  if (e.includes('___')) return toast('예문에 ___ 는 쓸 수 없어요');
  if (all().some(q => q.id === 'my:' + w)) return toast('이미 있는 단어예요');
  S.custom.push({ id: 'my:' + w, lv: S.level, word: w, ans: mt[0], mean: m, ko: k.includes('[') ? k : `${k} [${m}]`.trim(), en: e.replace(re, '___'), cat: '내 단어' });
  COMMON = null; save(); toast('추가했어요'); addPage();
}
function settings() {
  const reps = S.reports.map(id => byId(id)).filter(Boolean);
  app.innerHTML = `${backBar('home', '설정')}
  <div class="card"><ul style="margin:0;padding:0" class="set">
  <li><span>하루 목표</span><button class="chip" onclick="editGoal()">${S.goal}개</button></li>
  <li><span>정답 후 자동 발음</span><input type="checkbox" ${S.tts ? 'checked' : ''} onchange="S.tts=this.checked;save()"></li>
  <li><span>정답이면 확인 없이 바로 채점</span><input type="checkbox" ${S.autoOk ? 'checked' : ''} onchange="S.autoOk=this.checked;save()"></li>
  <li><span>정답 후 자동 넘김</span><input type="checkbox" ${S.auto ? 'checked' : ''} onchange="S.auto=this.checked;save()"></li>
  <li><span>효과음</span><input type="checkbox" ${S.sfx !== false ? 'checked' : ''} onchange="S.sfx=this.checked;save()"></li>
  <li><span>키보드 진동</span><input type="checkbox" ${S.vib ? 'checked' : ''} onchange="S.vib=this.checked;save()"></li>
  <li><span>레벨 (${S.level})</span><button class="chip" onclick="if(confirm('레벨 테스트를 다시 볼까요?')){S.level=0;save();go('test')}">레벨 테스트 다시</button></li>
  <li><span>앱 버전 v${window.APP_VERSION}</span><button class="chip" onclick="checkUpdate(true)">업데이트 확인</button></li></ul></div>
  <div class="card"><div class="row"><h2 style="margin:0">신고한 문장 ${reps.length}</h2>${reps.length ? '<button class="chip" onclick="copyReports()">복사</button>' : ''}</div>
  <ul class="wl">${reps.map(q => `<li><div><b>${esc(q.word)}</b><br><span class="mu">${esc(fullEn(q))}</span></div></li>`).join('')}</ul></div>
  <div class="card"><button class="btn sub" style="margin:0;color:var(--bad)" onclick="if(confirm('모든 학습 기록을 지울까요? 되돌릴 수 없어요.')){localStorage.removeItem('vu1');S=load();go('test')}">학습 기록 초기화</button></div>
  <p class="mu" style="font-size:12px;line-height:1.6;padding:0 6px">사전 데이터: 국립국어원 한국어기초사전 (CC BY-SA 2.0 KR), kengdic (MPL 2.0). 예문과 문법 설명은 보카업 자체 제작.</p>`;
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
  const m = modal(`<h2>새 버전 v${S.upd}</h2><p class="mu" style="line-height:1.7">내려받은 파일을 열어 설치하면 돼요. 학습 기록은 그대로 남아요.</p><button class="btn" id="du">다운로드</button><button class="btn sub" data-x>나중에</button>`);
  m.querySelector('#du').onclick = () => { location.href = `https://github.com/${REPO}/releases/latest/download/vocab.apk`; };
}

route();
if (window.APP_VERSION) checkUpdate(false);

// 첫 효과음 때 멈칫하지 않게 소리 장치를 첫 터치 뒤 한가할 때 미리 준비
addEventListener('pointerup', () => setTimeout(() => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }, 400), { once: true });
app.addEventListener('animationend', e => { if (e.target === app) app.classList.remove('pgin'); });

// 안드로이드 뒤로 버튼: 창 닫기 → 학습 그만두기 확인 → 홈 → 앱 종료
function goBack() {
  const top = [...document.querySelectorAll('.modal:not(.out),.wsheet:not(.out),.listen')].pop();
  if (top) return top.querySelector('.listen button')?.click() || top.remove();
  const h = location.hash.slice(1).split('/')[0] || 'home';
  if (h === 'test' && !S.level) return plug('App')?.exitApp();
  if (h === 'study' || h === 'test') return cur ? quit() : go('home');
  if (h === 'pl') return $('.top') ? plQuit() : go('path');
  if (h === 'g') return $('.pg') ? lesson(GQ.i) : go('grammar');
  if (h === 'wordlist') return go('vocab');
  h === 'home' ? plug('App')?.exitApp() : go('home');
}
plug('App')?.addListener('backButton', goBack);
