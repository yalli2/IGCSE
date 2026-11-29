// 동사 변화 생성기 (규칙 + 불규칙 데이터)
const PERS = ["yo", "tú", "él/ella/Ud.", "nosotros/as", "vosotros/as", "ellos/ellas/Uds."];
const V = {
  // type: ie | ue | i | uj(jugar) ; yo: 현재 yo형 ; pret: 강변화 어간 ; fut: 미래 어간 ; pp: 과거분사 ; imp: tú 명령 ; ger: 현재분사
  hablar:{ko:"말하다"}, estudiar:{ko:"공부하다"}, trabajar:{ko:"일하다"}, escuchar:{ko:"듣다"}, viajar:{ko:"여행하다"}, comprar:{ko:"사다"}, visitar:{ko:"방문하다"}, ayudar:{ko:"돕다"}, llevar:{ko:"입다·가져가다"}, reciclar:{ko:"재활용하다"},
  comer:{ko:"먹다"}, beber:{ko:"마시다"}, aprender:{ko:"배우다"}, comprender:{ko:"이해하다"}, vender:{ko:"팔다"},
  vivir:{ko:"살다"}, escribir:{ko:"쓰다", pp:"escrito"}, compartir:{ko:"공유하다"}, subir:{ko:"오르다"}, abrir:{ko:"열다", pp:"abierto"},
  levantarse:{ko:"일어나다"}, ducharse:{ko:"샤워하다"}, llamarse:{ko:"이름이 ~이다"},
  acostarse:{ko:"잠자리에 들다", type:"ue"}, despertarse:{ko:"잠에서 깨다", type:"ie"}, vestirse:{ko:"옷을 입다", type:"i"},
  jugar:{ko:"놀다·경기하다", type:"uj"}, llegar:{ko:"도착하다"}, tocar:{ko:"연주하다·만지다"}, buscar:{ko:"찾다"}, sacar:{ko:"꺼내다·받다"}, empezar:{ko:"시작하다", type:"ie"}, practicar:{ko:"연습하다"}, pagar:{ko:"지불하다"},
  querer:{ko:"원하다", type:"ie", pret:"quis", fut:"querr"}, preferir:{ko:"선호하다", type:"ie"}, pensar:{ko:"생각하다", type:"ie"}, entender:{ko:"이해하다", type:"ie"}, cerrar:{ko:"닫다", type:"ie"},
  poder:{ko:"할 수 있다", type:"ue", pret:"pud", fut:"podr", ger:"pudiendo"}, dormir:{ko:"자다", type:"ue"}, volver:{ko:"돌아오다", type:"ue", pp:"vuelto"}, costar:{ko:"값이 ~이다", type:"ue"}, encontrar:{ko:"찾다·발견하다", type:"ue"}, soler:{ko:"보통 ~하다", type:"ue"}, llover:{ko:"비가 오다", type:"ue"},
  pedir:{ko:"주문하다·요청하다", type:"i"}, repetir:{ko:"반복하다", type:"i"}, servir:{ko:"제공하다", type:"i"},
  tener:{ko:"가지다", type:"ie", yo:"tengo", pret:"tuv", fut:"tendr", imp:"ten"},
  venir:{ko:"오다", type:"ie", yo:"vengo", pret:"vin", fut:"vendr", imp:"ven", ger:"viniendo"},
  decir:{ko:"말하다", type:"i", yo:"digo", pret:"dij", fut:"dir", pp:"dicho", imp:"di"},
  hacer:{ko:"하다·만들다", yo:"hago", pret:"hic", fut:"har", pp:"hecho", imp:"haz"},
  poner:{ko:"놓다", yo:"pongo", pret:"pus", fut:"pondr", pp:"puesto", imp:"pon"},
  salir:{ko:"나가다", yo:"salgo", fut:"saldr", imp:"sal"},
  traer:{ko:"가져오다", yo:"traigo", pret:"traj", ger:"trayendo", pp:"traído"},
  conocer:{ko:"알다(사람·장소)", yo:"conozco"}, conducir:{ko:"운전하다", yo:"conduzco", pret:"conduj"},
  saber:{ko:"알다", yo:"sé", pret:"sup", fut:"sabr", subj:"sep"},
  leer:{ko:"읽다", y:true}, oír:{ko:"듣다"},
  ver:{ko:"보다"}, dar:{ko:"주다"}, estar:{ko:"(상태·위치) ~이다"}, ser:{ko:"~이다"}, ir:{ko:"가다"}, haber:{ko:"(조동사) / hay"}
};
const FULL = { // 완전히 불규칙한 시제 덮어쓰기
  ser:{ pres:["soy","eres","es","somos","sois","son"], pret:["fui","fuiste","fue","fuimos","fuisteis","fueron"], impf:["era","eras","era","éramos","erais","eran"], subj:["sea","seas","sea","seamos","seáis","sean"], imp:["sé","sed"], ger:"siendo", pp:"sido" },
  ir:{ pres:["voy","vas","va","vamos","vais","van"], pret:["fui","fuiste","fue","fuimos","fuisteis","fueron"], impf:["iba","ibas","iba","íbamos","ibais","iban"], subj:["vaya","vayas","vaya","vayamos","vayáis","vayan"], imp:["ve","id"], ger:"yendo", pp:"ido" },
  estar:{ pres:["estoy","estás","está","estamos","estáis","están"], pret:["estuve","estuviste","estuvo","estuvimos","estuvisteis","estuvieron"], subj:["esté","estés","esté","estemos","estéis","estén"], imp:["está","estad"] },
  haber:{ pres:["he","has","ha (hay)","hemos","habéis","han"], pret:["hube","hubiste","hubo","hubimos","hubisteis","hubieron"], subj:["haya","hayas","haya","hayamos","hayáis","hayan"], fut:"habr", imp:["he","habed"] },
  dar:{ pres:["doy","das","da","damos","dais","dan"], pret:["di","diste","dio","dimos","disteis","dieron"], subj:["dé","des","dé","demos","deis","den"] },
  ver:{ pres:["veo","ves","ve","vemos","veis","ven"], pret:["vi","viste","vio","vimos","visteis","vieron"], impf:["veía","veías","veía","veíamos","veíais","veían"], subj:["vea","veas","vea","veamos","veáis","vean"], pp:"visto" },
  oír:{ pres:["oigo","oyes","oye","oímos","oís","oyen"], pret:["oí","oíste","oyó","oímos","oísteis","oyeron"], subj:["oiga","oigas","oiga","oigamos","oigáis","oigan"], ger:"oyendo", pp:"oído", fut:"oir", imp:["oye","oíd"] },
  leer:{ pret:["leí","leíste","leyó","leímos","leísteis","leyeron"], ger:"leyendo", pp:"leído" },
  hacer:{ pret:["hice","hiciste","hizo","hicimos","hicisteis","hicieron"] },
  decir:{ pret:["dije","dijiste","dijo","dijimos","dijisteis","dijeron"] }
};
const TENSES = [
  ["pres", "Presente", "현재"], ["pret", "Pretérito indefinido", "단순과거"], ["impf", "Pretérito imperfecto", "불완료과거"],
  ["perf", "Pretérito perfecto", "현재완료"], ["plus", "Pluscuamperfecto", "과거완료"], ["fut", "Futuro", "미래"], ["cond", "Condicional", "조건"],
  ["subj", "Presente de subjuntivo", "접속법 현재"], ["isubj", "Imperfecto de subjuntivo", "접속법 과거"], ["prog", "Presente continuo", "현재진행"]
];
function stemChange(stem, type, mode) {
  // mode 'strong' = e→ie/o→ue ; 'weak' = e→i / o→u (for -ir)
  const idx = (s, vowels) => { for (let i = s.length - 1; i >= 0; i--) if (vowels.includes(s[i])) return i; return -1; };
  if (type === "uj") { const i = stem.lastIndexOf("u"); return mode === "strong" ? stem.slice(0, i) + "ue" + stem.slice(i + 1) : stem; }
  const target = (type === "ue") ? "o" : "e";
  // find the last target vowel before final consonants
  let i = stem.lastIndexOf(target);
  if (i < 0) return stem;
  let rep;
  if (mode === "strong") rep = type === "ie" ? "ie" : type === "ue" ? "ue" : "i";
  else rep = target === "e" ? "i" : "u";
  return stem.slice(0, i) + rep + stem.slice(i + 1);
}
function conjugate(inf) {
  const refl = inf.endsWith("se");
  const base = refl ? inf.slice(0, -2) : inf;
  const d = V[inf] || {};
  const F = FULL[base] || {};
  const end = base.slice(-2) === "ír" ? "ir" : base.slice(-2);
  const stem = base.slice(0, -2);
  const type = d.type;
  const isIR = end === "ir";
  const R = {};
  const E = { ar: { pres: ["o","as","a","amos","áis","an"], pret: ["é","aste","ó","amos","asteis","aron"], impf: ["aba","abas","aba","ábamos","abais","aban"], subj: ["e","es","e","emos","éis","en"] },
              er: { pres: ["o","es","e","emos","éis","en"], pret: ["í","iste","ió","imos","isteis","ieron"], impf: ["ía","ías","ía","íamos","íais","ían"], subj: ["a","as","a","amos","áis","an"] },
              ir: { pres: ["o","es","e","imos","ís","en"], pret: ["í","iste","ió","imos","isteis","ieron"], impf: ["ía","ías","ía","íamos","íais","ían"], subj: ["a","as","a","amos","áis","an"] } }[end];
  // present
  R.pres = F.pres || E.pres.map((e, i) => {
    let s = stem;
    if (type && [0, 1, 2, 5].includes(i)) s = stemChange(stem, type, "strong");
    if (i === 0 && d.yo) return d.yo;
    return s + e;
  });
  // preterite
  if (F.pret) R.pret = F.pret;
  else if (d.pret) {
    const j = d.pret.endsWith("j");
    R.pret = ["e", "iste", "o", "imos", "isteis", j ? "eron" : "ieron"].map(e => d.pret + e);
  } else {
    R.pret = E.pret.map((e, i) => {
      let s = stem;
      if (isIR && type && (i === 2 || i === 5)) s = stemChange(stem, type === "ie" ? "ie" : type, "weak");
      if (i === 0 && end === "ar") {
        if (stem.endsWith("c")) return stem.slice(0, -1) + "qué";
        if (stem.endsWith("g")) return stem + "ué";
        if (stem.endsWith("z")) return stem.slice(0, -1) + "cé";
      }
      return s + e;
    });
  }
  // imperfect
  R.impf = F.impf || E.impf.map(e => stem + e);
  // future / conditional
  const fstem = F.fut || d.fut || base;
  R.fut = ["é","ás","á","emos","éis","án"].map(e => fstem + e);
  R.cond = ["ía","ías","ía","íamos","íais","ían"].map(e => fstem + e);
  // participle / gerund
  const pp = F.pp || d.pp || stem + (end === "ar" ? "ado" : "ido");
  let ger = F.ger || d.ger;
  if (!ger) {
    let s = stem;
    if (isIR && type) s = stemChange(stem, type, "weak");
    ger = s + (end === "ar" ? "ando" : (/[aeo]$/.test(stem) ? "yendo" : "iendo"));
  }
  R.pp = pp; R.ger = ger;
  const hab = ["he","has","ha","hemos","habéis","han"], habia = ["había","habías","había","habíamos","habíais","habían"];
  R.perf = hab.map(h => h + " " + pp);
  R.plus = habia.map(h => h + " " + pp);
  const est = ["estoy","estás","está","estamos","estáis","están"];
  R.prog = est.map(h => h + " " + ger);
  // present subjunctive
  if (F.subj) R.subj = F.subj;
  else {
    let ys = d.subj || (R.pres[0].replace(/o$/, ""));
    if (!d.subj && !d.yo) ys = stem; // regular
    R.subj = E.subj.map((e, i) => {
      let s = ys;
      if (!d.yo && !d.subj && type) {
        if ([0, 1, 2, 5].includes(i)) s = stemChange(stem, type, "strong");
        else if (isIR) s = stemChange(stem, type, "weak");
      }
      if (end === "ar") {
        if (s.endsWith("c")) s = s.slice(0, -1) + "qu";
        else if (s.endsWith("g")) s = s + "u";
        else if (s.endsWith("z")) s = s.slice(0, -1) + "c";
      }
      return s + e;
    });
  }
  // imperfect subjunctive from preterite 3pl
  const p3 = R.pret[5].replace(/ron$/, "");
  R.isubj = ["ra","ras","ra","ramos","rais","ran"].map((e, i) => (i === 3 ? p3.replace(/([aeiou])$/, m => ({ a: "á", e: "é", i: "í", o: "ó", u: "ú" }[m])) : p3) + e);
  // imperative
  const tu = (F.imp && F.imp[0]) || d.imp || R.pres[2];
  const vos = (F.imp && F.imp[1]) || base.slice(0, -1) + "d";
  R.imp = { tu, vos, notu: "no " + R.subj[1], novos: "no " + R.subj[4] };
  if (refl) {
    const P = ["me","te","se","nos","os","se"];
    ["pres","pret","impf","fut","cond","perf","plus","subj","isubj","prog"].forEach(t => R[t] = R[t].map((f, i) => P[i] + " " + f));
    R.imp = { tu: addPron(tu, "te"), vos: isIR ? stem + "íos" : vos.slice(0, -1) + "os", notu: "no te " + R.subj[1].split(" ")[1], novos: "no os " + R.subj[4].split(" ")[1] };
  }
  return R;
}
function addPron(form, p) {
  // add accent when attaching a pronoun to tú imperative of 2+ syllables (levanta → levántate)
  const v = form.match(/[aeiouáéíóú]/g) || [];
  if (v.length < 2) return form + p;
  // put accent on penultimate vowel group of original
  let count = 0;
  for (let i = form.length - 1; i >= 0; i--) {
    if ("aeiou".includes(form[i])) { count++; if (count === 2) { const acc = { a: "á", e: "é", i: "í", o: "ó", u: "ú" }[form[i]]; return form.slice(0, i) + acc + form.slice(i + 1) + p; } }
  }
  return form + p;
}
