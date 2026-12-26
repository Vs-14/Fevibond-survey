// Original icons share the opening tiles' outline and palette.
const occasionArt = {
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
  "Not sure":'<circle cx="50" cy="50" r="39" fill="ivory"/><path stroke-width="8" d="M36 38c0-21 36-17 28 3-4 10-14 7-14 18m0 13v1"/>',
  "Hot glue":'<path d="M13 33h76" stroke-width="10"/><path fill="#ffbb38" d="M17 23h58v24H59l8 35H48L37 47H17Z"/><path d="M20 47 10 69h20M57 82q15 16 34 0"/>',
  "Loose glue":'<rect x="18" y="25" width="64" height="62" rx="10" fill="ivory"/><rect x="15" y="13" width="70" height="18" rx="4" fill="#94a4b7"/><path fill="#76cbfa" d="M50 41Q24 74 50 74T50 41Z"/>'
};
occasionArt.Others = occasionArt.Other;

function packArt(name) {
  const [shape,base,band,cap] = {
    Fevibond:["tube","#ffdb39","#b52022","#ffdd46"],
    Dendrite:["tube","#f24b38","#192740","#fff"],
    Fevicol:["bottle","white","#15529c","#fa882b"],
    Fevikwik:["sachet","#ffdb34","#124290","#215cb0"],
    Araldite:["pair","#ebf1fa","#134b90","#ff5937"],
    Camlin:["stick","#f67b38","#b82231","#ffbe38"],
    UHU:["stick","#ffe232","#191923","#161b26"],
    Loctite:["bottle","#b3bdcc","#ce2429","#1457ac"]
  }[name];
  const outline = {
    tube:'<path d="M23 8h54l-8 68H31Z"/><path d="M23 15h54"/>',
    bottle:'<path d="M38 25q0 8-15 14v45q0 8 8 8h38q8 0 8-8V39Q62 33 62 25Z"/>',
    stick:'<rect x="29" y="21" width="42" height="71" rx="5"/><path d="M29 81h42"/>',
    sachet:'<path d="M21 7h58v86H21Z"/><path d="M21 16h58M21 85h58"/>',
    pair:'<path d="M19 17h30l-3 73H23ZM51 17h30l-4 73H55Z"/><path d="M51 17h30l-4 73H55Z" fill="#77b6fd"/>'
  };
  const lid = {
    tube:'<rect x="36" y="76" width="28" height="16" rx="3"/>',
    stick:'<rect x="27" y="7" width="46" height="22" rx="4"/>',
    bottle:'<path d="M35 26V16h8l3-10h8l3 10h8v10Z"/>',
    sachet:'<path d="M21 7h58v9H21Z"/>',
    pair:'<path d="M25 17V6h17v11Zm33 0V6h17v11Z"/>'
  };
  return `<g stroke-width="3"><g fill="${base}">${outline[shape]}</g><g fill="${cap}">${lid[shape]}</g>
    <g transform="translate(50 ${shape==="bottle"?56:47}) rotate(-7)">
    <rect x="-36" y="-12" width="72" height="24" rx="3" fill="${band}" stroke-width="2"/>
    <text text-anchor="middle" y="5" font-size="${name.length>6?13:16}" font-weight="900" fill="white" stroke="none">${name}</text></g></g>`;
}

function occasionTiles(screen,q,options,value,back,choose) {
  const many = q.type==="multi";
  let picked = many ? [...(value||[])] : value ? [value] : [];
  let pending = false;
  screen.oninput = screen.onchange = null;
  const grid = many ? "samples" : q.id==="L03" ? "packs" : "people";
  screen.innerHTML = `<div class="occasion">
    <button class="previous" id="back">← Back</button>
    <h2 id="prompt" tabindex="-1">${esc(q.text)}</h2>
    ${many?'<p>Tap all that apply.</p>':""}
    <div class="choices ${grid}">${options.map(label=>`
      <button class="pick" aria-pressed="${picked.includes(label)}">
        <svg viewBox="0 0 100 100" aria-hidden="true" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${occasionArt[label] || packArt(label)}</svg>
        <span>${esc(label)}</span>
      </button>`).join("")}</div>
    ${many?'<div class="actions"><button class="btn btn-primary" id="next">Continue <span>→</span></button></div>':""}</div>`;
  const buttons = screen.querySelectorAll(".pick");
  const next = screen.querySelector("#next");
  if (many) {
    next.disabled = !picked.length;
    next.onclick = () => choose(picked);
  }
  screen.querySelector("#back").onclick = () => { if (!pending) back(); };
  buttons.forEach((btn,i)=>btn.onclick = () => {
    if(pending) return;
    const label = options[i];
    if(!many) {
      picked = [label];
      pending = true;
      setTimeout(()=>choose(label),300);
    } else {
      if (picked.includes(label)) picked = picked.filter(v=>v!==label);
      else if (label===unsure) picked = [label];
      else picked = [...picked.filter(v=>v!==unsure),label];
      next.disabled = !picked.length;
    }
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",picked.includes(options[j])));
  });
  screen.querySelector("h2").focus({preventScroll:true});
  window.scrollTo(0,0);
}
