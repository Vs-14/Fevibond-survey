/* Everyday Fixes: Fevibond study. Flow order matters: recall > behaviour > aided awareness > Fevibond > scenarios. */
const CONFIG = { SHEETS_ENDPOINT: "", STUDY_VERSION: "v6.0", PACK_IMAGE: "assets/products/fevibond.jpg" };
const retail = new URLSearchParams(location.search).get("role") === "retailer";
const role = retail ? "retailer" : "consumer";
const KEY = "ef_v6_" + role + (CONFIG.SHEETS_ENDPOINT ? "" : "_preview");
const QUEUE = "ef_v6_queue";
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

/* Scenarios: all consumers get the same illustrated stories. */
const SCENES = [
  ["S1", "The sole of your everyday footwear is coming loose. What would you do?", ["Take it to a cobbler", "Buy new footwear"]],
  ["S2", "You need to stick paper onto cardboard for a project. What would you use?", ["Adhesive tape", "Staples or pins"]],
  ["S3", "The rexine (artificial leather) on a bag has started peeling. What would you do?", ["Take it to a repair shop", "Buy a new bag"]]
];
const BRAND_WHY = ["I have used it for this before", "I know and trust the brand", "It suits this material", "It gives a strong, lasting bond", "It is affordable", "It is easy to get", "Someone recommended it", "I am guessing"];
const OTHER_WHY = ["I do not know which product to use", "I expect a better result this way", "It is easier or quicker", "It costs less", "It is not worth repairing", "Habit", "Other"];

const jobs = ["Footwear", "Bag or belt", "Furniture or wood", "Other home repair", "DIY or decoration", "Art or craft", "School or college project", "Work for a customer", "Other", "Not sure"];
const materials = ["Leather or rexine", "Rubber", "Paper or cardboard", "Wood or laminate", "Fabric", "Plastic", "Metal", "Glass or ceramic", "Other", "Not sure"];
const channels = ["Stationery shop", "Hardware shop", "General store", "Supermarket", "Online", "Other", "Not sure"];
const drivers = ["Worked before", "Suitable for the material", "Strong or lasting hold", "Quick drying", "Easy to apply", "Price", "Pack size", "Only option available", "Shopkeeper advice", "Someone else chose", "Other", "Not sure"];
const purchased = a => a.B01 === "Yes";
const shop = a => purchased(a) && !["Online","Not sure","Other"].includes(a.B02);
const tried = a => aware(a) && used(a);
const buyer = a => aware(a) && a.F07 === "Yes";
const stock = a => a.T02 === "In stock" || a.T02 === "Temporarily out";
const multi = {hint:"Pick all that apply."};

const questions = retail ? [
  Q("T01","retail","What kind of shop do you work in?", "single", ["Stationery", "Hardware", "General store", "Other"]),
  Q("T02","retail","Is Fevibond on your shelf today?", "single", ["In stock", "Temporarily out", "Stopped stocking", "Never stocked", "Not sure"]),
  Q("T03","retail","Why don’t you stock it?", "single", ["Low demand", "Low margin", "Supply problems", "No shelf space", "Unfamiliar with it", "Other", "Not sure"], {show:a=>["Stopped stocking","Never stocked"].includes(a.T02)}),
  Q("T04","retail","In the last 30 days, how many customers asked for Fevibond by name?", "single", ["None","1–5","6–15","16 or more","Not sure"]),
  Q("T05","retail","What did they want to use it for?", "multi", jobs, {...multi, show:a=>a.T04 && !["None","Not sure"].includes(a.T04)}),
  Q("T06","retail","In the last 30 days, how often did you run out of Fevibond?", "single", ["Never","Once","More than once","Not sure"], {show:stock}),
  Q("T07","retail","Think of your last customer asking about a loose shoe sole. What did you recommend?", "text", null, {optional:true,hint:"Give the product or advice. Skip if this hasn’t happened."}),
  Q("T08","retail","What drove that recommendation?", "single", ["Material suitability","Customer budget","In stock","Margin","Customer feedback","Habit","Other"], {show:a=>!!a.T07}),
  Q("T09","retail","When Fevibond is unavailable, what do customers usually choose instead?", "text", null, {optional:true,hint:"You can also say they leave or wait."}),
  Q("T10","retail","What would most help you sell Fevibond?", "single", ["Customer demand","Better supply","Higher margin","Smaller packs","Counter display","Application demonstration","Nothing","Other","Not sure"])
] : [
  Q("D00", "about", "What connects you to Jamshedpur?", "single", ["I live here", "I study here", "I live and study here", "I work here only", "Visiting or other"]),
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
  Q("L01","memory","Think back to the last time you used glue. What were you working on?", "single", jobs, {show:uses}),
  Q("L02","memory","Which materials did you need to join?", "multi", materials, {...multi,show:uses}),
  Q("L03","memory","Which brand did you actually use that time?", "text", null, {optional:true,show:uses,hint:"Skip if you don’t remember."}),
  Q("L04","memory","What was the biggest reason for that choice?", "single", drivers, {show:uses}),
  Q("L05","memory","How did the job turn out?", "single", ["Still holding","Held at first, then came apart","Didn’t stick","Too soon to tell","Not sure"], {show:uses}),
  Q("P01", "priorities", "Who usually decides which adhesive to buy?", "single", ["I do", "A family member", "My employer / supervisor", "A shopkeeper", "A repair professional", "Not applicable"]),
  Q("P02", "priorities", "Who usually goes and buys it?", "single", ["I do", "A family member", "My employer / workplace", "Someone else", "Not applicable"]),
  Q("P03", "priorities", "Where is it usually bought?", "single", ["Hardware shop", "Stationery shop", "General store", "Supermarket", "Online", "Don't know", NOBUY], { show: a => a.P02 !== "Not applicable" }),
  Q("P04", "priorities", "What matters most to you when choosing an adhesive?", "multi", ["Price", "Bond strength", "Long-lasting result", "Drying time", "Ease of use", "Availability", "Brand trust", "Recommendation", "Pack size"], { max: 3, hint: "Tap up to three cards to place your stars. Tap again to take one back." }),

  Q("P05","priorities","Only one can win. Which matters most?", "single", null, {show:a=>a.P04?.length>1,optionsFn:a=>a.P04}),
  Q("B01","shop","Have you personally bought any adhesive in the past 12 months?", "single", ["Yes","No","Not sure"]),
  Q("B02","shop","Where did you make your most recent purchase?", "single", channels, {show:purchased}),
  Q("B03","shop","What brand did you take home that time?", "text", null, {show:purchased,optional:true,hint:"Leave blank if you can’t recall."}),
  Q("B04","shop","How much did you pay for one pack?", "single", ["Under ₹20","₹20–49","₹50–99","₹100–199","₹200 or more","Not sure"], {show:purchased}),
  Q("B05","shop","Was your first choice available?", "single", ["Yes","No","I had no brand in mind","Not sure"], {show:purchased}),
  Q("B06","shop","Which brand were you looking for?", "text", null, {optional:true,show:a=>purchased(a)&&a.B05==="No"}),
  Q("B07","shop","What part did the shopkeeper play in that purchase?", "single", ["No advice","Confirmed my choice","Changed my mind","Chose for me","Suggested something I didn’t buy","Not sure"], {show:shop}),
  Q("B08","shop","Which brand did the shopkeeper suggest?", "text", null, {optional:true,show:a=>shop(a)&&!!a.B07&&!["No advice","Not sure"].includes(a.B07)}),
  Q("F01", "aided", "Which of these brands have you heard of before this survey?", "multi", [...BRANDS, "M-Seal", "Loctite", NONE], { random: 7, hint: "Select all that apply." }),
  Q("F09","fevibond","Where did you first come across Fevibond?", "single", ["Shop display","Shopkeeper","Family or friends","Repair professional","School or college","Workplace","TV or print","Online or social media","Other","Not sure"], {show:aware}),
  Q("F02", "fevibond", "Which best describes your use of Fevibond?", "single", ["Used it in the past 12 months", "Used it, but more than 12 months ago", "Never used it", "Not sure"], { show: aware }),
  Q("F03", "fevibond", "What do you think Fevibond is mainly used for?", "multi", ["Leather and footwear", "Rubber and rexine", "Paper and cardboard", "Instant repair of small hard items", "Sealing water leaks", "Not sure"], { show: aware, random: 5 }),
  Q("F04", "fevibond", "In the past 12 months, how many times have you used Fevibond?", "single", ["Once", "2–3 times", "4 or more times", "Cannot recall"], { show: a => aware(a) && a.F02 === "Used it in the past 12 months" }),
  Q("F10","fevibond","What have you actually used Fevibond for?", "multi", jobs, {...multi,show:tried}),
  Q("F11","fevibond","Which materials did you join the last time you used Fevibond?", "multi", materials, {...multi,show:tried}),
  Q("F12","fevibond","Why did you choose Fevibond that time?", "single", drivers, {show:tried}),
  Q("F13","fevibond","Did anything make Fevibond difficult to use?", "multi", ["Weak hold","Long wait","Mess or stains","Strong smell","Dried up in the pack","Unclear instructions","Hard to spread","Other",NONE,"Not sure"], {...multi,show:tried}),
  Q("F14","fevibond","Why haven’t you used it in the past year?", "single", ["No suitable job","Switched to another product","Poor results","Price","Couldn’t find it","Someone else handles repairs","Other","Not sure"], {show:a=>tried(a)&&a.F02.includes("more than")}),
  Q("F05", "fevibond", "How satisfied were you with Fevibond?", "single", ["Very satisfied", "Satisfied", "Neither", "Dissatisfied", "Very dissatisfied", "Cannot recall"], { show: a => aware(a) && used(a) }),
  Q("F06", "fevibond", "What is the main reason you have not used Fevibond?", "single", ["Never needed it", "I use another brand", "Not sure what it is for", "Not available nearby", "Price", "Others handle repairs for me", "Other"], { show: a => aware(a) && a.F02 === "Never used it" }),
  Q("F07", "fevibond", "Have you ever bought Fevibond yourself?", "single", ["Yes", "No", "Not sure"], { show: aware }),
  Q("F15","fevibond","Where did you last buy Fevibond?", "single", channels, {show:buyer}),
  Q("F16","fevibond","The last time you looked for Fevibond, how easy was it to get?", "single", ["Found it at the first place","Had to try several places","Couldn’t find it","Never looked for it","Not sure"], {show:aware}),
  Q("F17","fevibond","What did you do when you couldn’t find it?", "single", ["Bought another adhesive","Used a different method","Waited","Asked a professional","Abandoned the job","Other","Not sure"], {show:a=>aware(a)&&a.F16==="Couldn’t find it"}),
  Q("F08", "fevibond", "For your next suitable repair, how likely are you to consider Fevibond?", "single", ["Very likely", "Likely", "Not sure", "Unlikely", "Very unlikely"], { show: aware }),
  ...SCENES.flatMap(([id, text, alts]) => [
    Q(id, "scenario", text, "scene", [...BRANDS, ...alts, "Another product", ...(id === "S2" ? [] : ["Leave it as it is"]), "Not sure"], { random: BRANDS.length }),
    Q(id + "_why", "scenario", "What is the main reason for that choice?", "single", null, { from: id, show: a => !!a[id] && a[id] !== "Not sure", optionsFn: a => BRANDS.includes(a[id]) ? BRAND_WHY : id === "S2" ? OTHER_WHY.filter(reason => reason !== "It is not worth repairing") : OTHER_WHY })
  ]),

  Q("X01","switching","When you don’t buy Fevibond, what do you usually use instead?", "single", [...BRANDS.slice(1),"Another adhesive","Tape or fasteners","Professional repair","Nothing","I always buy Fevibond","Not sure"], {random:4}),
  Q("X02","switching","Which other adhesive do you use?", "text", null, {optional:true,show:a=>a.X01==="Another adhesive"}),
  Q("X03","switching","What draws you to that alternative?", "single", [...drivers,"I don’t know Fevibond well enough"], {show:a=>a.X01&&!["Not sure","Nothing","I always buy Fevibond"].includes(a.X01)}),
  Q("X04","switching","What, if anything, would make you more likely to choose Fevibond?", "single", ["See it work on my material","Try a sample","A smaller pack","A lower price","Easier to find nearby","Shopkeeper recommendation","Clearer instructions","Better performance","Other","Nothing","Not sure"], {random:8}),
  Q("E01", "close", "How enjoyable were the three situations to answer?", "single", ["Very enjoyable", "Somewhat enjoyable", "Neither enjoyable nor unenjoyable", "Somewhat unenjoyable", "Very unenjoyable"], { optional: true }),
  Q("K01", "pack", "Have you seen or used this product before?", "single", ["Seen and used it", "Seen it, never used it", "Never seen it", "Not sure"], { pack: true, show: () => packOk }),
  Q("C01", "close", "Anything else about adhesives or repairs you would like to share?", "text", null, { optional: true })
];

let packOk = false;
const fresh = () => ({ id: "EF-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),  startedAt: new Date().toISOString(), answers: {}, orders: {}, ms: {}, current: "welcome", seq: 0, done: false });
let s = store.get(KEY) || fresh();
const save = () => store.set(KEY, s);
const visible = () => questions.filter(q => !q.show || q.show(s.answers));

function segment(a) {
  if (retail) return "retailer";
  if (!a.F01) return "incomplete";
  if (aware(a)) return a.F02 === "Used it in the past 12 months" ? "aware_current_user" : used(a) ? "aware_lapsed_user" : a.F02 === "Never used it" ? "aware_non_trier" : "aware_usage_unsure";
  return a.K01 === "Seen and used it" ? "unbranded_user" : "not_aware_no_reported_use";
}

/* Each send carries the full record, so retries and partial responses are safe. */
let sending = Promise.resolve();
function sync() {
  if (!CONFIG.SHEETS_ENDPOINT) return save();
  const answers = {};
  visible().forEach(q => { if (q.id in s.answers) answers[q.id] = s.answers[q.id]; });
  const queue = store.get(QUEUE) || {};
  queue[s.id] = { participantId: s.id, studyVersion: CONFIG.STUDY_VERSION, role, seq: ++s.seq, status: s.done ? "complete" : "partial", lastQuestion: s.current, startedAt: s.startedAt, updatedAt: new Date().toISOString(), segment: segment(answers), packShown: "K01" in answers, replays: s.replays || {}, reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches, answers, ms: s.ms, orders: s.orders };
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
  const welcome = s.current === "welcome";
  document.querySelector(".progress-wrap").hidden = welcome;
  if (welcome) {
    $("screen").innerHTML = `<div class="cover">${illustration("welcome")}</div>
      ${retail ? `<small>Shopkeeper interview</small><h1>Behind the counter</h1><p>Tell us what customers ask for and what you keep in stock. No customer names, please.</p>` : `<small>Everyday life · 3 mini stories</small>
      <h1>What would you do?</h1>
      <p>Tell us about the things you make, decorate or repair. Then choose what you’d do in three short stories. There are no right answers.</p>`}
      <button id="start" class="btn btn-primary">Let's begin <span>→</span></button>
      <p class="note">Taking part is voluntary. You can stop anytime. ${CONFIG.SHEETS_ENDPOINT ? "We save your answers as you go, including incomplete responses." : "Preview only. Answers stay in this browser."} Please leave out personal details.</p>`;
    $("start").onclick = () => {
      s.current = questions[0].id;
      s.startedAt = new Date().toISOString();
      sync();
      render();
    };
    return;
  }
  if (s.done) return thanks();
  const list = visible();
  let i = list.findIndex(q => q.id === s.current);
  if (i < 0) { i = 0; s.current = list[0].id; }
  const q = list[i], value = s.answers[q.id], shownAt = Date.now();
  const chapters = {memory:"Your last project",priorities:"Your shortlist",shop:"At the counter",switching:"Other choices",retail:"Shop insights",about:"About you", recall:"First thoughts", habits:"Your routine", aided:"Familiar names", fevibond:"Your experience", scenario:"Everyday stories", pack:"Recognition", close:"Last thoughts"};
  // Fixed milestones keep branching from moving the progress bar backwards.
  const pct = Math.round(100 * questions.indexOf(q) / questions.length);
  $("step-label").textContent = chapters[q.sec]; $("progress-label").textContent = pct + "%"; $("progress-fill").style.width = pct + "%";

  const scene = q.type === "scene";
  const tiles = scene || ["P04","P05","F10","L01","F01","U02","B02","X04","T02"].includes(q.id);
  let body;
  if (q.type === "text") body = `<textarea id="text">${esc(value || "")}</textarea>`;
  else {
    const type = q.type === "multi" ? "checkbox" : "radio";
    const checked = o => (q.type === "multi" ? (value || []).includes(o) : value === o) ? "checked" : "";
    body = `<div class="${tiles ? "product-grid" : "option-list"}">` + optionsFor(q).map(o => tiles
      ? `<label class="product-option"><input type="${type}" name="answer" value="${esc(o)}" ${checked(o)}><span class="product-art"><span class="pack-brand">${esc(o)}</span></span></label>`
      : `<label class="option"><input type="${type}" name="answer" value="${esc(o)}" ${checked(o)}><span>${esc(o)}</span></label>`).join("") + "</div>";
  }
  const story = q.type === "scene" ? q.id : q.from;
  const caption = story ? `<small>Story ${story[1]} of 3 · ${["Footwear","Paper craft","Bag repair"][story[1]-1]}</small>` : "";
  const art = scene ? `<div class="stage">${illustration(q.id)}<button id="replay" aria-label="Replay animation">↻</button></div>`
    : q.pack ? `<div class="scenario-photo"><img src="${CONFIG.PACK_IMAGE}" alt="Product pack" style="object-fit:contain"></div>` : "";
  /* Back stays inside a section, so later brand names cannot change earlier answers. */
  const canBack = i > 0 && list[i - 1].sec === q.sec;
  $("screen").innerHTML = `${chapterArt(q, s.answers)}${art}${caption}<h2 tabindex="-1">${esc(q.text)}</h2>${q.from ? `<p>You chose <strong>${esc(s.answers[q.from])}</strong></p>` : ""}${q.optional ? "<small>Optional</small>" : ""}${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ""}${body}<div id="q-error" class="error" role="alert"></div><div class="actions">${canBack ? '<button class="btn btn-secondary" id="back">Back</button>' : ""}<button class="btn btn-primary" id="next">${i === list.length - 1 ? "Finish" : "Continue"} <span>→</span></button></div>`;

  document.querySelector("h2").focus({preventScroll:true});
  window.scrollTo(0, 0);
  if (scene) $("replay").onclick = () => {
    s.replays ||= {};
    s.replays[q.id] = (s.replays[q.id] || 0) + 1;
    document.querySelector(".stage svg").outerHTML = illustration(q.id);
  };

  const updateCoins = () => {
    if (!q.max) return;
    const count = document.querySelectorAll('input[name="answer"]:checked').length;
    $("coins").innerHTML = [1,2,3].map(n => `<b class="${n <= count ? "placed" : ""}">★</b>`).join("") + `<small>${count} of 3 placed</small>`;
  };
  updateCoins();
  if (q.type === "multi") $("screen").onchange = e => {
    const solo = [NONE, "Not sure"], boxes = [...document.querySelectorAll('input[name="answer"]')];
    if (e.target.checked) boxes.forEach(b => { if (b !== e.target && (solo.includes(e.target.value) || solo.includes(b.value))) b.checked = false; });
    $("q-error").textContent = "";
    if (q.max && boxes.filter(b => b.checked).length > q.max) {
      e.target.checked = false;
      $("q-error").textContent = "Take back a star before placing another.";
    }
    updateCoins();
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
    // Remove answers from branches that no longer apply after a revision.
    for (const item of questions) {
      if (item.show && !item.show(s.answers)) delete s.answers[item.id];
    }
    if (q.id === "P04" && !val.includes(s.answers.P05)) delete s.answers.P05;
    const next = visible(), j = next.findIndex(x => x.id === q.id) + 1;
    if (j < next.length) s.current = next[j].id; else s.done = true;
    sync(); render(); window.scrollTo(0, 0);
  };
}

function thanks() {
  window.scrollTo(0, 0);
  $("step-label").textContent = "Complete"; $("progress-label").textContent = "100%"; $("progress-fill").style.width = "100%";
  $("screen").onchange = null;
  $("screen").innerHTML = `${retail ? "" : passport(s.answers) + "<small>3 stories complete</small>"}<h1>Thanks for sharing!</h1><p class="note" id="status">Sending your response…</p><div class="actions"><button class="btn btn-secondary" id="retry">Retry sending</button><button class="btn btn-primary" id="new">New response</button></div>`;
  $("new").onclick = () => {
    s = fresh();
    save();
    render();
    window.scrollTo(0, 0);
  };
  if (!CONFIG.SHEETS_ENDPOINT) {
    $("status").textContent = "Preview complete. No answers were sent.";
    $("retry").hidden = true;
    return;
  }
  const status = $("status"), id = s.id;
  const report = p => p.then(ok => { status.textContent = ok && !(store.get(QUEUE) || {})[id] ? "Your response has been submitted." : "Not sent yet. Please check your internet and tap Retry."; });
  report(flush());
  $("retry").onclick = () => report(flush());

}

window.addEventListener("online", flush);
const probe = new Image();
probe.onload = () => { packOk = true; render(); };
probe.onerror = () => render();
probe.src = CONFIG.PACK_IMAGE;
