/* Everyday Fixes: Fevibond study. Flow order matters: recall > behaviour > scenarios > aided awareness > Fevibond. */
const CONFIG = { SHEETS_ENDPOINT: "", STUDY_VERSION: "v4.0", PACK_IMAGE: "assets/products/fevibond.jpg" };
const KEY = "ef_v4", QUEUE = "ef_v4_queue";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };

const BRANDS = ["Fevibond", "Fevicol", "Fevikwik", "Dendrite", "Araldite"];
const NONE = "None of these", NOBUY = "I do not buy adhesives";
const uses = a => a.U01 === "Yes";
const aware = a => (a.F01 || []).includes("Fevibond");
const used = a => /^Used/.test(a.F02 || "");
const Q = (id, sec, text, type, options, extra) => ({ id, sec, text, type, options, ...extra });

/* Scenarios: identical wording, options and order logic in both arms. Only the presentation differs. */
const SCENES = [
  ["S1", "👟", "footwear-repair", "The sole of your everyday footwear is coming loose. What would you do?", ["Take it to a cobbler", "Buy new footwear"]],
  ["S2", "✂️", "paper-craft", "You need to stick paper onto cardboard for a project. What would you use?", ["Adhesive tape", "Staples or pins"]],
  ["S3", "👜", "household-repair", "The rexine (artificial leather) on a bag has started peeling. What would you do?", ["Take it to a repair shop", "Buy a new bag"]]
];
const BRAND_WHY = ["I have used it for this before", "I know and trust the brand", "It suits this material", "It gives a strong, lasting bond", "It is affordable", "It is easy to get", "Someone recommended it", "I am guessing"];
const OTHER_WHY = ["I do not know which product to use", "I expect a better result this way", "It is easier or quicker", "It costs less", "It is not worth repairing", "Habit", "Other"];

const questions = [
  Q("D01", "about", "Which age group do you belong to?", "single", ["Below 13", "13–17", "18–24", "25–34", "35–44", "45–54", "55–64", "65 and above"]),
  Q("D02", "about", "How do you describe your gender?", "single", ["Woman", "Man", "Another identity", "Prefer not to say"], { optional: true }),
  Q("D03", "about", "What best describes your occupation?", "single", ["School student", "College / university student", "Salaried employee", "Teacher / academic professional", "Business owner / self-employed", "Skilled tradesperson", "Homemaker", "Unemployed / looking for work", "Retired", "Other"]),
  Q("D04", "about", "What is your trade?", "single", ["Cobbler", "Carpenter", "Tailor", "Electrician", "Mechanic", "Plumber", "Painter", "Other"], { show: a => a.D03 === "Skilled tradesperson" }),

  Q("R01", "recall", "When you think of glue or adhesives, which ONE brand comes to mind first?", "text", null, { optional: true, hint: "Leave blank if none comes to mind." }),
  Q("R02", "recall", "Which other glue or adhesive brands can you think of?", "text", null, { optional: true, show: a => !!a.R01 }),

  Q("U01", "habits", "Have you personally used any glue or adhesive in the past 12 months?", "single", ["Yes", "No", "Not sure"]),
  Q("U02", "habits", "What have you used it for?", "multi", ["Footwear", "Furniture / wood", "Household repairs", "Art and craft", "School / college work", "Professional work", "Other"], { show: uses, hint: "Select all that apply." }),
  Q("U03", "habits", "How often do you use adhesives?", "single", ["Weekly or more", "A few times a month", "About once a month", "A few times a year", "Less often"], { show: uses }),
  Q("U04", "habits", "Which adhesive brand do you use most often?", "text", null, { optional: true, show: uses }),
  Q("P01", "habits", "Who usually decides which adhesive to buy?", "single", ["I do", "A family member", "My employer / supervisor", "A shopkeeper", "A repair professional", "Not applicable"]),
  Q("P02", "habits", "Who usually goes and buys it?", "single", ["I do", "A family member", "My employer / workplace", "Someone else", "Not applicable"]),
  Q("P03", "habits", "Where is it usually bought?", "single", ["Hardware shop", "Stationery shop", "General store", "Supermarket", "Online", "Don't know", NOBUY], { show: a => a.P02 !== "Not applicable" }),
  Q("P04", "habits", "What matters most to you when choosing an adhesive?", "multi", ["Price", "Bond strength", "Long-lasting result", "Drying time", "Ease of use", "Availability", "Brand trust", "Recommendation", "Pack size"], { max: 3, hint: "Choose up to 3." }),

  ...SCENES.flatMap(([id, icon, img, text, alts]) => [
    Q(id, "scenario", text, "scene", [...BRANDS, ...alts, "Another product", "Not sure"], { icon, img, random: BRANDS.length }),
    Q(id + "_why", "scenario", "What is the main reason for that choice?", "single", null, { from: id, show: a => !!a[id] && a[id] !== "Not sure", optionsFn: a => BRANDS.includes(a[id]) ? BRAND_WHY : OTHER_WHY })
  ]),

  Q("F01", "aided", "Which of these brands have you heard of before this survey?", "multi", [...BRANDS, "M-Seal", "Loctite", NONE], { random: 7, hint: "Select all that apply." }),
  Q("F02", "fevibond", "Which best describes your use of Fevibond?", "single", ["Used it in the past 12 months", "Used it, but more than 12 months ago", "Never used it", "Not sure"], { show: aware }),
  Q("F03", "fevibond", "What do you think Fevibond is mainly used for?", "multi", ["Leather and footwear", "Rubber and rexine", "Paper and cardboard", "Instant repair of small hard items", "Sealing water leaks", "Not sure"], { show: aware, random: 5 }),
  Q("F04", "fevibond", "In the past 12 months, how many times have you used Fevibond?", "single", ["Once", "2–3 times", "4 or more times", "Cannot recall"], { show: a => aware(a) && a.F02 === "Used it in the past 12 months" }),
  Q("F05", "fevibond", "How satisfied were you with Fevibond?", "single", ["Very satisfied", "Satisfied", "Neither", "Dissatisfied", "Very dissatisfied", "Cannot recall"], { show: a => aware(a) && used(a) }),
  Q("F06", "fevibond", "What is the main reason you have not used Fevibond?", "single", ["Never needed it", "I use another brand", "Not sure what it is for", "Not available nearby", "Price", "Others handle repairs for me", "Other"], { show: a => aware(a) && a.F02 === "Never used it" }),
  Q("F07", "fevibond", "Have you ever bought Fevibond yourself?", "single", ["Yes", "No", "Not sure"], { show: aware }),
  Q("F08", "fevibond", "For your next suitable repair, how likely are you to consider Fevibond?", "single", ["Very likely", "Likely", "Not sure", "Unlikely", "Very unlikely"], { show: aware }),
  Q("K01", "pack", "Have you seen or used this product before?", "single", ["Seen and used it", "Seen it, never used it", "Never seen it", "Not sure"], { pack: true, show: () => packOk }),
  Q("C01", "close", "Anything else about adhesives or repairs you would like to share?", "text", null, { optional: true })
];

let packOk = false;
let s = store.get(KEY) || { id: "EF-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7), arm: Math.random() < 0.5 ? "A" : "B", startedAt: new Date().toISOString(), answers: {}, orders: {}, ms: {}, current: "D01", seq: 0, done: false };
const save = () => store.set(KEY, s);
const visible = () => questions.filter(q => !q.show || q.show(s.answers));

function segment(a) {
  if (!a.F01) return "incomplete";
  if (aware(a)) return a.F02 === "Used it in the past 12 months" ? "aware_current_user" : used(a) ? "aware_lapsed_user" : a.F02 === "Never used it" ? "aware_non_trier" : "aware_usage_unsure";
  return a.K01 === "Seen and used it" ? "unbranded_user" : "not_aware_no_reported_use";
}

/* Each send carries the full record, so retries and partial responses are safe. */
let sending = Promise.resolve();
function sync() {
  const answers = {};
  visible().forEach(q => { if (q.id in s.answers) answers[q.id] = s.answers[q.id]; });
  const queue = store.get(QUEUE) || {};
  queue[s.id] = { participantId: s.id, studyVersion: CONFIG.STUDY_VERSION, arm: s.arm, seq: ++s.seq, status: s.done ? "complete" : "partial", lastQuestion: s.current, startedAt: s.startedAt, updatedAt: new Date().toISOString(), segment: segment(answers), packShown: packOk, answers, ms: s.ms, orders: s.orders };
  store.set(QUEUE, queue); save();
  return flush();
}
function flush() {
  return (sending = sending.then(async () => {
    if (!CONFIG.SHEETS_ENDPOINT) return false;
    for (const [id, record] of Object.entries(store.get(QUEUE) || {})) {
      try {
        const res = await fetch(CONFIG.SHEETS_ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(record) });
        if (!(await res.json()).ok) return false;
        const q = store.get(QUEUE) || {};
        if (q[id] && q[id].seq === record.seq) { delete q[id]; store.set(QUEUE, q); }
      } catch (e) { return false; }
    }
    return true;
  }));
}

function optionsFor(q) {
  const base = q.optionsFn ? q.optionsFn(s.answers) : q.options;
  if (!q.random) return base;
  if (!s.orders[q.id]) s.orders[q.id] = shuffle(base.slice(0, q.random));
  return [...s.orders[q.id], ...base.slice(q.random)];
}

function render() {
  if (s.done) return thanks();
  const list = visible();
  let i = list.findIndex(q => q.id === s.current);
  if (i < 0) { i = 0; s.current = list[0].id; }
  const q = list[i], value = s.answers[q.id], shownAt = Date.now();
  const pct = Math.round(i / list.length * 100);
  $("step-label").textContent = "Survey"; $("progress-label").textContent = pct + "%"; $("progress-fill").style.width = pct + "%";

  const tiles = q.type === "scene" && s.arm === "B";
  let body;
  if (q.type === "text") body = `<textarea id="text">${esc(value || "")}</textarea>`;
  else {
    const type = q.type === "multi" ? "checkbox" : "radio";
    const checked = o => (q.type === "multi" ? (value || []).includes(o) : value === o) ? "checked" : "";
    body = `<div class="${tiles ? "product-grid" : "option-list"}">` + optionsFor(q).map(o => tiles
      ? `<label class="product-option"><input type="radio" name="answer" value="${esc(o)}" ${checked(o)}><span class="product-art"><span class="pack-brand">${esc(o)}</span></span></label>`
      : `<label class="option"><input type="${type}" name="answer" value="${esc(o)}" ${checked(o)}><span>${esc(o)}</span></label>`).join("") + "</div>";
  }
  const art = tiles ? `<div class="scenario-card"><div class="scenario-visual"><span aria-hidden="true">${q.icon}</span></div></div>`
    : q.pack ? `<div class="scenario-photo"><img src="${CONFIG.PACK_IMAGE}" alt="Product pack" style="object-fit:contain"></div>` : "";
  /* Back stays inside a section, so later brand names cannot change earlier answers. */
  const canBack = i > 0 && list[i - 1].sec === q.sec;
  $("screen").innerHTML = `${art}<div class="question">${esc(q.text)}</div>${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ""}${body}<div id="q-error" class="error" role="alert"></div><div class="actions">${canBack ? '<button class="btn btn-secondary" id="back">Back</button>' : ""}<button class="btn btn-primary" id="next">Continue</button></div>`;

  /* Real photo replaces the emoji only if the file exists. */
  if (tiles) { const img = new Image(); img.onload = () => { const box = document.querySelector(".scenario-visual"); if (box && s.current === q.id) { img.style.maxWidth = "100%"; img.alt = ""; box.replaceChildren(img); } }; img.src = `assets/scenarios/${q.img}.jpg`; }

  if (q.type === "multi") $("screen").onchange = e => {
    const solo = [NONE, "Not sure"], boxes = [...document.querySelectorAll('input[name="answer"]')];
    if (e.target.checked) boxes.forEach(b => { if (b !== e.target && (solo.includes(e.target.value) || solo.includes(b.value))) b.checked = false; });
  }; else $("screen").onchange = null;

  const keepTime = () => { s.ms[q.id] = (s.ms[q.id] || 0) + Date.now() - shownAt; };
  if (canBack) $("back").onclick = () => { keepTime(); s.current = list[i - 1].id; save(); render(); };
  $("next").onclick = () => {
    const picked = [...document.querySelectorAll('input[name="answer"]:checked')].map(x => x.value);
    const val = q.type === "text" ? $("text").value.trim() : q.type === "multi" ? picked : picked[0] || "";
    if (!q.optional && !val.length) { $("q-error").textContent = "Please choose an answer to continue."; return; }
    if (q.max && val.length > q.max) { $("q-error").textContent = `Please choose up to ${q.max}.`; return; }
    if (q.type === "scene" && value !== val) delete s.answers[q.id + "_why"];
    keepTime(); s.answers[q.id] = val;
    const next = visible(), j = next.findIndex(x => x.id === q.id) + 1;
    if (j < next.length) s.current = next[j].id; else s.done = true;
    sync(); render(); window.scrollTo(0, 0);
  };
}

function thanks() {
  $("step-label").textContent = "Complete"; $("progress-label").textContent = "100%"; $("progress-fill").style.width = "100%";
  $("screen").onchange = null;
  $("screen").innerHTML = `<h1>Thank you for participating.</h1><p class="note" id="status">Sending your response…</p><div class="actions"><button class="btn btn-secondary" id="retry">Retry sending</button><button class="btn btn-primary" id="new">New response</button></div>`;
  const report = p => p.then(ok => { $("status").textContent = ok && !(store.get(QUEUE) || {})[s.id] ? "Your response has been submitted." : "Not sent yet. Please check your internet and tap Retry."; });
  report(flush());
  $("retry").onclick = () => report(flush());
  $("new").onclick = () => { store.del(KEY); location.reload(); };
}

window.addEventListener("online", flush);
const probe = new Image();
probe.onload = () => { packOk = true; render(); };
probe.onerror = () => render();
probe.src = CONFIG.PACK_IMAGE;
