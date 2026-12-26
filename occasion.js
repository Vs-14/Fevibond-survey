// Original icons share the opening tiles' outline and palette.
const occasionArt = {
  "Rubber bands":`<g transform="rotate(-32 50 50)">
    <ellipse cx="48" cy="39" rx="40" ry="18" stroke-width="12"/>
    <ellipse cx="48" cy="39" rx="40" ry="18" stroke="#ffbf31" stroke-width="6"/>
    <ellipse cx="51" cy="63" rx="40" ry="18" stroke-width="12"/>
    <ellipse cx="51" cy="63" rx="40" ry="18" stroke="#ff7661" stroke-width="6"/></g>`,
  Tape:`<path fill="#e2983e" d="M35 16h17a32 32 0 0 1 0 64H35Z"/>
    <circle cx="35" cy="48" r="31" fill="#fff2c6"/><circle cx="35" cy="48" r="17" fill="#ffda70"/>
    <path d="M36 79h43l15-20H68Q55 79 36 79Z" fill="#fff2c6"/><path d="M66 72l5-7" stroke="#d69935"/>`,
  Stapler:`<path fill="#91a3b5" d="M13 61h75v15H13zM15 35l68 9-3 13-66-10Z"/>
    <path fill="#ff7564" d="M9 69V36Q9 17 30 20l55 9q9 2 6 18L28 38v31Z"/>
    <rect x="8" y="68" width="84" height="13" rx="5" fill="#ff7564"/>
    <circle cx="19" cy="47" r="4" fill="ivory"/><path d="M31 27l35 6" stroke="ivory"/>`,
  Sewing:`<path d="M19 26h33v51H19Z" fill="#74e0d1"/>
    <path d="M20 40l31-6M20 53l31-6M20 65l31-6" stroke="#168c81"/>
    <g fill="ivory"><rect x="12" y="17" width="47" height="11" rx="5"/><rect x="12" y="75" width="47" height="11" rx="5"/>
    <path d="M57 91 77 19Q82 6 90 13Q95 17 88 29Z"/></g>
    <path d="M85 19l-4 9"/><path d="M51 63Q64 66 67 29T84 23" stroke="#a93862"/>`,
  "Nothing else":'<circle cx="50" cy="50" r="37" fill="ivory"/><path d="M25 25l50 50" stroke-width="7"/>',
  YouTube:'<rect x="7" y="20" width="86" height="60" rx="17" fill="#f32b32"/><path d="M42 35v30l25-15Z" fill="white" stroke="none"/>',
  Pinterest:'<circle cx="50" cy="50" r="41" fill="#db153a"/><path stroke="white" stroke-width="7" d="M32 58C16 20 81 13 73 52Q67 76 48 61M52 43 40 82"/>',
  Instagram:'<defs><linearGradient id="ig" x2=".35" y2="1"><stop stop-color="#6c41d9"/><stop offset=".55" stop-color="#ed3971"/><stop offset="1" stop-color="#ffbb43"/></linearGradient></defs><rect x="11" y="11" width="78" height="78" rx="22" fill="url(#ig)"/><g stroke="white" stroke-width="5"><rect x="23" y="23" width="54" height="54" rx="15"/><circle cx="50" cy="50" r="13"/><circle cx="66" cy="34" r="1"/></g>',
  TV:'<path d="M32 8l18 18L67 9M30 77l-7 11m46-11 7 11"/><rect x="6" y="25" width="88" height="54" rx="9" fill="#ffbc45"/><rect x="15" y="34" width="52" height="36" rx="6" fill="ivory"/><path d="M36 43v18l15-9Z" fill="#ff705b"/><path d="M80 42v3m0 12v3" stroke-width="7"/>',
  Family:'<g fill="ivory"><path d="M7 83V59q0-30 37-14h12q37-16 37 14v24Z"/><circle cx="28" cy="24" r="15"/><circle cx="72" cy="24" r="15"/></g><path fill="#ff955d" d="M31 87V78q0-20 19-20t19 20v9Z"/><circle cx="50" cy="50" r="13" fill="#ffda70"/>',
  Myself:'<circle cx="50" cy="23" r="17" fill="ivory"/><path d="M44 26q6 7 12 0M44 19h.1M56 19h.1"/><path fill="#ffcd43" d="M23 89V64q0-20 27-20t27 20v25Z"/><g class="point"><path d="M26 52Q-3 98 40 72" stroke-width="12"/><path fill="ivory" d="M32 68l8-10 15 5-13 4 4 6-10 5Z"/></g>',
  Shopkeeper:'<path fill="ivory" d="M15 26h70v61H15Z"/><path fill="#72d9c0" d="M29 77q0-20 21-20t21 20"/><circle cx="50" cy="47" r="12" fill="#ffd396"/><path fill="#ff845f" d="M16 11h68l9 18q-6 14-17 2-9 10-17 0-9 10-18 0-8 10-17 0-10 12-17-2Z"/><path d="M29 13l-4 15m17-15-1 15m17-15 1 15m12-15 4 15" stroke="ivory" stroke-width="8"/><path d="M9 73h82v16H9Z" fill="#ffbf47"/>',
  "Paper or cardboard":'<path fill="#eda963" d="M12 22h57v67H12Z"/><path fill="ivory" d="M30 10h39l16 16v51H30Z"/><path d="M69 10v17h16M41 40h29M41 51h29M41 62h18"/>',
  "Wood or laminate":'<path fill="#f9c87b" d="M6 55 66 15l28 16v17L34 88 6 72Z"/><path d="M6 55l28 17 60-41M34 72v16M23 56q27-9 42-31M42 56l26-16" stroke-width="3"/><ellipse cx="20" cy="71" rx="6" ry="3"/>',
  "Leather or rexine":'<path fill="#bb7048" d="M12 23 67 8v27H12Z"/><rect x="9" y="23" width="78" height="61" rx="9" fill="#b86340"/><rect x="16" y="30" width="64" height="47" rx="4" stroke="ivory" stroke-width="2" stroke-dasharray="4 5"/><rect x="58" y="42" width="35" height="22" rx="8" fill="#ed985a"/><circle cx="69" cy="53" r="3" fill="gold"/>',
  Fabric:'<path fill="#fe8b8b" d="M9 27 69 9l22 62-61 20Z"/><path d="M26 26l17 56M47 20l17 56M17 44l55-17M25 66l53-17" stroke="#ffefe0" stroke-width="7"/><path stroke-dasharray="3 6" d="M16 30 66 16l18 51-51 17Z" stroke-width="2"/>',
  Rubber:'<circle cx="50" cy="50" r="40" fill="#455266"/><circle cx="50" cy="50" r="31" stroke="#a5b4c7" stroke-width="8" stroke-dasharray="4 10"/><circle cx="50" cy="50" r="19" fill="var(--tile)"/>',
  Plastic:'<path fill="#98dffb" d="M39 24Q40 35 27 42v41q23 10 46 0V42Q60 35 61 24Z"/><path d="M28 47h44v20H28Z" fill="ivory"/><rect x="36" y="9" width="28" height="15" rx="4" fill="#3f89db"/><path d="M38 74h24"/>',
  Metal:'<path fill="#b5c2cd" fill-rule="evenodd" d="M12 36 30 10h40l18 26v27L70 89H30L12 63ZM34 36a16 13 0 1 0 32 0 16 13 0 1 0-32 0"/><path d="M12 36l18 26h40l18-26M30 62v27m40-27v27"/>',
  "Glass or ceramic":'<path fill="#aee8ff" d="M12 12h45l-6 58H18Z"/><path stroke="white" d="M23 22l3 31"/><path fill="ivory" d="M38 43h36v7q30-1 8 24h-9q-2 13-18 13T38 74Z"/><path d="M74 50v23M47 55h18"/>',
  Other:'<path fill="ivory" d="M10 23h80v51H48L27 89V74H10Z"/><path stroke-width="10" d="M32 49h.1m18 0h.1m18 0h.1"/>',
  "Hot glue":'<path d="M13 33h76" stroke-width="10"/><path fill="#ffbb38" d="M17 23h58v24H59l8 35H48L37 47H17Z"/><path d="M20 47 10 69h20M57 82q15 16 34 0"/>',
  "Loose glue":'<rect x="18" y="25" width="64" height="62" rx="10" fill="ivory"/><rect x="15" y="13" width="70" height="18" rx="4" fill="#94a4b7"/><path fill="#76cbfa" d="M50 41Q24 74 50 74T50 41Z"/>'
};
occasionArt.Others = occasionArt.Other;

const packPhotos = {
  Fevibond:"fevibond", "Camel Paste":"camel", Araldite:"araldite",
  "Fevicol MR":"fevicol", Fevikwik:"fevikwik", "Loctite 495":"loctite", Dendrite:"dendrite"
};

const reactions = {"Still holding":"😄","Came apart later":"😕","Didn’t stick":"😞","Too soon to tell":"🤔"};
// Display the actual wordmarks from the supplied packs. Each viewport uses
// original image coordinates, centred on the printed brand.
const brandMarks = {
  Fevibond:["fevibond",225,225,113,144,68,18,-90],
  Fevicol:["fevicol",241,321,120,157,61,35,0],
  Fevikwik:["fevikwik",241,321,119,218,120,34,-90],
  Dendrite:["dendrite",200,300,81,178,118,31,8],
  Araldite:["araldite",241,275,114,101,171,33,0],
  Camel:["camel",241,321,68,127,72,28,-20],
  Loctite:["loctite",447,447,224,282,100,24,0]
};
function brandTile(label) {
  if(label===NONE) return tilePicture("Nothing else");
  const [file,w,h,x,y,width,height,angle]=brandMarks[label];
  return `<svg class="brand-mark" aria-hidden="true" viewBox="${-width/2} ${-height/2} ${width} ${height}">
    <svg x="${-width/2}" y="${-height/2}" width="${width}" height="${height}" overflow="hidden">
      <image href="packs/${file}.png" width="${w}" height="${h}" transform="translate(${width/2} ${height/2}) rotate(${angle}) translate(${-x} ${-y})"/>
    </svg>
  </svg>`;
}

Object.assign(reactions,{
  "Shop display":"🏪","Family or friends":"👪","Repair professional":"🧰","School or college":"🎓",
  Workplace:"💼","TV or print":"📺","Online or social media":"📱",
  "Very confident":"😎","Somewhat confident":"🙂","Not very confident":"😕","Not at all confident":"😟",
  Yes:"👍",No:"👎","Stationery shop":"✏️","Hardware shop":"🔨","Craft shop":"🎨",
  "General store":"🏪",Supermarket:"🛒",Online:"📱",
  "Works on the material":"🧩","Strong hold":"💪","Quick drying":"⏱️","Easy to use":"👌",
  Availability:"🏪","Recommended to me":"💬","Familiar product":"⭐","Someone else chose":"👥",
  "Make a model or project":"🏗️","Art or craft":"🎨","Decorate or customise":"🎀",
  "Build or assemble something":"🧱","Repair something":"🛠️",
  "Very satisfied":"😍",Satisfied:"🙂",Neither:"😐",Dissatisfied:"🙁","Very dissatisfied":"😣",
  "Weak hold":"💔","Slow drying":"⏳","Mess or stains":"🎨","Dries in the pack":"🧴",
  "No need for it":"🤷","Prefer another glue":"⭐","Unsure how to use it":"❓","Switched methods":"🔄",
  "No further need":"✅","Switched products":"🔄","Poor results":"💔","Couldn’t find it":"🔍","Others handle the work":"👥",
  Repair:"🛠️", "Arts and crafts":"🎨",
  [recent]:"📅", [past]:"🕰️", [never]:"🙅", [unsure]:"🤔",
  "Lower price":"🏷️","Free sample":"🎁","See it work":"👀","Someone I trust suggests it":"🤝",Nothing:"✋",
  Price:"💰","Bond strength":"💪","Long-lasting result":"🛡️","Drying time":"⏱️","Easy application":"👌","Clean finish":"✨"
});

function tilePicture(label) {
  if (reactions[label]) return `<span class="reaction" aria-hidden="true">${reactions[label]}</span>`;
  const photo = packPhotos[label];
  if (photo) return `<img src="packs/${photo}.png" alt="" draggable="false">`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${occasionArt[label]}</svg>`;
}

function occasionTiles(screen,q,options,value,back,choose) {
  const many = q.type==="multi";
  let picked = many ? [...(value||[])] : value ? [value] : [];
  let pending = false;
  screen.oninput = screen.onchange = null;
  const grid = ({F13:"frustrations",F06:"barriers",S05:"story-reasons",F10:"last-use",F12:"use-reasons",F05:"satisfaction",F14:"lapse",F09:"sources",F03:"samples expected",F18:"confidence",F07:"purchase",F15:"outlets",F01:"brands",S04:"recap",F02:"recency",X04:"trial",P04:"priorities",P05:"finalists",S1:"shoe-actions",S1p:"packs",S2p:"packs",S1alt:"methods",S2alt:"methods",L02:"samples",L03:"packs",L08:"alternatives",L05:"outcomes"})[q.id] || (q.storyTile ? "shoe-follow" : "people");
  screen.innerHTML = `<div class="occasion">
    <button class="previous" id="back">← Back</button>
    <h2 id="prompt" tabindex="-1">${esc(q.text)}</h2>
    ${q.id==="S05" ? `<p class="context">${s.answers.S04==="Repair"?"Shoe repair":"Scrapbook"} · ${esc(q.context(s.answers))}</p>` : ""}
    ${q.id==="F02"||q.max?`<p>${esc(q.hint)}</p>`:many?'<p>Tap all that apply.</p>':""}
    ${q.max?'<div id="coins" role="status"></div>':""}
    ${q.id==="S1"?walkingScene(q.avatar):q.id==="S2p"?albumScene(q.avatar):""}
    <div class="choices ${grid}">${options.map(label=>`
      <button class="pick" aria-label="${esc(label)}" aria-pressed="${picked.includes(label)}">
        ${q.id==="F01"?brandTile(label):tilePicture(label)}
        ${q.id==="F01" && label!==NONE ? "" : `<span>${esc(label)}</span>`}
      </button>`).join("")}</div>
    ${many?'<div class="actions"><button class="btn btn-primary" id="next">Continue <span>→</span></button></div>':""}</div>`;
  const replay = screen.querySelector("#replay");
  if (replay) replay.onclick = () => {
    if (pending) return;
    for (const animation of screen.querySelector(".stage").getAnimations({subtree:true})) {
      animation.currentTime = 0;
      animation.play();
    }
  };
  const buttons = screen.querySelectorAll(".pick");
  const next = screen.querySelector("#next");
  function showStars(message="") {
    if(!q.max) return;
    $("coins").innerHTML = [1,2,3].map(n=>`<b aria-hidden="true" class="${n<=picked.length?"placed":""}">★</b>`).join("")+
      `<small>${message || picked.length+" of 3 placed"}</small>`;
  }
  showStars();
  if (many) {
    next.disabled = !picked.length;
    next.onclick = () => choose(picked);
  }
  screen.querySelector("#back").onclick = () => { if (!pending) back(); };
  const exclusive = q.id==="F03" ? unsure : q.id==="F01" ? NONE : "Nothing else";
  buttons.forEach((btn,i)=>btn.onclick = () => {
    if(pending) return;
    const label = options[i];
    if(!many) {
      picked = [label];
      pending = true;
      setTimeout(()=>choose(label),300);
    } else {
      if (picked.includes(label)) picked = picked.filter(v=>v!==label);
      else if (q.max && picked.length>=q.max) return showStars("Remove a star first");
      else if (label===exclusive) picked = [label];
      else picked = [...picked.filter(v=>v!==exclusive),label];
      showStars();
      next.disabled = !picked.length;
    }
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",picked.includes(options[j])));
  });
  screen.querySelector("h2").focus({preventScroll:true});
  window.scrollTo(0,0);
}

// Commit both answers together so revisiting the project updates its follow-ups.
function usageTiles(screen, groups, answers, back, submit) {
  const drafts = {};
  const counts = ["1","2–3","4+"];
  screen.oninput = screen.onchange = null;
  screen.innerHTML = `<div class="occasion usage">
    <button class="previous" id="back">← Back</button>
    ${groups.map((q,index)=>`
      <h2 id="${index?"project-prompt":"prompt"}" tabindex="-1">${esc(q.text)}</h2>
      <div class="choices ${index?"confirmation":"frequency"}" role="group" aria-labelledby="${index?"project-prompt":"prompt"}">
        ${q.options.map((label,i)=>`<button class="pick" aria-label="${esc(label)}">
          ${!index && counts[i] ? `<span class="count-icon" aria-hidden="true">${counts[i]}</span>` : tilePicture(label)}
          <span>${esc(label)}</span></button>`).join("")}
      </div>`).join("")}
    <div class="actions"><button id="next" class="btn btn-primary" disabled>Continue <span>→</span></button></div>
  </div>`;
  const next = $("next");
  screen.querySelectorAll(".choices").forEach((grid,index)=>{
    const q = groups[index];
    const buttons = grid.querySelectorAll(".pick");
    function select(label) {
      drafts[q.id] = label;
      buttons.forEach((button,i)=>button.setAttribute("aria-pressed",q.options[i]===label));
      next.disabled = !groups.every(item=>drafts[item.id]);
    }
    buttons.forEach((button,i)=>button.onclick=()=>select(q.options[i]));
    select(answers[q.id]);
  });
  $("back").onclick = back;
  next.onclick = ()=>submit(drafts);
  $("prompt").focus({preventScroll:true});
  window.scrollTo(0,0);
}
