// Keep hypothetical choices separate from reported glue use.
function storyQuestions(products,avatar) {
  const repair = "Try to fix it myself";
  const route = (id, text, options, show, extra={}) =>
    Q(id,id.startsWith("S2")?"album":"shoe",text,options,{show,storyTile:true,avatar,...extra});
  return [
    route("S1","Your shoe sole comes loose. What would you do?",
      ["Go to a cobbler","Buy a new pair",repair],()=>true),
    route("S1p","Which glue would you try?",
      [...products,"Hot glue","Loose glue","Other"],a=>a.S1===repair,{random:products.length}),
    route("S1alt","What else would you consider for the shoe?",
      ["Sewing","Tape","Rubber bands","Stapler","Another glue","Other","Nothing else"],a=>!!a.S1p,{type:"multi"}),
    route("S1why","Why wouldn’t you fix it yourself?",
      ["I don’t know how","It might not hold","No time","No tools or glue","I’d rather leave it to a pro","Other"],
      a=>a.S1==="Go to a cobbler"),
    route("S1new","Why buy a new pair instead of fixing these?",
      ["Too worn out","It might not hold","Not worth the cost","No time","I wanted new shoes","Other"],
      a=>a.S1==="Buy a new pair"),
    route("S2p","Which glue would you try for the scrapbook photos?",
      [...products,"Hot glue","Loose glue","Other"],()=>true,{random:products.length}),
    route("S2alt","What else would you consider for the photos?",
      ["Tape","Photo corners","Stapler","Paper clips","Another glue","Other","Nothing else"],
      a=>!!a.S2p,{type:"multi"})
  ];
}

Object.assign(occasionArt,{
  "Go to a cobbler":`<path fill="#ad633d" d="M13 43h24q7 19 38 19 13 0 13 16H13Z"/><path d="M13 84h75M38 50l-4 6m12 0-3 6"/>
    <g transform="rotate(31 55 25)"><rect x="51" y="18" width="10" height="37" rx="3" fill="#ffbc4f"/><path fill="#aabac6" d="M35 10h30l12 10H35Z"/></g>`,
  "Buy a new pair":`<path fill="ivory" d="M17 32h66l6 56H11Z"/><path d="M34 39V24a16 16 0 0 1 32 0v15"/>
    <path fill="#ff795f" d="M26 52h14q8 11 25 11 10 0 10 11H26Z"/><path d="M27 73h48"/>`,
  "Try to fix it myself":`
    <path fill="#adbfcf" d="M58 43Q48 10 79 11L66 25l10 10 14-14q2 31-29 25L26 85Q9 92 12 72Z"/>
    <path fill="#ff855b" d="M9 17l8-8 12 6 2 8 34 34-8 8-34-34-8-2Z"/>
    <path fill="#ffbe45" d="M47 64l17-17 23 23q9 16-9 20Z"/>`,
  "Another glue":occasionArt["Loose glue"]
});
Object.assign(reactions,{
  "I don’t know how":"🤷","It might not hold":"🤔","No time":"⏰","No tools or glue":"🧰",
  "I’d rather leave it to a pro":"🧑‍🔧","Too worn out":"🥾","Not worth the cost":"💸","I wanted new shoes":"👟"
});

function walkingScene(avatar) {
  const scale = avatar[2];
  const leg = (side,shade)=>`<g class="stride ${side}">
    <path d="M0 0L4 26" stroke="${shade}" stroke-width="13"/>
    <g class="shin"><path d="M4 26L0 51" stroke="${shade}" stroke-width="12"/>
    <path d="M-7 48H6l14 7q5 2 4 7H-8Z" fill="#ff704d" stroke-width="2.5"/>
    <path d="M-6 59h27" stroke="ivory" stroke-width="3"/></g></g>`;
  return `<div class="stage shoe-film">
    <svg class="walk" viewBox="0 0 360 200" aria-hidden="true">
     <g stroke="#182638" stroke-linejoin="round" stroke-linecap="round" stroke-width="3" fill="none">
      <circle cx="52" cy="39" r="19" fill="#ffd460"/>
      <path fill="#fffaf0" d="M185 45q-4-13 14-13 10-22 29-6 22-2 21 19Z"/>
      <path fill="#72c59a" d="M-2 161v-26q22-34 52-9 27-8 34 35m170 0q5-36 36-27 27-43 73-13v40"/>
      <path fill="#f8d99a" d="M-4 161h368v44H-4Z"/><path d="M18 185h45m155-9h36m53 11h15" stroke="#d69b51"/>
      <g class="walker"><g transform="translate(0 ${61*(1-scale)}) scale(${scale})"><g class="bounce">
       <path class="swing far" d="M9-39l14 22 14-4" stroke="#425368" stroke-width="10"/>
       ${leg("far","#425368")}${leg("near","#182638")}
       <g transform="translate(0 -47) scale(.56)">${character(...avatar)}</g>
       <path class="swing near" d="M-9-39l-16 20 10 17" stroke-width="10"/>
      </g></g></g>
     </g>
    </svg>${illustration("S1")}
    <button id="replay" aria-label="Replay animation">↻</button></div>`;
}

occasionArt["Photo corners"] = '<rect x="14" y="14" width="72" height="72" fill="ivory"/><path fill="#76d9ce" d="M24 24h52v52H24z"/><path fill="#ff8a63" d="M12 12h23L12 35ZM88 12H65l23 23ZM12 88h23L12 65ZM88 88H65l23-23Z"/>';
occasionArt["Paper clips"] = '<path stroke-width="7" d="M80 40 43 82C21 104-6 75 15 53L52 13C70-5 95 17 77 36L39 76Q23 84 25 66L59 30"/>';
function albumStamp(){
  return '<svg viewBox="0 0 100 80" width="62" aria-hidden="true"><g stroke="#182638" stroke-width="4" stroke-linejoin="round"><path fill="ivory" d="M5 12Q25 5 50 15 75 5 95 12V70Q75 63 50 73 25 63 5 70ZM50 15V73"/><path fill="#ffa444" d="M14 23h27v25H14Z"/><path fill="#8ddcd9" d="M59 30h27v25H59Z"/></g></svg>';
}

function albumScene(avatar) {
  const scale=avatar[2], top=75+(1-scale)*52;
  return `<div class="stage album-film" style="--shoulder:${180+18*scale}px ${top+11}px"><svg viewBox="0 0 360 206" role="img" aria-label="You paste a photo into an open scrapbook.">
    <g stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <path fill="#d7c3ff" d="M-3 -3H363V210H-3Z"/>
      <path stroke="#fff8" stroke-width="5" d="M21 49l32-32M33 59l15-15M303 95l25-25"/>
      <g transform="translate(180 ${top}) scale(${scale*.84})">${character(...avatar)}</g>
      <path fill="#f3b56f" d="M-3 115H363V210H-3Z"/>
      <path d="M21 170h42m233 18h40M19 130h23" stroke="#d28c49"/>
      <rect x="77" y="124" width="206" height="76" rx="7" fill="#219d8c"/>
      <path fill="ivory" d="M84 119Q125 112 180 123Q235 112 276 119V191Q232 184 180 195Q128 184 84 191ZM180 123V195"/>
      <path d="M176 133h8m-8 15h8m-8 15h8m-8 15h8"/>
      <g transform="rotate(-7 130 149)"><rect x="103" y="127" width="53" height="42" fill="#81d3f8"/>
        <circle cx="141" cy="138" r="6" fill="#ffd555" stroke="none"/>
        <path fill="#86db95" d="M103 156l16-17 15 14 9-8 13 12v12h-53Z"/></g>
      <path d="M112 180h35" stroke="#db7464"/>
      <path stroke-width="13" d="M${180-18*scale} ${top+11}Q87 70 89 147"/>
      <path class="album-arm" stroke-width="13" d="M${180+18*scale} ${top+11}Q278 69 277 113"/>
      <g class="snapshot">
        <rect x="199" y="127" width="58" height="53" rx="2" fill="white"/>
        <path fill="#ffbd68" d="M205 133h46v36h-46Z"/>
        <circle cx="229" cy="149" r="9" fill="#ffee9e" stroke="none"/>
        <path d="M205 157q6-4 12 0t12 0t12 0t10 0v12h-46Z" fill="#64d4d4"/>
      </g>
      <path class="album-finger" d="M277 113h.1" stroke-width="15"/>
      <path class="sparkles" d="M205 116l-5-8m24 6v-10m20 12 6-9" stroke="#ffe642" stroke-width="5"/>
    </g></svg><button id="replay" aria-label="Replay animation">↻</button></div>`;
}
