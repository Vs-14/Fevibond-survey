// The three-screen prototype keeps its answers in memory only.
function startOpening(screen, welcome) {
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
  const symbol = `<g stroke-width="6"><circle cx="50" cy="63" r="22" fill="ivory"/>
    <path d="M50 41V10M36 18l28 16M36 34l28-16"/></g>`;
  const travel = `<path d="M40 30V18h20v12M33 78v6m34-6v6" stroke-width="6"/>
    <rect x="14" y="30" width="72" height="48" rx="9" fill="#ffbd48"/>
    <path d="M30 32v44m40-44v44"/>
    <path d="m42 49 15-5 5 13-15 5z" fill="ivory"/>
    <path d="M74 13v11m-6-6h12M21 17v6m-3-3h6" stroke-width="3"/>`;
  const steps = [
    {key:"gender", title:"What’s your gender?", options:["Male","Female","Non-binary","Prefer not to say"],
      art:[person(false),person(true),symbol]},
    {key:"age", title:"Which age group are you in?",
      options:["Under 13","13–17","18–24","25–34","35–44","45–54","55–64","65+"]},
    {key:"place", title:"What connects you to Jamshedpur?",
      options:["I live here","I study here","I live and study here","Neither"],
      art:[house,cap,`<g transform="translate(0 16) scale(.72)">${house}</g>
        <g transform="translate(37 -1) scale(.65)">${cap}</g>`,travel]}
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
      const icon = step.art?.[i];
      return `<button class="pick" aria-pressed="${answers[index]===i}">
        ${icon ? `<svg aria-hidden="true" viewBox="0 0 100 100" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>` : ""}
        <span>${label}</span></button>`;
    }).join("");
    screen.innerHTML = `<div class="stephead">
      <button class="previous" id="previous" aria-label="Go back">← Back</button>
      <small>About you</small>
      <div class="dots" role="img" aria-label="Step ${index+1} of 3">
        ${steps.map((_,j)=>`<b class="${j===index?'here':j<index?'past':''}"></b>`).join("")}
      </div></div>
      <h2 tabindex="-1">${step.title}</h2>
      <div class="choices ${step.key}">${tiles}</div>
      <div class="endline" aria-live="polite"></div>`;
    const back = screen.querySelector("#previous");
    back.onclick = () => { if (!pending) show(index-1); };
    const buttons = screen.querySelectorAll(".pick");
    buttons.forEach((button,i)=>{
      button.onclick = () => {
        if(pending) return;
        answers[index]=i;
        buttons.forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
        if(index === steps.length-1){
          const end = screen.querySelector(".endline");
          end.innerHTML = 'End of preview <button class="previous">Start over ↻</button>';
          end.querySelector("button").onclick=()=>show(-1);
        } else {
          pending=true;
          setTimeout(()=>show(index+1),300);
        }
      };
    });
    screen.querySelector("h2").focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  show(0);
}
