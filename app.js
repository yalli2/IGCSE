/* IGCSE Español 0530 — app */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const clean = s => s.toLowerCase().replace(/[¿?¡!.,;:()"«»—–\-]/g, " ").replace(/\s+/g, " ").trim();
const KEY = "igcse0530";
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.g = S.g || {}; S.ex = S.ex || {}; S.w = S.w || {}; S.vocab = S.vocab || {}; S.set = Object.assign({ rate: .95, voice: "" }, S.set || {});
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const toast = m => { const t = $("#toast"); t.textContent = m; t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => t.style.display = "none", 2200); };
const ALLG = MODULES.flatMap(m => m.grammar.map(g => ({ ...g, mod: m.id })));

/* ---------- TTS ---------- */
let voices = [];
function vscore(v) { const n = v.name.toLowerCase(); let s = 0; if (/natural|neural|online/.test(n)) s += 50; if (/google/.test(n)) s += 30; if (/es-es/i.test(v.lang)) s += 6; if (/es-mx|es-us/i.test(v.lang)) s += 4; return s; }
function loadVoices() {
  voices = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => vscore(b) - vscore(a));
  const sel = $("#voiceSel");
  sel.innerHTML = voices.length ? voices.map(v => `<option value="${esc(v.name)}">${esc(v.name.replace(/Microsoft |Online \(Natural\) - /g, ""))} (${v.lang})</option>`).join("") : "<option>스페인어 음성 없음</option>";
  if (S.set.voice && voices.some(v => v.name === S.set.voice)) sel.value = S.set.voice;
}
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const FEMALE = /elvira|helena|laura|lucia|dalia|paulina|m[oó]nica|sabina|ximena|elena|female|mujer|google español$/i, MALE = /alvaro|jorge|pablo|raul|enrique|diego|male|hombre/i;
function pickVoice(g) {
  const main = voices.find(v => v.name === $("#voiceSel").value) || voices[0];
  if (!g) return main;
  const re = g === "F" ? FEMALE : MALE;
  return voices.find(v => re.test(v.name)) || main;
}
function say(text, onend, gender) {
  if (!("speechSynthesis" in window)) { onend && onend(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(gender); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "es-ES";
  u.rate = +S.set.rate; if (gender === "M" && (!v || !MALE.test(v.name))) u.pitch = .75; if (gender === "F" && (!v || !FEMALE.test(v.name))) u.pitch = 1.2;
  let done = false; const fin = () => { if (!done) { done = true; onend && onend(); } };
  u.onend = fin; u.onerror = fin; speechSynthesis.speak(u);
  setTimeout(fin, 1800 + text.length * 95 / u.rate);
}
window.say = say;
const spk = t => `<button class="spk" onclick='say(${JSON.stringify(t).replace(/'/g, "&#39;")})'>🔊</button>`;

/* ---------- Speech recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, recOn = false;
function startRec(onText, onState) {
  if (!SR) { toast("이 브라우저는 음성인식 미지원 — Chrome/Edge 권장 (직접 입력도 가능)"); return; }
  stopRec(); rec = new SR(); rec.lang = "es-ES"; rec.interimResults = true; rec.continuous = true; let base = "";
  rec.onresult = e => { let f = "", it = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; e.results[i].isFinal ? f += t + " " : it += t; } base += f; onText(base, it); };
  rec.onend = () => { if (recOn) { try { rec.start(); } catch (e) {} } else onState(false); };
  rec.onerror = e => { if (e.error === "not-allowed") { recOn = false; toast("마이크 권한을 허용해 주세요"); } };
  recOn = true; try { rec.start(); } catch (e) {} onState(true);
}
function stopRec() { recOn = false; if (rec) try { rec.stop(); } catch (e) {} }

/* ---------- Writing analyzer ---------- */
const PRET_IRR = "fui fue fuimos fueron fuiste hice hizo hicimos hicieron tuve tuvo tuvimos tuvieron estuve estuvo estuvimos pude pudo dije dijo vine vino vinieron di dio vi vio vimos puse puso supe quise traje".split(" ");
const EXCL = new Set("qué café sí aquí allí ahí mí así menú bebé también está esté qué".split(" "));
const CX = [
  ["⏳ 단순과거", w => PRET_IRR.includes(w) || (/^[a-zñ]{2,}(é|ó|aron|ieron|aste|iste)$/.test(w) && !EXCL.has(w) && !/(aré|eré|iré|dré|rré|bré|^haré|^diré)$/.test(w))],
  ["🕰 불완료과거", w => /^(era|eras|éramos|eran|iba|íbamos|iban|había|tenía|hacía|estaba|estábamos)$/.test(w) || /^[a-zñ]{2,}(aba|abas|ábamos|aban)$/.test(w) || (/^[a-zñ]{2,}(ía|ías|íamos|ían)$/.test(w) && !/r(ía|ías|íamos|ían)$/.test(w) && !/^(día|tía|todavía|policía|guía|energía|alegría|fotografía|geografía|biología|tecnología|economía|compañía|cafetería|librería|panadería|frutería|zapatería|carnicería|pescadería|lavandería|mayoría|categoría)$/.test(w))],
  ["🔮 미래", w => (/^[a-zñ]{2,}(aré|eré|iré|dré|rré|bré|rás|rá|remos|réis|rán)$/.test(w) || /^(haré|diré)$/.test(w)) && !/^(ahora|hora|pará|compré|miré|entré)$/.test(w)],
  ["💭 조건법", w => /^[a-zñ]{3,}(ría|rías|ríamos|rían)$/.test(w)]
];
const CXP = [
  ["✅ 현재완료", /\b(he|has|ha|hemos|habéis|han)\s+\w+(ado|ido|to|cho|sto)\b/gi],
  ["⏮ 과거완료", /\b(había|habías|habíamos|habían)\s+\w+(ado|ido|to|cho|sto)\b/gi],
  ["🌀 접속법", /\b(espero que|quiero que|quieren que|quiere que|es importante que|es necesario que|es mejor que|no creo que|no pienso que|ojalá(?: que)?|para que|me gustaría que|antes de que|cuando)((?:\s+[a-záéíóúñ]+){1,4})/gi],
  ["⭐ Si + 접속법 과거", /\bsi\s+(\w+\s)?\w+(ra|ras|ramos|ran|se)\b/gi],
  ["🔜 ir a + 원형", /\b(voy|vas|va|vamos|vais|van)\s+a\s+\w+(ar|er|ir|arme|erme|irme|arnos)\b/gi],
  ["🔁 진행형", /\b(estoy|estás|está|estamos|están|estaba|estábamos|estaban)\s+\w+(ando|iendo|yendo)\b/gi]
];
const CONN = ["además", "sin embargo", "aunque", "por eso", "por lo tanto", "por un lado", "por otro lado", "porque", "ya que", "también", "pero", "mientras", "cuando", "luego", "después", "primero", "finalmente", "por fin", "así que", "en cambio", "sobre todo", "por ejemplo"];
const OPIN = ["creo que", "pienso que", "en mi opinión", "me parece", "para mí", "lo mejor", "lo peor", "lo bueno", "lo malo", "me encanta", "me gusta", "odio", "prefiero", "estoy de acuerdo", "a mi parecer", "no creo que"];
function analyzeText(t) {
  const low = t.toLowerCase(); const words = low.match(/[a-záéíóúüñ]+/g) || [];
  const found = {};
  CX.forEach(([k, f]) => { const hits = [...new Set(words.filter(f))]; if (hits.length) found[k] = hits; });
  CXP.forEach(([k, re]) => { const m = low.match(re); if (m) found[k] = [...new Set(m.map(x => x.trim()))]; });
  if (found["🌀 접속법"]) {
    const SUBJ_IRR = /^(sea|seas|seamos|sean|vaya|vayas|vayamos|vayan|haya|hayas|hayamos|hayan|tenga|tengas|tengamos|tengan|haga|hagas|hagamos|hagan|esté|estés|estemos|estén|pueda|puedas|podamos|puedan|sepa|sepan|salga|salgan|venga|vengan|diga|digan|ponga|pongan|dé|den)$/;
    const ok = found["🌀 접속법"].filter(ph => { const isCuando = /^cuando/.test(ph); const ws = ph.replace(/^(espero que|quiero que|quieren que|quiere que|es importante que|es necesario que|es mejor que|no creo que|no pienso que|ojalá que|ojalá|para que|me gustaría que|antes de que|cuando)\s*/, "").split(/\s+/); return ws.some(w => { if (SUBJ_IRR.test(w)) return true; if (isCuando) return w === ws[0] && /^(termin|lleg|teng|vay|pued|acab|empiec|cumpl|sea|sepa|hag|salg|veng)/.test(w) && /(e|es|en|emos|a|as|an|amos)$/.test(w); return /^[a-zñáéíóú]{3,}(e|es|en|emos|éis|a|as|an|amos|áis)$/.test(w) && !/^(que|este|ese|esta|clase|parte|gente|siempre|tarde|noche|una|unas|para|nada|casa|playa|mucha|muchas|toda|todas|profesores|padres|ciudades|personas|amigos|cosas|nuestra|vuestra|alguna|ninguna|otra|otras|otros|mañana|semana|escuela|familia|ropa|comida|tienda|mejores|grandes|felices|jóvenes)$/.test(w); }); });
    if (ok.length) found["🌀 접속법"] = ok; else delete found["🌀 접속법"];
  }
  if (found["🌀 접속법"]) { const trig = /(espero que|quiero que|es importante que|es necesario que|no creo que|ojalá|cuando\s+\w+\s|para que|me gustaría que|quieren que|es mejor que)/; if (!trig.test(low)) delete found["🌀 접속법"]; }
  const conn = CONN.filter(c => new RegExp("\\b" + c + "\\b").test(low));
  const opin = OPIN.filter(c => low.includes(c));
  const sentences = t.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  const avg = sentences.length ? Math.round(words.length / sentences.length) : 0;
  return { n: words.length, found, conn, opin, sentences: sentences.length, avg };
}
function hlText(t) {
  let h = esc(t);
  const toks = h.split(/(\s+)/);
  return toks.map(tok => {
    const w = tok.toLowerCase().replace(/[^a-záéíóúüñ]/g, "");
    if (!w) return tok;
    if (CX[0][1](w)) return `<span class="hl-past">${tok}</span>`;
    if (CX[1][1](w)) return `<span class="hl-past" style="opacity:.75">${tok}</span>`;
    if (CX[2][1](w) || CX[3][1](w)) return `<span class="hl-fut">${tok}</span>`;
    return tok;
  }).join("").replace(new RegExp("\\b(" + CONN.join("|") + ")\\b", "gi"), m => `<span class="hl-conn">${m}</span>`);
}
function analysisHTML(a, target) {
  const [lo, hi] = target || [0, 0];
  const pct = Math.min(100, a.n / (hi * 1.4 || 200) * 100);
  const kinds = Object.keys(a.found);
  const complex = kinds.filter(k => /접속|Si|완료|조건|미래/.test(k)).length;
  let wcMsg = "";
  if (hi) wcMsg = a.n < lo ? `목표까지 ${lo - a.n}단어 더` : a.n > hi + 10 ? `⚠️ ${a.n - hi}단어 초과 — 길다고 점수가 오르지 않아요` : "✅ 목표 범위";
  return `<div class="row" style="justify-content:space-between"><div><span class="wc">${a.n}</span> <span class="mute">단어</span> ${hi ? `<span class="small">· 목표 ${lo}–${hi}</span>` : ""}</div><span class="pill ${wcMsg.startsWith("✅") ? "g" : "a"}">${wcMsg || a.sentences + "문장"}</span></div>
   ${hi ? `<div class="band"><i style="left:${lo / (hi * 1.4) * 100}%;width:${(hi - lo) / (hi * 1.4) * 100}%"></i><b style="left:${pct}%"></b></div>` : ""}
   <div class="small" style="margin-top:8px"><b>시제·구조 (Range)</b> ${kinds.length ? "" : "<span class='mute'>아직 없음</span>"}</div>
   <div class="chips">${kinds.map(k => `<span class="chip ok" title="${esc(a.found[k].slice(0, 5).join(", "))}">${k} (${a.found[k].length})</span>`).join("")}</div>
   <div class="small" style="margin-top:8px"><b>연결어</b> ${a.conn.length}개 · <b>의견 표현</b> ${a.opin.length}개 · 평균 문장 길이 ${a.avg}단어</div>
   <div class="chips">${a.conn.map(c => `<span class="chip info">${c}</span>`).join("")}${a.opin.map(c => `<span class="chip info">💬 ${c}</span>`).join("")}</div>
   <div class="cue small" style="margin-top:10px;background:#fbf9f4;border-radius:10px;padding:10px">${tipsFor(a, complex)}</div>`;
}
function tipsFor(a, complex) {
  const t = [];
  if (!a.found["⏳ 단순과거"] && !a.found["🕰 불완료과거"]) t.push("⏳ <b>과거 시제</b>가 없어요 — ‘Describe la última vez…’ 같은 질문은 과거로!");
  if (!a.found["🔮 미래"] && !a.found["🔜 ir a + 원형"] && !a.found["💭 조건법"]) t.push("🔮 <b>미래/조건</b> 표현을 넣으세요 (viajaré, voy a…, me gustaría…).");
  if (a.conn.length < 3) t.push("🔗 연결어를 더: <i>además, sin embargo, aunque, por eso</i>");
  if (a.opin.length < 2) t.push("💬 의견 + 이유: <i>creo que… porque…</i>");
  if (complex < 2) t.push("⭐ Q3 고득점(Range 9–10)용 복합 구조: <i>Si tuviera…, haría… / Espero que + 접속법 / había + 과거분사</i>");
  return t.length ? "💡 " + t.join("<br>💡 ") : "🌟 아주 좋아요! 시제·연결어·의견이 고루 들어갔어요. 이제 <b>정확성</b>(성·수 일치, 악센트)을 점검하세요.";
}

/* ---------- Router ---------- */
let cur = "home";
function go(v, arg) {
  stopRec(); "speechSynthesis" in window && speechSynthesis.cancel();
  cur = v; $$(".view").forEach(x => x.classList.toggle("on", x.id === "v-" + v));
  const tabMap = { module: "modules", point: "modules" };
  $$("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === (tabMap[v] || v)));
  if (v === "modules") renderModList();
  if (v === "module") renderModule(arg.id, arg.tab);
  if (v === "point") renderPoint(arg);
  if (v === "progress") renderProgress();
  if (v === "lab") renderLab();
  if (v === "verbs") renderVerbs();
  window.scrollTo({ top: 0 });
  const h = v === "module" ? `m${arg.id}${arg.tab ? "-" + arg.tab : ""}` : v === "point" ? `g${arg}` : v;
  history.replaceState(null, "", "#" + h);
}
window.go = go;

/* ---------- HOME ---------- */
function renderHome() {
  $("#papers").innerHTML = EXAM_INFO.papers.map(p => `<div class="card paper"><div class="n">PAPER ${p.n}</div><h3>${p.name} <span class="mute small">${p.ko}</span></h3>
    <div class="row"><span class="pill t">⏱ ${p.time}</span><span class="pill a">${p.marks}점</span><span class="pill">${p.w}</span></div><p class="small" style="margin-bottom:0">${p.desc}</p></div>`).join("");
  const C = EXAM_INFO.comp;
  $("#calc").innerHTML = `<h3 style="margin-top:0">점수를 넣어 보세요</h3><table>${C.map((c, i) => `<tr><td>${c.c}</td><td><input type="number" min="0" max="${c.max}" data-i="${i}" value="${S.calc ? S.calc[i] : Math.round(c.max * .7)}"> / ${c.max}</td><td class="small mute">A ${c.A} · C ${c.C}</td></tr>`).join("")}</table>
    <div class="row" style="margin-top:12px;align-items:flex-end"><div><div class="small mute">가중 합계 (200점 만점)</div><div class="gradebig" id="tot">–</div></div><div><div class="small mute">예상 등급</div><div class="gradebig" id="grd" style="color:var(--teal)">–</div></div></div>
    <p class="small mute">※ 2025년 6월 Option X(03·11·21·41) 공식 등급 컷: A* 164 · A 142 · B 120 · C 99 · D 83 · E 67 (200점 환산). 각 Paper는 25%씩 반영해요.</p>`;
  const calc = () => {
    const vals = $$("#calc input").map(x => Math.max(0, Math.min(+x.max, +x.value || 0)));
    S.calc = vals; save();
    const tot = Math.round(vals.reduce((s, v, i) => s + v / C[i].max * 50, 0));
    const T = EXAM_INFO.thresholds;
    const g = tot >= T.A_star ? "A*" : tot >= T.A ? "A" : tot >= T.B ? "B" : tot >= T.C ? "C" : tot >= T.D ? "D" : tot >= T.E ? "E" : "F/G";
    $("#tot").textContent = tot; $("#grd").textContent = g;
  };
  $$("#calc input").forEach(x => x.oninput = calc); calc();
  const R = EXAM_INFO.rubricQ2, R3 = EXAM_INFO.rubricQ3;
  const tbl = (rows) => `<table>${rows.map(r => `<tr><td style="white-space:nowrap"><b>${r[0]}</b></td><td class="small">${r[1]}</td></tr>`).join("")}</table>`;
  $("#rubric").innerHTML = `<div class="subtabs" id="rubTabs"><button class="on" data-r="q2">Q2 (12점)</button><button data-r="task">Q3 과제 (10)</button><button data-r="range">Q3 표현 범위 (10)</button><button data-r="acc">Q3 정확성 (8)</button></div><div id="rubBody">${tbl(R)}</div>`;
  $$("#rubTabs button").forEach(b => b.onclick = () => { $$("#rubTabs button").forEach(x => x.classList.toggle("on", x === b)); $("#rubBody").innerHTML = tbl(b.dataset.r === "q2" ? R : R3[b.dataset.r]); });
}

/* ---------- MODULE LIST ---------- */
function gScore(id) { return S.g[id] ? S.g[id].best : null; }
function modProgress(m) { const done = m.grammar.filter(g => (gScore(g.id) || 0) >= 80).length; return { done, total: m.grammar.length }; }
function renderModList() {
  $("#modList").innerHTML = MODULES.map(m => {
    const p = modProgress(m);
    return `<div class="card mod" onclick="go('module',{id:${m.id}})"><div class="em">${m.emoji}</div><span class="pill t">Módulo ${m.id}</span>
      <h3>${m.es}</h3><div class="mute small">${m.ko}</div><div class="small" style="margin-top:6px">${m.units.map(esc).join(" · ")}</div>
      <div class="prog"><i style="width:${p.done / p.total * 100}%"></i></div><div class="small mute">문법 ${p.done}/${p.total} 완료</div></div>`;
  }).join("");
}

/* ---------- MODULE PAGE ---------- */
const TABS = [["g", "📐 문법"], ["v", "🧺 어휘"], ["r", "📖 Reading"], ["l", "🎧 Listening"], ["w", "✍️ Writing"], ["s", "🎤 Speaking"]];
function renderModule(id, tab = "g") {
  const m = MODULES.find(x => x.id === id), E = EXAM[id];
  $("#modPage").innerHTML = `<div class="row" style="justify-content:space-between"><button class="btn ghost sm" onclick="go('modules')">← 모듈 목록</button>
    <div class="row">${id > 1 ? `<button class="btn ghost sm" onclick="go('module',{id:${id - 1}})">◀ 모듈 ${id - 1}</button>` : ""}${id < 5 ? `<button class="btn ghost sm" onclick="go('module',{id:${id + 1}})">모듈 ${id + 1} ▶</button>` : ""}</div></div>
    <h1 style="margin:14px 0 2px">${m.emoji} Módulo ${m.id} · ${m.es}</h1><div class="mute">${m.ko} — ${m.units.map(esc).join(" · ")}</div>
    <div class="subtabs" id="mtabs">${TABS.map(([k, l]) => `<button data-t="${k}" class="${k === tab ? "on" : ""}">${l}</button>`).join("")}</div><div id="mbody"></div>`;
  $$("#mtabs button").forEach(b => b.onclick = () => go("module", { id, tab: b.dataset.t }));
  const body = $("#mbody");
  if (tab === "g") {
    body.innerHTML = `<div class="grid" style="gap:8px">${m.grammar.map(g => { const s = gScore(g.id); return `<div class="gp" onclick="go('point','${g.id}')"><span class="id">${g.id}</span><div style="flex:1"><b>${g.es}</b> <span class="mute small">${g.en}</span><div class="small">${g.ko}</div></div><span class="sc" style="color:${s == null ? "var(--mute)" : s >= 80 ? "var(--green)" : "var(--amber)"}">${s == null ? "—" : (s >= 80 ? "✅ " : "") + s + "%"}</span></div>`; }).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn teal" onclick="mixQuiz(${id})">🎲 모듈 종합 테스트 (랜덤 15문항)</button></div>`;
  }
  if (tab === "v") {
    body.innerHTML = `<div class="row" style="margin-bottom:10px"><button class="btn ghost sm" id="hideK">🙈 뜻 가리기</button><button class="btn ghost sm" id="showK">👀 뜻 보기</button><span class="small mute">카드를 누르면 발음 + 뜻 보기</span></div>
      <div class="vocab">${m.vocab.map(([es, k], i) => `<div class="vc" data-i="${i}"><div class="es">${esc(es)}</div><div class="k">${esc(k)}</div></div>`).join("")}</div>`;
    $$(".vc").forEach(c => c.onclick = () => { c.classList.remove("hide"); say(m.vocab[c.dataset.i][0].split("/")[0]); });
    $("#hideK").onclick = () => $$(".vc").forEach(c => c.classList.add("hide")); $("#showK").onclick = () => $$(".vc").forEach(c => c.classList.remove("hide"));
  }
  if (tab === "r") renderReading(body, id, E.reading);
  if (tab === "l") renderListening(body, id, E.listening);
  if (tab === "w") renderWriting(body, id, E);
  if (tab === "s") renderSpeaking(body, id, E.speaking);
}

/* ---------- EXERCISE ENGINE ---------- */
function parseItem(s) {
  const type = s[0], body = s.slice(2);
  if (type === "C") return { type, body };
  if (type === "G") return { type, body };
  if (type === "T") { const [src, ans] = body.split(" => "); return { type, src, ans: ans.split(" | ") }; }
  if (type === "X") { const [ins, rest] = body.split(" :: "); const [src, ans] = rest.split(" => "); return { type, ins, src, ans: ans.split(" | ") }; }
}
function renderItem(it, i) {
  const p = parseItem(it);
  let h = `<div class="item" data-i="${i}"><span class="num">${i + 1}</span>`;
  if (p.type === "C") {
    h += `<div style="font-size:17px">${esc(p.body).replace(/\[([^\]]+)\]/g, (_, o) => `<span class="opt" data-ans="${esc(o.split("/").find(x => x.startsWith("*")).slice(1))}">${o.split("/").map(x => `<button>${x.replace(/^\*/, "")}</button>`).join("")}</span>`)}</div>`;
    h += `<div class="small mute">알맞은 것을 고르세요</div>`;
  } else if (p.type === "G") {
    h += `<div style="font-size:17px;line-height:2">${esc(p.body).replace(/\{([^}]+)\}/g, (_, a) => `<input class="gap" data-ans="${esc(a)}" size="${Math.max(6, a.split("|")[0].length + 1)}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</div>`;
  } else {
    h += p.type === "X" ? `<div class="small"><b>${esc(p.ins)}</b></div><div style="font-size:17px">${esc(p.src)}</div>` : `<div class="small"><b>🇬🇧 → 🇪🇸 스페인어로 옮기기</b></div><div style="font-size:17px">${esc(p.src)}</div>`;
    h += `<textarea class="tx" rows="2" autocapitalize="off" spellcheck="false" placeholder="스페인어로 쓰세요"></textarea>`;
  }
  return h + `<div class="fb"></div></div>`;
}
function bindItems(root) {
  $$(".opt", root).forEach(o => $$("button", o).forEach(b => b.onclick = () => { $$("button", o).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); }));
}
function checkItems(root, items) {
  let score = 0;
  $$(".item", root).forEach((el, i) => {
    const p = parseItem(items[i]); let ok = false, half = false, fb = "";
    if (p.type === "C") {
      const opts = $$(".opt", el); ok = opts.every(o => { const s = $("button.sel", o); return s && s.textContent === o.dataset.ans; });
      opts.forEach(o => $$("button", o).forEach(b => { b.classList.remove("right", "wrong"); if (b.textContent === o.dataset.ans) b.classList.add("right"); else if (b.classList.contains("sel")) b.classList.add("wrong"); }));
    } else if (p.type === "G") {
      const ins = $$("input.gap", el); let all = true, acc = false;
      ins.forEach(inp => {
        const answers = inp.dataset.ans.split("|"); const v = clean(inp.value);
        const r = answers.some(a => clean(a) === v), a2 = !r && answers.some(a => strip(clean(a)) === strip(v));
        inp.classList.toggle("ok", r); inp.classList.toggle("bad", !r);
        if (!r) { all = false; inp.title = "정답: " + answers[0]; if (a2) acc = true; }
      });
      ok = all; half = !all && acc;
      if (!ok) fb = `정답: <b>${ins.map(x => esc(x.dataset.ans.split("|")[0])).join(" / ")}</b>${acc ? " — <span style='color:var(--conn)'>악센트를 확인하세요!</span>" : ""}`;
    } else {
      const v = clean($("textarea", el).value);
      const exact = p.ans.some(a => clean(a) === v), noacc = !exact && p.ans.some(a => strip(clean(a)) === strip(v));
      ok = exact; half = noacc;
      if (!ok) {
        const sim = v ? Math.max(...p.ans.map(a => wordSim(v, clean(a)))) : 0;
        const uniq = [...new Set(p.ans)];
        fb = `${noacc ? "<span style='color:var(--conn)'>거의 정답! 악센트만 확인하세요.</span><br>" : v ? `모범답안과 단어 일치 ${sim}%<br>` : ""}<div class="model">📗 ${uniq.map(a => esc(a) + " " + spk(a)).join("<br>📗 ")}</div>
          ${v && !noacc ? `<div class="row" style="margin-top:6px"><span class="small mute">뜻이 같게 썼나요?</span><button class="btn ghost sm selfok">✔ 맞게 썼어요 (인정)</button></div>` : ""}`;
      } else fb = `<div class="model">📗 ${esc(p.ans[0])} ${spk(p.ans[0])}</div>`;
    }
    if (ok) score += 1; else if (half) score += .5;
    el.classList.toggle("ok", ok); el.classList.toggle("bad", !ok);
    $(".fb", el).innerHTML = (ok ? "✅ 정답! " : half ? "🟡 " : "❌ ") + fb;
    const so = $(".selfok", el); if (so) so.onclick = () => { el.classList.add("ok"); el.classList.remove("bad"); el.dataset.self = "1"; so.parentElement.innerHTML = "<span class='chip ok'>✔ 인정</span>"; root.dispatchEvent(new Event("rescore")); };
  });
  return score;
}
function wordSim(a, b) { const A = new Set(strip(a).split(" ")), B = strip(b).split(" "); let h = 0; B.forEach(w => A.has(w) && h++); return Math.round(h / B.length * 100); }

/* ---------- GRAMMAR POINT ---------- */
function renderPoint(id) {
  const g = ALLG.find(x => x.id === id); const m = MODULES.find(x => x.id === g.mod);
  const idx = ALLG.indexOf(g), prev = ALLG[idx - 1], next = ALLG[idx + 1];
  const order = shuffleKeep(g.q);
  $("#pointPage").innerHTML = `<div class="row" style="justify-content:space-between"><button class="btn ghost sm" onclick="go('module',{id:${m.id}})">← Módulo ${m.id}</button>
    <div class="row">${prev ? `<button class="btn ghost sm" onclick="go('point','${prev.id}')">◀ ${prev.id}</button>` : ""}${next ? `<button class="btn ghost sm" onclick="go('point','${next.id}')">${next.id} ▶</button>` : ""}</div></div>
    <div style="margin:14px 0 8px"><span class="pill t">Módulo ${m.id} · ${g.id}</span></div>
    <h1 style="margin:0">${g.es}</h1><div class="mute">${g.en} · <b>${g.ko}</b></div>
    <div class="exp" style="margin-top:14px">${g.exp}</div>
    <div class="secT" style="margin-top:22px"><h2>✏️ Practica</h2><span class="mute small">${g.q.length}문항 · 고르기 / 빈칸 / 바꿔 쓰기 / 영작</span></div>
    <div id="items">${order.map((q, i) => renderItem(q, i)).join("")}</div>
    <div class="card" style="position:sticky;bottom:10px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div><b id="scoreTxt">채점 전</b> <span class="small mute">${gScore(id) != null ? "· 최고 " + gScore(id) + "%" : ""}</span></div>
      <div class="row"><button class="btn ghost sm" id="retry">🔄 다시 풀기</button><button class="btn teal" id="check">✔ 채점하기</button>${next ? `<button class="btn ghost" onclick="go('point','${next.id}')">다음 ${next.id} →</button>` : ""}</div></div>`;
  const root = $("#items"); bindItems(root);
  const doScore = () => {
    let sc = checkItems(root, order);
    sc += $$(".item[data-self='1']", root).length; // self-accepted
    const pct = Math.round(Math.min(sc, order.length) / order.length * 100);
    $("#scoreTxt").innerHTML = `${pct}% <span class="small">(${Math.round(sc * 10) / 10}/${order.length})</span> ${pct >= 80 ? "🎉" : ""}`;
    const o = S.g[id] || { best: 0, tries: 0 }; o.best = Math.max(o.best, pct); o.tries++; o.last = Date.now(); S.g[id] = o; save();
  };
  $("#check").onclick = doScore;
  root.addEventListener("rescore", () => { const o = S.g[id]; const n = $$(".item.ok", root).length; const pct = Math.round(n / order.length * 100); $("#scoreTxt").innerHTML = `${pct}% <span class="small">(${n}/${order.length})</span>`; if (o) { o.best = Math.max(o.best, pct); save(); } });
  $("#retry").onclick = () => renderPoint(id);
}
function shuffleKeep(a) { return a.slice(); }
function mixQuiz(mid) {
  const m = MODULES.find(x => x.id === mid);
  const pool = m.grammar.flatMap(g => g.q.map(q => ({ q, g: g.id })));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, 15);
  $("#mbody").innerHTML = `<div class="card"><b>🎲 Módulo ${mid} 종합 테스트</b> <span class="small mute">— 여러 문법 포인트가 섞여 나와요. 틀린 문제의 문법 번호를 눌러 복습!</span></div>
    <div id="items">${pick.map((p, i) => renderItem(p.q, i).replace('<span class="num">', `<span class="num" title="${p.g}">${p.g} · `)).join("")}</div>
    <div class="row" style="margin-top:12px"><button class="btn teal" id="mixCheck">✔ 채점</button><button class="btn ghost" onclick="mixQuiz(${mid})">🎲 새 문제</button><b id="mixScore"></b></div>`;
  const root = $("#items"); bindItems(root);
  $("#mixCheck").onclick = () => { const sc = checkItems(root, pick.map(p => p.q)); $("#mixScore").textContent = `${Math.round(sc / pick.length * 100)}%`; const o = S.ex["mix" + mid] || {}; o.best = Math.max(o.best || 0, Math.round(sc / pick.length * 100)); S.ex["mix" + mid] = o; save(); };
}
window.mixQuiz = mixQuiz;

/* ---------- READING ---------- */
function renderReading(body, id, R) {
  body.innerHTML = `<div class="grid g2" style="align-items:start">
    <div class="card"><span class="pill b">Paper 2 형식</span><h2 style="margin:8px 0">${esc(R.title)}</h2><div class="text">${R.text.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <button class="btn ghost sm" onclick='say(${JSON.stringify(R.text.join(" ")).replace(/'/g, "&#39;")})'>🔊 지문 듣기</button></div>
    <div class="card"><b>Lee el texto. Contesta a las preguntas en español.</b><p class="small mute">객관식은 고르고, 주관식은 <b>스페인어로 짧게</b> (완전한 문장 필요 없음 — 실제 시험도 핵심 정보만 맞으면 점수)</p>
      <div id="rq">${R.qs.map((q, i) => `<div class="item" data-i="${i}"><span class="num">${i + 1}</span><div><b>${esc(q.q)}</b></div>
        ${q.t === "mc" ? `<div class="mc">${q.o.map((o, j) => `<button data-j="${j}">${"ABCD"[j]}. ${esc(o)}</button>`).join("")}</div>` : `<textarea class="tx" rows="1" placeholder="스페인어로 답하기"></textarea>`}<div class="fb"></div></div>`).join("")}</div>
      <div class="row"><button class="btn teal" id="rCheck">✔ 채점</button><b id="rScore"></b></div></div></div>`;
  $$("#rq .mc").forEach(mc => $$("button", mc).forEach(b => b.onclick = () => { $$("button", mc).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); }));
  $("#rCheck").onclick = () => {
    let sc = 0;
    $$("#rq .item").forEach((el, i) => {
      const q = R.qs[i]; let ok;
      if (q.t === "mc") { const s = $(".mc button.sel", el); ok = s && +s.dataset.j === q.a; $$(".mc button", el).forEach(b => { b.classList.toggle("right", +b.dataset.j === q.a); b.classList.toggle("wrong", b.classList.contains("sel") && +b.dataset.j !== q.a); }); $(".fb", el).innerHTML = ok ? "✅" : `❌ 정답: ${"ABCD"[q.a]}`; }
      else { const v = strip($("textarea", el).value.toLowerCase()); ok = v.length > 1 && q.k.some(k => v.includes(strip(k))); $(".fb", el).innerHTML = (ok ? "✅ " : "❌ ") + `<div class="model">예시 답: ${esc(q.model)}</div>`; }
      el.classList.toggle("ok", !!ok); el.classList.toggle("bad", !ok); if (ok) sc++;
    });
    $("#rScore").textContent = `${sc} / ${R.qs.length}`; S.ex["r" + id] = { best: Math.max((S.ex["r" + id] || {}).best || 0, sc), of: R.qs.length }; save();
  };
}

/* ---------- LISTENING ---------- */
function renderListening(body, id, L) {
  let plays = 0;
  body.innerHTML = `<div class="card"><span class="pill b">Paper 1 형식</span><h2 style="margin:8px 0">${esc(L.title)}</h2><p>${esc(L.intro)}</p>
    <div class="row"><button class="btn teal" id="play">▶ 듣기 (<span id="pc">0</span>/2)</button><button class="btn ghost sm" id="stopL">⏹ 정지</button><button class="btn ghost sm" id="script">📜 대본 보기 (채점 후 추천)</button></div>
    <div id="scr" style="display:none;margin-top:12px" class="exp">${L.lines.map(([g, t]) => `<div><b>${g === "F" ? "👩" : "👨"}</b> ${esc(t)}</div>`).join("")}</div></div>
    <div class="card" style="margin-top:14px"><b>Para cada pregunta, elige la respuesta correcta (A–D).</b><div id="lq">${L.qs.map((q, i) => `<div class="item"><span class="num">${i + 1}</span><b>${esc(q.q)}</b><div class="mc">${q.o.map((o, j) => `<button data-j="${j}">${"ABCD"[j]}. ${esc(o)}</button>`).join("")}</div><div class="fb"></div></div>`).join("")}</div>
    <div class="row"><button class="btn teal" id="lCheck">✔ 채점</button><b id="lScore"></b></div></div>`;
  let stop = false;
  const playAll = () => {
    stop = false; let k = 0; plays++; $("#pc").textContent = plays; if (plays > 2) toast("실제 시험은 두 번만 들을 수 있어요!");
    const nx = () => { if (stop || k >= L.lines.length) return; const [g, t] = L.lines[k++]; say(t, () => setTimeout(nx, 450), g); };
    nx();
  };
  $("#play").onclick = playAll; $("#stopL").onclick = () => { stop = true; speechSynthesis.cancel(); };
  $("#script").onclick = () => { const s = $("#scr"); s.style.display = s.style.display === "none" ? "" : "none"; };
  $$("#lq .mc").forEach(mc => $$("button", mc).forEach(b => b.onclick = () => { $$("button", mc).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); }));
  $("#lCheck").onclick = () => {
    let sc = 0; $$("#lq .item").forEach((el, i) => { const q = L.qs[i], s = $(".mc button.sel", el), ok = s && +s.dataset.j === q.a; if (ok) sc++; $$(".mc button", el).forEach(b => { b.classList.toggle("right", +b.dataset.j === q.a); b.classList.toggle("wrong", b.classList.contains("sel") && +b.dataset.j !== q.a); }); el.classList.toggle("ok", !!ok); el.classList.toggle("bad", !ok); $(".fb", el).textContent = ok ? "✅" : `❌ 정답 ${"ABCD"[q.a]}`; });
    $("#lScore").textContent = `${sc} / ${L.qs.length}`; S.ex["l" + id] = { best: Math.max((S.ex["l" + id] || {}).best || 0, sc), of: L.qs.length }; save();
  };
}

/* ---------- WRITING ---------- */
function renderWriting(body, id, E) {
  const F = E.form;
  body.innerHTML = `
  <div class="card"><span class="pill b">Paper 4 · Pregunta 1 (5점)</span><h3 style="margin:8px 0 2px">${esc(F.title)}</h3><p class="small">${esc(F.intro)}</p>
    <table>${F.fields.map((f, i) => `<tr><td>${esc(f[0])}</td><td><input class="gap" style="text-align:left;width:100%" data-i="${i}" placeholder="스페인어로"></td></tr>`).join("")}</table>
    <div class="row" style="margin-top:8px"><button class="btn ghost sm" id="q1ex">💡 예시 답 보기</button><span class="small mute">한두 단어면 충분해요. 스페인어이고 의미만 맞으면 1점씩!</span></div><div id="q1out"></div></div>
  ${wTask("w2", "Pregunta 2 (12점)", E.w2.title, null, E.w2.bullets, [80, 90], E.w2.model)}
  <div class="card" style="margin-top:14px"><span class="pill b">Paper 4 · Pregunta 3 (28점)</span> <b>Elige una de estas preguntas: 3(a) o 3(b). Escribe 130–140 palabras.</b>
    <div class="subtabs" id="w3tabs"><button class="on" data-k="0">3(a) ${esc(E.w3[0].title)}</button><button data-k="1">3(b) ${esc(E.w3[1].title)}</button></div><div id="w3body"></div></div>`;
  $("#q1ex").onclick = () => $("#q1out").innerHTML = `<div class="model small">${F.fields.map(f => `<b>${esc(f[0])}</b>: ${esc(f[1])}`).join("<br>")}</div>`;
  bindTask(id, "w2", [80, 90]);
  const w3 = k => { const t = E.w3[k]; $("#w3body").innerHTML = wTask("w3" + k, "", t.title, t.context, t.bullets, [130, 140], t.model, true); bindTask(id, "w3" + k, [130, 140]); };
  $$("#w3tabs button").forEach(b => b.onclick = () => { $$("#w3tabs button").forEach(x => x.classList.toggle("on", x === b)); w3(+b.dataset.k); });
  w3(0);
}
function wTask(key, label, title, ctx, bullets, range, model, inner) {
  return `<div class="${inner ? "" : "card"}" style="${inner ? "" : "margin-top:14px"}">${label ? `<span class="pill b">Paper 4 · ${label}</span>` : ""}
    <h3 style="margin:8px 0 2px">${esc(title)}</h3>${ctx ? `<p style="margin:2px 0">${esc(ctx)}</p>` : ""}
    <ul class="bul" id="${key}-bul">${bullets.map((b, i) => `<li><label><input type="checkbox" data-i="${i}"> ${esc(b)}</label></li>`).join("")}</ul>
    <p class="small mute" style="margin:6px 0">Escribe ${range[0]}–${range[1]} palabras en español. — 다 쓴 질문은 체크! (모든 질문에 답해야 고득점)</p>
    <div class="grid g2" style="align-items:start"><div><textarea class="tx" id="${key}-tx" rows="10" spellcheck="false" placeholder="여기에 스페인어로 쓰세요… (자동 저장)"></textarea>
      <div class="row" style="margin-top:6px"><button class="btn ghost sm" id="${key}-hl">🎨 시제·연결어 표시</button>${model ? `<button class="btn ghost sm" id="${key}-model">📗 모범 답안</button>` : ""}<button class="btn ghost sm" id="${key}-clr">지우기</button></div>
      <div id="${key}-hlout" class="exp" style="display:none;margin-top:8px"></div><div id="${key}-mout" style="display:none;margin-top:8px"></div></div>
      <div class="card" style="box-shadow:none;background:#fbf9f4" id="${key}-an"></div></div></div>`;
}
function bindTask(mid, key, range) {
  const tx = $("#" + key + "-tx"), an = $("#" + key + "-an"); const sk = mid + key;
  tx.value = (S.w[sk] || {}).text || "";
  const bul = $$("#" + key + "-bul input"); const st = (S.w[sk] || {}).bul || [];
  bul.forEach((b, i) => { b.checked = !!st[i]; b.closest("li").classList.toggle("done", b.checked); b.onchange = () => { b.closest("li").classList.toggle("done", b.checked); store(); }; });
  const store = () => { S.w[sk] = { text: tx.value, bul: bul.map(b => b.checked), n: analyzeText(tx.value).n, t: Date.now() }; save(); };
  const upd = () => { const a = analyzeText(tx.value); an.innerHTML = analysisHTML(a, range) + `<div class="small" style="margin-top:8px">질문 체크: <b>${bul.filter(b => b.checked).length}/${bul.length}</b></div>`; store(); };
  tx.oninput = upd; upd();
  $("#" + key + "-hl").onclick = () => { const o = $("#" + key + "-hlout"); o.style.display = o.style.display === "none" ? "" : "none"; o.innerHTML = hlText(tx.value) + `<div class="small" style="margin-top:6px"><span class="hl-past">과거</span> · <span class="hl-fut">미래·조건</span> · <span class="hl-conn">연결어</span></div>`; };
  const mb = $("#" + key + "-model"); if (mb) mb.onclick = () => {
    const o = $("#" + key + "-mout"); const E = EXAM[mid]; const model = key === "w2" ? E.w2.model : E.w3[+key.slice(2)].model;
    o.style.display = o.style.display === "none" ? "" : "none";
    const a = analyzeText(model);
    o.innerHTML = `<div class="model">${hlText(model)}<div class="row" style="margin-top:6px">${spk(model)}<span class="small mute">${a.n}단어 · 직접 쓴 뒤에 비교해 보세요</span></div></div>`;
  };
  $("#" + key + "-clr").onclick = () => { if (confirm("작성한 글을 지울까요?")) { tx.value = ""; upd(); } };
}

/* ---------- SPEAKING ---------- */
function renderSpeaking(body, id, SP) {
  body.innerHTML = `<div class="card"><span class="pill b">Paper 3 형식 · Topic conversation</span><h2 style="margin:8px 0">${esc(SP.topic)}</h2>
    <p class="small mute">질문 패턴: 1·2 현재(간단한 정보) → 3 의견+이유 → 4 <b>과거</b> → 5 <b>미래·조건</b>. 🔊로 질문을 듣고 🎙️로 답하세요. 대체 질문(↪)을 자주 쓰면 Communication 점수가 내려가요.</p></div>
    ${SP.qs.map((q, i) => `<div class="item" style="margin-top:14px"><span class="num">${i + 1}</span>
      <div class="row" style="justify-content:space-between"><div style="font-size:18px"><b>${esc(q.q)}</b> ${spk(q.q)}</div><span class="pill ${["", "", "a", "r", "t"][i] ? ["", "", "a", "r", "t"][i] : ""}">${["➡️ 현재", "➡️ 현재", "💭 의견+porque", "⏳ 과거", "🔮 미래·조건"][i]}</span></div>
      ${q.alt ? `<div class="small mute">↪ 대체 질문: ${esc(q.alt)} ${spk(q.alt)}</div>` : ""}
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start;margin-top:8px"><button class="mic" data-i="${i}">🎙️</button><textarea class="tx" data-i="${i}" rows="2" placeholder="말하거나 입력하세요"></textarea></div>
      <div class="row" style="margin-top:6px"><button class="btn ghost sm sm-an" data-i="${i}">🔍 분석</button><button class="btn ghost sm sm-mod" data-i="${i}">📗 모범 답</button></div><div class="fb" data-i="${i}"></div></div>`).join("")}`;
  $$(".mic", body).forEach(b => b.onclick = () => {
    if (recOn) return stopRec(); const i = b.dataset.i, t = $(`textarea[data-i="${i}"]`, body), pre = t.value ? t.value + " " : "";
    say(SP.qs[i].q, () => startRec((f, it) => t.value = pre + f + it, on => { b.classList.toggle("on", on); b.textContent = on ? "⏹" : "🎙️"; }));
  });
  $$(".sm-an", body).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, a = analyzeText($(`textarea[data-i="${i}"]`, body).value); const need = [null, null, "porque", "past", "fut"][i];
    const ch = [];
    ch.push(`<span class="chip ${a.n >= (i < 2 ? 3 : 10) ? "ok" : "no"}">${a.n}단어</span>`);
    if (need === "porque") ch.push(`<span class="chip ${/porque|ya que/i.test($(`textarea[data-i="${i}"]`, body).value) ? "ok" : "no"}">porque</span>`);
    if (need === "past") ch.push(`<span class="chip ${a.found["⏳ 단순과거"] || a.found["🕰 불완료과거"] ? "ok" : "no"}">⏳ 과거</span>`);
    if (need === "fut") ch.push(`<span class="chip ${a.found["🔮 미래"] || a.found["💭 조건법"] || a.found["🔜 ir a + 원형"] ? "ok" : "no"}">🔮 미래/조건</span>`);
    ch.push(`<span class="chip ${a.conn.length ? "ok" : "info"}">연결어 ${a.conn.length}</span>`);
    $(`.fb[data-i="${i}"]`, body).innerHTML = `<div class="chips">${ch.join("")}</div>`;
  });
  $$(".sm-mod", body).forEach(b => b.onclick = () => { const i = +b.dataset.i, m = SP.qs[i].model; $(`.fb[data-i="${i}"]`, body).innerHTML += `<div class="model">${hlText(m)} ${spk(m)}</div>`; });
}

/* ---------- VERBS ---------- */
let verbMode = "table";
function renderVerbs() {
  const sel = $("#verbSel");
  if (!sel.options.length) {
    sel.innerHTML = Object.keys(V).map(v => `<option value="${v}">${v} — ${V[v].ko}</option>`).join("");
    sel.onchange = drawVerb;
    $$("#verbMode button").forEach(b => b.onclick = () => { verbMode = b.dataset.m; $$("#verbMode button").forEach(x => x.classList.toggle("on", x === b)); drawVerb(); });
  }
  drawVerb();
}
function drawVerb() {
  const v = $("#verbSel").value, R = conjugate(v), out = $("#verbOut");
  if (verbMode === "drill") return verbDrill();
  const quiz = verbMode === "quiz";
  const cell = (f, key) => quiz && Math.random() < .35 ? `<input class="gap" data-a="${esc(f)}" style="width:100%;text-align:left">` : `<span style="cursor:pointer" onclick='say(${JSON.stringify(f.replace(/\s\(.*\)/, ""))})'>${esc(f)}</span>`;
  out.innerHTML = `<div class="row small" style="margin-bottom:8px"><span class="pill">현재분사: <b>${R.ger}</b></span><span class="pill">과거분사: <b>${R.pp}</b></span>
    <span class="pill t">명령 tú: <b>${R.imp.tu}</b> / ${R.imp.notu}</span><span class="pill t">vosotros: <b>${R.imp.vos}</b> / ${R.imp.novos}</span></div>
    <table class="conj"><tr><th></th>${TENSES.slice(0, 5).map(t => `<th>${t[1]}<div class="small mute">${t[2]}</div></th>`).join("")}</tr>
    ${PERS.map((p, i) => `<tr><td>${p}</td>${TENSES.slice(0, 5).map(t => `<td>${cell(R[t[0]][i])}</td>`).join("")}</tr>`).join("")}</table>
    <table class="conj" style="margin-top:14px"><tr><th></th>${TENSES.slice(5).map(t => `<th>${t[1]}<div class="small mute">${t[2]}</div></th>`).join("")}</tr>
    ${PERS.map((p, i) => `<tr><td>${p}</td>${TENSES.slice(5).map(t => `<td>${cell(R[t[0]][i])}</td>`).join("")}</tr>`).join("")}</table>
    ${quiz ? `<div class="row" style="margin-top:10px"><button class="btn teal sm" id="vqCheck">✔ 채점</button><button class="btn ghost sm" onclick="drawVerb()">🔄 새 빈칸</button><b id="vqS"></b></div>` : `<p class="small mute">형태를 누르면 발음을 들을 수 있어요.</p>`}`;
  if (quiz) $("#vqCheck").onclick = () => { const ins = $$("#verbOut input.gap"); let ok = 0; ins.forEach(i => { const r = clean(i.value) === clean(i.dataset.a); i.classList.toggle("ok", r); i.classList.toggle("bad", !r); if (r) ok++; else i.title = i.dataset.a; if (!r) i.value = i.value + " → " + i.dataset.a; }); $("#vqS").textContent = `${ok}/${ins.length}`; };
}
window.drawVerb = drawVerb;
function verbDrill() {
  const out = $("#verbOut"); const keys = Object.keys(V); let sc = 0, n = 0;
  const next = () => {
    const v = keys[Math.floor(Math.random() * keys.length)], t = TENSES[Math.floor(Math.random() * 9)], p = Math.floor(Math.random() * 6);
    const R = conjugate(v), ans = R[t[0]][p];
    out.innerHTML = `<div class="card" style="box-shadow:none;text-align:center"><div class="small mute">점수 ${sc}/${n}</div>
      <div style="font-size:26px;margin:10px 0"><b>${v}</b> <span class="mute small">(${V[v].ko})</span></div><div><span class="pill t">${t[1]} · ${t[2]}</span> <span class="pill a">${PERS[p]}</span></div>
      <input class="gap" id="dIn" style="font-size:24px;width:280px;margin:16px 0" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="dFb" style="min-height:28px"></div>
      <button class="btn teal" id="dGo">확인 (Enter)</button></div>`;
    const inp = $("#dIn"); inp.focus();
    const go2 = () => { if (inp.dataset.done) return next(); n++; const r = clean(inp.value) === clean(ans); if (r) sc++; inp.classList.add(r ? "ok" : "bad"); $("#dFb").innerHTML = r ? "✅ ¡Muy bien!" : `❌ 정답: <b>${esc(ans)}</b>`; say(ans.replace(/\s\(.*\)/, "")); inp.dataset.done = 1; $("#dGo").textContent = "다음 →"; };
    $("#dGo").onclick = go2; inp.onkeydown = e => e.key === "Enter" && go2();
  };
  next();
}

/* ---------- LAB ---------- */
function renderLab() {
  if ($("#labBox").dataset.ok) return;
  $("#labBox").dataset.ok = 1;
  const prompts = MODULES.flatMap(m => [EXAM[m.id].w2, ...EXAM[m.id].w3].map((t, k) => ({ m: m.id, k, t, range: k === 0 ? [80, 90] : [130, 140] })));
  $("#labBox").innerHTML = `<div class="row"><select id="labSel" style="font:inherit;padding:6px 10px;border-radius:10px;border:1px solid var(--line);max-width:100%">
      <option value="-1">✍️ 자유 작문 (주제 없이)</option>${prompts.map((p, i) => `<option value="${i}">M${p.m} · ${p.k === 0 ? "Q2" : "Q3"} · ${esc(p.t.title)}</option>`).join("")}</select></div>
    <div id="labPrompt" style="margin-top:10px"></div>
    <div class="grid g2" style="align-items:start;margin-top:10px"><div><textarea class="tx" id="labTx" rows="14" spellcheck="false" placeholder="스페인어 글을 쓰거나 붙여 넣으세요 — 시제, 복합 구조, 연결어, 의견 표현을 분석해 Range 점수 올리는 법을 알려줘요."></textarea>
    <div class="row" style="margin-top:6px"><button class="btn ghost sm" id="labHl">🎨 표시</button></div><div id="labHlOut" class="exp" style="display:none;margin-top:8px"></div></div>
    <div class="card" style="box-shadow:none;background:#fbf9f4" id="labAn"></div></div>`;
  let range = null;
  const tx = $("#labTx"); tx.value = S.lab || "";
  const upd = () => { S.lab = tx.value; save(); $("#labAn").innerHTML = analysisHTML(analyzeText(tx.value), range); };
  tx.oninput = upd;
  $("#labSel").onchange = e => { const i = +e.target.value; if (i < 0) { range = null; $("#labPrompt").innerHTML = ""; } else { const p = prompts[i]; range = p.range; $("#labPrompt").innerHTML = `<div class="exp"><b>${esc(p.t.title)}</b>${p.t.context ? " — " + esc(p.t.context) : ""}<ul class="bul">${p.t.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul><span class="small mute">${range[0]}–${range[1]} palabras</span></div>`; } upd(); };
  $("#labHl").onclick = () => { const o = $("#labHlOut"); o.style.display = o.style.display === "none" ? "" : "none"; o.innerHTML = hlText(tx.value); };
  upd();
}

/* ---------- PROGRESS ---------- */
function renderProgress() {
  const done = ALLG.filter(g => (gScore(g.id) || 0) >= 80).length, tried = ALLG.filter(g => gScore(g.id) != null).length;
  $("#progBox").innerHTML = `<div class="grid g3"><div><b>📐 문법 포인트</b> ${done}/${ALLG.length} 완료 (시도 ${tried})<div class="prog"><i style="width:${done / ALLG.length * 100}%"></i></div></div>
    <div><b>📖 Reading</b> ${MODULES.filter(m => S.ex["r" + m.id]).length}/5 · <b>🎧 Listening</b> ${MODULES.filter(m => S.ex["l" + m.id]).length}/5</div>
    <div><b>✍️ 작성한 글</b> ${Object.values(S.w).filter(w => w.n > 20).length}편</div></div>
    ${MODULES.map(m => `<h3 style="margin:20px 0 6px">${m.emoji} Módulo ${m.id} · ${m.es}</h3><div class="row">${m.grammar.map(g => { const s = gScore(g.id); return `<button class="btn sm ${s == null ? "ghost" : ""}" style="${s != null ? `background:${s >= 80 ? "var(--green)" : "var(--amber)"};border-color:transparent;color:${s >= 80 ? "#fff" : "var(--ink)"}` : ""}" onclick="go('point','${g.id}')" title="${esc(g.es)}">${g.id}${s != null ? " · " + s + "%" : ""}</button>`; }).join("")}</div>
      <div class="small mute" style="margin-top:6px">Reading ${S.ex["r" + m.id] ? S.ex["r" + m.id].best + "/" + S.ex["r" + m.id].of : "—"} · Listening ${S.ex["l" + m.id] ? S.ex["l" + m.id].best + "/" + S.ex["l" + m.id].of : "—"} · 종합테스트 ${S.ex["mix" + m.id] ? S.ex["mix" + m.id].best + "%" : "—"}</div>`).join("")}
    <div class="row" style="margin-top:18px"><button class="btn ghost sm" onclick="if(confirm('모든 진도를 지울까요?')){localStorage.removeItem('${KEY}');location.reload()}">진도 초기화</button></div>`;
}

/* ---------- boot ---------- */
$$("#tabs button").forEach(b => b.onclick = () => go(b.dataset.v));
$("#voiceSel").onchange = e => { S.set.voice = e.target.value; save(); say("Hola, ¿qué tal?"); };
$("#rate").value = S.set.rate; $("#rate").oninput = e => { S.set.rate = +e.target.value; save(); };
renderHome();
function route() {
  const h = location.hash.slice(1);
  let m;
  if ((m = h.match(/^m(\d)(?:-(\w))?$/))) return go("module", { id: +m[1], tab: m[2] || "g" });
  if ((m = h.match(/^g(\d[A-L])$/))) return go("point", m[1]);
  go(["home", "modules", "verbs", "lab", "progress"].includes(h) ? h : "home");
}
window.addEventListener("hashchange", route);
route();
