// This preview keeps its answers in memory only.
function startOpening(screen, welcome, proceed) {
  const house = `<path fill="#fffaf0" d="M22 46v34h56V46L50 21Z"/>
    <path fill="#ff785b" d="M65 28V15h10v24M10 48 50 13l40 35-7 8-33-28-33 28z"/>
    <path fill="#ffc844" d="M42 80V56h16v24"/><path d="M11 81h78"/>`;
  const cap = `<path fill="#54c8a8" d="M22 45v21q28 19 56 0V45Z"/>
    <path fill="#fffaf0" d="M5 40 50 20l45 20-45 21Z"/>
    <path d="m50 40 36 4v24"/><path fill="#ffbe2d" d="M82 78l4-16 6 16z"/>
    <circle cx="50" cy="40" r="4" fill="#ffc844"/>`;
  const person = dress => `<g stroke-width="6">
    <path d="M42 62v22m16-22v22M32 40l-9 19M68 40l9 19"/>
    ${dress ? '<path fill="ivory" d="M41 37h18l10 31H31z"/>' : '<rect x="37" y="36" width="26" height="29" rx="7" fill="ivory"/>'}
    <circle cx="50" cy="20" r="10" fill="currentColor"/>
    </g>`;
  const work = `<path d="M37 31V20q0-3 3-3h20q3 0 3 3v11" stroke-width="6"/>
    <rect x="12" y="31" width="76" height="51" rx="8" fill="#f69645"/>
    <path d="M12 48q38 19 76 0V37q0-6-7-6H19q-7 0-7 6z" fill="#ffcc43"/>
    <rect x="43" y="52" width="14" height="13" rx="3" fill="ivory"/>`;

  // Walking figures share a baseline. The age label remains the accessible name.
  const stages = [
    [.69, `<path d="M39 16q11-19 24-2l9 1" fill="var(--accent)"/>
      <path d="M70 56Q90 16 76 19" stroke-width="2"/>
      <ellipse cx="80" cy="10" rx="9" ry="12" fill="var(--accent)"/>`],
    [.83, `<rect x="22" y="32" width="17" height="29" rx="6" fill="var(--accent)"/>
      <path d="M24 47h12M36 31q14-14 20 9" stroke-width="3"/>`],
    [.91, `<path d="M28 10 52 2l25 8-25 8z" fill="var(--accent)" stroke-width="3"/>
      <path d="M30 11v16" stroke-width="3"/>`],
    [.96, `<path d="M26 48v7" stroke-width="4"/><rect x="10" y="54" width="30" height="21" rx="4" fill="var(--accent)"/>
      <path d="M12 61h26m-13 0v3" stroke-width="3"/>`],
    [.96, `<path d="M45 28h14l-5 7 1 12-6 5-3-6 4-11z" stroke="none" fill="var(--accent)"/>`],
    [.93, `<path d="M40 13 42 4l10 2 8-2 5 9z" fill="var(--accent)" stroke-width="3"/>
      <path d="M35 14h35" stroke-width="4"/>`],
    [.95, `<path d="M40 14q2-15 18-9l5 4q-11-3-19 12z" stroke="none" fill="ivory"/>
      <path d="M53 16h12" stroke-width="2" stroke="ivory"/>`],
    [.89, `<path d="M41 18q-5-14 10-15 9-1 12 7-11-3-20 9Z" fill="ivory" stroke-width="3"/>
      <path d="M69 48q4-10 10-2l3 43" stroke-width="5"/>`]
  ];
  function walker([scale,detail],i) {
    const skirt = answers[0] === 1;
    const stride = i===0 ? "M48 54 36 73 18 67M49 54 63 66 68 87" :
      "M48 54 42 73 26 86M49 54 60 71 66 90";
    return `<g class="walker" transform="translate(${50*(1-scale)} ${95*(1-scale)}) scale(${scale})">
      <g stroke-width="10"><path d="${stride}"/>
      <path d="M48 32 29 40 26 50M52 34 62 49 72 45"/></g>
      <path fill="currentColor" d="${skirt ? 'M45 29q7-5 13 2l6 30H31Z' : 'M43 30q7-5 15 1l-2 26H40Z'}"/>
      <circle cx="52" cy="16" r="11" fill="currentColor"/>
      ${skirt && i!==2 ? '<circle cx="40" cy="12" r="5" fill="currentColor"/>' : ''}
      ${detail}
    </g>`;
  }
  const steps = [
    {key:"gender", title:"What’s your gender?", options:["Male","Female","Prefer not to say"],
      art:[person(false),person(true)]},
    {key:"age", title:"Which age group are you in?",
      options:["Under 13","13–17","18–24","25–34","35–44","45–54","55–64","65+"]},
    {key:"place", title:"What connects you to Jamshedpur?",
      options:["I live here","I study here","I live and study here","I work here"],
      art:[house,cap,`<g transform="translate(0 16) scale(.72)">${house}</g>
        <g transform="translate(37 -1) scale(.65)">${cap}</g>`,work]},
    {key:"glue", title:"Have you used glue in the last 12 months?", options:["Yes","No"]}
  ];
  const answers = [];
  let pending = false;

  function show(index) {
    pending = false;
    if (index < 0) {
      screen.classList.remove("opening");
      welcome();
      document.getElementById("start").focus({preventScroll:true});
      return;
    }
    const step = steps[index];
    screen.classList.add("opening");
    const tiles = step.options.map((label,i)=>{
      const icon = step.key === "age" ? walker(stages[i],i) : step.art?.[i];
      return `<button class="pick" aria-pressed="${answers[index]===i}">
        ${icon ? `<svg aria-hidden="true" viewBox="0 0 100 100" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>` : ""}
        <span>${label}</span></button>`;
    }).join("");
    screen.innerHTML = `<div class="stephead">
      <button class="previous" id="previous" aria-label="Go back">← Back</button>
      <small>About you</small>
      <div class="dots" role="img" aria-label="Step ${index+1} of ${steps.length}">
        ${steps.map((_,j)=>`<b class="${j===index?'here':j<index?'past':''}"></b>`).join("")}
      </div></div>
      <h2 tabindex="-1">${step.title}</h2>
      ${step.key==="glue" ? glueScene(answers[0], answers[1], ...stages[answers[1]]) : ""}
      <div class="choices ${step.key}">${tiles}</div>
      <div class="endline" aria-live="polite"></div>`;
    const scene = screen.querySelector(".glue-scene");
    if(scene) poseGlue(scene,false,0);
    const back = screen.querySelector("#previous");
    back.onclick = () => { if (!pending) show(index-1); };
    const buttons = screen.querySelectorAll(".pick");
    buttons.forEach((button,i)=>{
      button.onclick = () => {
        if(pending) return;
        answers[index]=i;
        buttons.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
        pending=true;
        if(scene){
          playGlue(scene,i===0,()=>{
            screen.classList.remove("opening");
            const [gender,age,place] = answers;
            proceed({
              D02:["Man","Woman","Prefer not to say"][gender],
              D01:age===0?"Below 13":age===7?"65 and above":steps[1].options[age],
              D00:steps[2].options[place],
              U01:step.options[i]
            },()=>show(index));
          });
        } else {
          setTimeout(()=>show(index+1),300);
        }
      };
    });
    screen.querySelector("h2").focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  show(0);
}

// The rebuilt consumer flow uses a single tap for the last occasion.
function projectTiles(screen, selected, back, choose) {
  const tiles = [
    ["Art & craft", "Paint, collage or paper craft", `
      <path fill="ivory" d="M48 16C7 12-2 74 39 82Q63 85 55 67Q49 53 69 55C96 59 81 18 48 16Z"/>
      <circle cx="27" cy="48" r="6" fill="#ff7964"/><circle cx="40" cy="31" r="6" fill="#ffcd43"/>
      <circle cx="34" cy="66" r="6" fill="#a991ff"/>
      <g class="brush"><path fill="#ffb34d" d="M53 59Q88 4 94 10T63 67Z"/>
      <path fill="ivory" d="M53 58l11 9-8 9-11-9Z"/>
      <path fill="#ff7964" d="M46 67Q35 68 36 81L30 87Q60 91 56 75Z"/></g>`],
    ["Repair", "Fix something broken", `
      <path fill="ivory" d="M13 39h50v9h12q24 0 10 22l-11 8H61q-2 10-14 10H31Q13 88 13 69Z"/>
      <path fill="#ffda70" d="M63 58h12q9 1-3 10h-9Z"/>
      <path d="M36 39l-6 13 13 8-9 13 6 14"/>
      <g class="patch" transform-origin="37 59"><rect x="14" y="50" width="46" height="18" rx="9" fill="#ff9679" transform="rotate(-22 37 59)"/>
      <path d="M32 61l10-4m-7-3 4 10" stroke="ivory"/></g>`],
    ["DIY projects", "Make, decorate or build", `
      <path fill="ivory" d="M20 44h60v42H20Z"/><path fill="#81decb" d="M31 86V59h17v27Z"/>
      <path fill="#ffcf42" d="M58 56h13v13H58Z"/>
      <path class="roof" fill="#ff886d" d="M8 44 50 12l42 32-7 9-35-26-35 26Z"/>`],
    ["Other", "Something else", `
      <path fill="ivory" d="M13 33Q13 19 29 19H71Q87 19 87 35V56Q87 72 71 72H49L28 87l4-15Q13 72 13 56Z"/>
      <circle class="dot" cx="33" cy="46" r="5" fill="#ffbc39"/>
      <circle class="dot" cx="50" cy="46" r="5" fill="#8de3ca"/>
      <circle class="dot" cx="67" cy="46" r="5" fill="#c2a8ff"/>`]
  ];
  screen.oninput = screen.onchange = null;
  screen.innerHTML = `<button class="previous" id="back">← Back</button>
    <h2 id="prompt" tabindex="-1">What did you use glue for last time?</h2>
    <div class="choices projects">${tiles.map(([label,hint,art])=>`
      <button class="pick" aria-pressed="${selected===label}">
        <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</svg>
        <span>${label}</span><span class="examples">${hint}</span>
      </button>`).join("")}</div>`;
  const buttons = screen.querySelectorAll(".pick");
  let pending = false;
  screen.querySelector("#back").onclick = () => { if (!pending) back(); };
  buttons.forEach((button,i)=>button.onclick = () => {
    if (pending) return;
    pending = true;
    buttons.forEach(b=>b.setAttribute("aria-pressed", b===button));
    setTimeout(()=>choose(tiles[i][0]), 300);
  });
  screen.querySelector("h2").focus({preventScroll:true});
  window.scrollTo(0,0);
}
