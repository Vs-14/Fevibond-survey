/* Capture real occasions before brand prompts. Keep the stories ahead of detailed brand questions. */
const CONFIG = { SHEETS_ENDPOINT: "", STUDY_VERSION: "v7.0" };
const retail = new URLSearchParams(location.search).get("role") === "retailer";
const rebuilding = !retail && new URLSearchParams(location.search).get("preview") !== "full";
const role = retail ? "retailer" : "consumer";
const KEY = "ef_v7_" + role + (CONFIG.SHEETS_ENDPOINT ? "" : "_preview");
const QUEUE = "ef_v7_queue";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };

const fresh = () => ({ id: "EF-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),  startedAt: new Date().toISOString(), answers: {}, orders: {stories:shuffle(SCENES.map(row=>row[0]))}, ms: {}, current: "welcome", seq: 0, done: false });
let s = rebuilding ? fresh() : store.get(KEY) || fresh();
let questions = questionnaire(retail,s.orders.stories);
const save = () => { if(!rebuilding) store.set(KEY, s); };
let returnToGlue;
// Temporary navigation guard only. Never added to a survey record.
const shownGames = new Set();
function continuePreview(answers, back, avatar) {
  returnToGlue = back;
  s = fresh();
  s.answers = answers;
  s.current = uses(answers) ? "L01" : "S1";
  s.orders.stories = ["S1","S2"];
  const full = questionnaire(false,[]);
  questions = full.slice(full.findIndex(q=>q.id==="U01")+1).filter(q=>q.sec!=="shop" && !["U05","D02","D03","D04","L06","F08","F11","X02","C01"].includes(q.id));
  if (!uses(answers)) {
    questions = questions.filter(q=>!["F04","F19"].includes(q.id));
  }
  const products = Object.keys(packPhotos);
  const occasion = questions.findIndex(q=>q.id==="L02");
  questions.splice(occasion, questions.findIndex(q=>q.id==="F01") - occasion,
    Q("L09","memory","What inspired your art or craft project most?",
      ["YouTube","Pinterest","Instagram","TV","Family","Other"],
      when("Art & craft only",a=>uses(a) && a.L01==="Art & craft")),
    M("L02","memory","Which materials were you joining?",materials.filter(m=>m!==unsure),project),
    Q("L03","memory","Which glue did you use?",[...products,"Hot glue","Loose glue","Other"],
      {...project,random:products.length}),
    Q("L07","memory","Who suggested the glue?",["Myself","Shopkeeper","Family","Others"],project),
    M("L08","memory","What else did you seriously consider for the same job?",
      ["Rubber bands","Tape","Stapler","Sewing","Other","Nothing else"],project),
    Q("L05","memory","How did the job turn out?",
      ["Still holding","Came apart later","Didn’t stick","Too soon to tell"],project)
  );
  const recap = questions.findIndex(q=>q.id==="S04");
  const brands = Object.keys(brandMarks);
  const update = (id, fields) => Object.assign(questions.find(q=>q.id===id), fields);
  update("F01", {options:[...brands,NONE], random:brands.length});
  update("F03", M("F03","fevibond","Which materials would you expect Fevibond to stick?",materials,informed));
  update("S04", {text:"Which activity did you do most recently?", options:["Repair","Arts and crafts","Others"]});
  // The cobbler and replacement paths already ask why the respondent chose them.
  update("S05", {
    text:"What mattered most when you picked this glue?",
    show:a=>!!(a.S04==="Repair" ? a.S1p : a.S04==="Arts and crafts" && a.S2p),
    optionsFn:a=>["Works on the material","Strong hold",a.S04==="Repair"?"Quick drying":"Clean finish",
      "Easy to use","Price","Other"]
  });
  if (!uses(answers)) {
    update("F02", {options:[past,never,unsure],hint:"Think back to before the past 12 months."});
    update("S04", {text:"Which activity did you do most recently, with or without glue?"});
    update("F14", {text:"Why did you stop using Fevibond?", options:["No further need","Switched methods","Poor results","Price","Couldn’t find it","Others handle the work","Other",unsure]});
  }
  update("F06", {text:"Why haven’t you tried Fevibond?",
    options:["No need for it","Prefer another glue","Unsure how to use it","Couldn’t find it","Price","Other"]});
  update("X04", {text:"What would make you try a new glue?",
    options:["Lower price","Free sample","See it work","Someone I trust suggests it","Other","Nothing"],random:4});
  update("F13", {text:"What frustrates you most about using glue?",
    options:["Weak hold","Slow drying","Mess or stains","Dries in the pack","Other","Nothing"],random:4});
  update("P04", {options:["Price","Bond strength","Long-lasting result","Drying time","Easy application","Clean finish"],random:6});
  questions.splice(uses(answers) ? recap : 0, 0, ...storyQuestions(products,avatar));
  render();
}
function screens(list) {
  return rebuilding ? list.filter(q=>!parentOf[q.id] || ["L07","L05","F03","F18","F15","F12","F14"].includes(q.id)) : screenList(list);
}
const visible = () => questions.filter(q => !q.show || q.show(s.answers));

function segment(a) {
  if (retail) return "retailer";
  if (!a.F02) return "incomplete";
  if (!aware(a)) return tried(a) ? "recognition_use_mismatch" : "not_recognised";
  return a.F02===recent ? "current" : a.F02===past ? "lapsed" : a.F02===never ? "non_trier" : "unsure";
}

/* Each send carries the full record, so retries and partial responses are safe. */
let sending = Promise.resolve();
function sync() {
  if (rebuilding || !CONFIG.SHEETS_ENDPOINT) return save();
  const answers = {};
  visible().forEach(q => { if (q.id in s.answers) answers[q.id] = s.answers[q.id]; });
  const queue = store.get(QUEUE) || {};
  queue[s.id] = { participantId: s.id, studyVersion: CONFIG.STUDY_VERSION, role, seq: ++s.seq, status: s.done ? "complete" : "partial", lastQuestion: s.current, startedAt: s.startedAt, updatedAt: new Date().toISOString(), segment: segment(answers), packShown: "K01" in answers, replays: s.replays || {}, reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches, answers, ms: s.ms, orders: s.orders };
  store.set(QUEUE, queue); save();
  return flush();
}
function flush() {
  return (sending = sending.then(async () => {
    if (rebuilding || !CONFIG.SHEETS_ENDPOINT) return false;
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
      ${retail ? `<small>Shopkeeper interview</small><h1>Behind the counter</h1><p>Tell us what customers ask for and what you keep in stock. No customer names, please.</p>` : `<small>Everyday life · ${rebuilding?2:3} mini stories</small>
      <h1>What would you do?</h1>
      <p>Tell us about the things you make, decorate or repair. Then choose what you’d do in ${rebuilding?"two":"three"} short stories. There are no right answers.</p>`}
      <button id="start" class="btn btn-primary">Let's begin <span>→</span></button>
      <p class="note">Taking part is voluntary. You can stop anytime. ${CONFIG.SHEETS_ENDPOINT ? "We save your answers as you go, including incomplete responses." : "Preview only. Answers stay in this browser."} Please leave out personal details.</p>`;
    $("start").onclick = () => {
      if (rebuilding) {
        // Revisiting the glue-use question is still part of the same response.
        shownGames.clear();
        return startOpening($("screen"), () => { s = fresh(); render(); }, continuePreview);
      }
      s.current = questions[0].id;
      s.startedAt = new Date().toISOString();
      sync();
      render();
    };
    return;
  }
  if (s.done) return thanks();
  const list = screens(visible());
  let i = list.findIndex(q => q.id === s.current);
  if (i < 0) { i = 0; s.current = list[0].id; }
  const q = list[i], value = s.answers[q.id], shownAt = Date.now();
  const chapters = {shoe:"Story 1 of 2 · Shoe repair",album:"Story 2 of 2 · Scrapbook",profile:"About you",memory:"Your last project",priorities:"Your shortlist",shop:"At the counter",switching:"Other choices",retail:"Shop insights",about:"Getting started", recall:"First thoughts", habits:"Your routine", aided:"Familiar names", fevibond:"Your experience", scenario:rebuilding?"Your two stories":"Three little stories", pack:"Recognition", close:"Last thoughts"};
  // Fixed milestones keep branching from moving the progress bar backwards.
  const steps = screens(questions);
  const offset = rebuilding ? 4 : 0;
  const pct = Math.round(100 * (steps.indexOf(q) + offset) / (steps.length + offset));
  $("step-label").textContent = chapters[q.sec]; $("progress-label").textContent = pct + "%"; $("progress-fill").style.width = pct + "%";

  const keepTime = () => { s.ms[q.id] = (s.ms[q.id] || 0) + Date.now() - shownAt; };
  function advance(drafts, children) {
    if ([q,...children].some(item=>JSON.stringify(s.answers[item.id])!==JSON.stringify(drafts[item.id]))) {
      // A changed answer can change the meaning of later answers in this section.
      for (const later of questions.slice(questions.indexOf(q)+1)) {
        if (later.sec !== q.sec) break;
        if (later.show || later.optionsFn) delete s.answers[later.id];
      }
    }
    keepTime();
    for (const item of [q,...children]) {
      if (item.id in drafts) s.answers[item.id]=drafts[item.id];
      else delete s.answers[item.id];
    }
    // Remove answers from branches that no longer apply after a revision.
    for (const item of questions) {
      if (item.show && !item.show(s.answers)) delete s.answers[item.id];
    }
    if (q.id === "P04" && !drafts.P04.includes(s.answers.P05)) delete s.answers.P05;
    const next = screens(visible()), j = next.findIndex(x => x.id === q.id) + 1;
    if (j < next.length) s.current = next[j].id; else s.done = true;
    const game = q.id==="S1p" ? "shoe" : q.id==="S2p" ? "photo" :
      q.id==="L03" ? (s.answers.L01==="Repair" ? "shoe" : "photo") : null;
    if (rebuilding && game && !shownGames.has(game)) {
      return playApplication($("screen"), game, () => {
        s.current = q.id;
        render();
      }, () => {
        shownGames.add(game);
        render();
      });
    }
    sync(); render(); window.scrollTo(0, 0);
  }
  if (rebuilding && q.id === "L01") {
    return projectTiles($("screen"), value, () => {
      document.querySelector(".progress-wrap").hidden = true;
      returnToGlue();
    }, choice => advance({L01:choice}, []));
  }

  function previousTile() {
    keepTime();
    if (!i) {
      document.querySelector(".progress-wrap").hidden = true;
      returnToGlue();
      return;
    }
    s.current = list[i-1].id;
    render();
  }
  if (rebuilding && q.id==="F04") {
    const confirmation=questions.find(item=>item.id==="F19");
    return usageTiles($("screen"), [q,confirmation], s.answers, previousTile,
      drafts=>advance(drafts,[confirmation]));
  }
  if (rebuilding && (q.storyTile || ["F13","S05","F06","F10","F12","F05","F14","F01","F02","F09","F03","F18","F07","F15","S04","X04","P04","P05","L09","L02","L03","L07","L08","L05"].includes(q.id))) {
    return occasionTiles($("screen"), q, optionsFor(q), value, previousTile,
      choice => advance({[q.id]:choice}, []));
  }
  const scene = q.type === "scene";
  const tiles = tiled(q);
  let body;
  if (q.type === "text") body = `<textarea aria-labelledby="prompt" id="text">${esc(value || "")}</textarea>`;
  else {
    const type = q.type === "multi" ? "checkbox" : "radio";
    const checked = o => (q.type === "multi" ? (value || []).includes(o) : value === o) ? "checked" : "";
    body = `<div class="${tiles ? "product-grid" : "option-list"}">` + optionsFor(q).map(o => tiles
      ? `<label class="product-option"><input type="${type}" name="answer" value="${esc(o)}" ${checked(o)}><span class="product-art"><span class="pack-brand">${esc(o)}</span></span></label>`
      : `<label class="option"><input type="${type}" name="answer" value="${esc(o)}" ${checked(o)}><span>${esc(o)}</span></label>`).join("") + "</div>";
  }
  const caption = q.context ? `<p class="context">${esc(q.context(s.answers))}</p>` : q.story ? `<small>${q.caption}</small>` : "";
  const art = scene ? `<div class="stage">${illustration(q.id)}<button id="replay" aria-label="Replay animation">↻</button></div>` : "";
  if(q.shelf) body = `<div class="shelf">${body}</div>`;
  /* Back stays inside a section, so later brand names cannot change earlier answers. */
  const canBack = i===0 ? rebuilding : list[i - 1].sec === q.sec;
  $("screen").innerHTML = `${chapterArt(q, s.answers)}${art}${caption}<h2 id="prompt" tabindex="-1">${esc(q.text)}</h2>${q.from ? `<p>You chose <strong>${esc(s.answers[q.from])}</strong></p>` : ""}${q.optional ? "<small>Optional</small>" : ""}${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ""}${body}<div id="q-error" class="error" role="alert"></div><div class="actions">${canBack ? '<button class="btn btn-secondary" id="back">Back</button>' : ""}<button class="btn btn-primary" id="next">${i === list.length - 1 ? "Finish" : "Continue"} <span>→</span></button></div>`;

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

  save();
  const children = (pairs[q.id] || []).map(id=>questions.find(item=>item.id===id));
  const drafts = {...s.answers};
  const primary = () => {
    if (q.type === "text") return $("text").value.trim();
    const selected = Array.from(document.querySelectorAll('input[name="answer"]:checked'), el=>el.value);
    return q.type === "multi" ? selected : selected[0] || "";
  };
  // Re-evaluate dependent controls locally. Commit the card only on Continue.
  const refresh = () => {
    drafts[q.id] = primary();
    for (const item of children) {
      const box = $("field-"+item.id);
      box.hidden = !!item.show && !item.show(drafts);
      if (box.hidden) {
        delete drafts[item.id];
        $(item.id).value = "";
      } else drafts[item.id] = $(item.id).value.trim();
    }
  };
  for (const item of children) {
    const choices = item.options;
    const control = choices ? `<select id="${item.id}"><option value="">Choose one</option>${choices.map(o=>`<option>${esc(o)}</option>`).join("")}</select>` :
      `<input id="${item.id}" type="text" autocomplete="off">`;
    $("q-error").insertAdjacentHTML("beforebegin",`<div class="detail" id="field-${item.id}">
      <label for="${item.id}">${esc(item.text)}${item.optional?" (optional)":""}</label>
      ${item.hint?`<p>${esc(item.hint)}</p>`:""}${control}</div>`);
    $(item.id).value = drafts[item.id] || "";
  }
  $("screen").oninput = children.length ? refresh : null;
  refresh();

  if (canBack) $("back").onclick = () => {
    if(i===0){
      $("screen").oninput = $("screen").onchange = null;
      document.querySelector(".progress-wrap").hidden = true;
      returnToGlue();
      return;
    }
    keepTime(); s.current = list[i - 1].id; save(); render();
  };
  $("next").onclick = () => {
    refresh();
    const val = drafts[q.id];
    if (!q.optional && !val.length) { $("q-error").textContent = "Please choose an answer to continue."; return; }
    if (q.max && val.length > q.max) { $("q-error").textContent = `Please choose up to ${q.max}.`; return; }
    for (const item of children) {
      if (item.id in drafts && !item.optional && !drafts[item.id]) {
        $("q-error").textContent = "Please answer the highlighted question.";
        $(item.id).focus();
        return;
      }
    }
    advance(drafts, children);
  };
}

function thanks() {
  window.scrollTo(0, 0);
  $("step-label").textContent = "Complete"; $("progress-label").textContent = "100%"; $("progress-fill").style.width = "100%";
  $("screen").onchange = null;
  $("screen").oninput = null;
  $("screen").innerHTML = `${retail ? "" : passport(s.answers) + `<small>${rebuilding?2:3} stories complete</small><h2>${profileTitle(s.answers)}</h2><p>Your top pick was <strong>${esc(s.answers.P05 || s.answers.P04[0])}</strong>.</p>`}<h1>Thanks for sharing!</h1><p class="note" id="status">Sending your response…</p><div class="actions"><button class="btn btn-secondary" id="retry">Retry sending</button><button class="btn btn-primary" id="new">New response</button></div>`;
  $("new").onclick = () => {
    s = fresh();
    questions = questionnaire(retail,s.orders.stories);
    save();
    render();
    window.scrollTo(0, 0);
  };
  if (rebuilding || !CONFIG.SHEETS_ENDPOINT) {
    $("status").textContent = "Preview complete. No answers were sent.";
    $("retry").hidden = true;
    return;
  }
  const status = $("status"), id = s.id;
  const report = p => p.then(ok => { status.textContent = ok && !(store.get(QUEUE) || {})[id] ? "Your response has been submitted." : "Not sent yet. Please check your internet and tap Retry."; });
  report(flush());
  $("retry").onclick = () => report(flush());

}

if(!rebuilding) window.addEventListener("online", flush);
render();
