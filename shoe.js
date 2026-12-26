// Keep hypothetical choices separate from reported glue use.
function shoeQuestions(products) {
  const repair = "Try to fix it myself";
  const route = (id, text, options, show, extra={}) =>
    Q(id,"shoe",text,options,{show,shoe:true,...extra});
  return [
    route("S1","Your shoe sole comes loose. What would you do?",
      ["Go to a cobbler","Buy a new pair",repair],a=>!uses(a)),
    route("S1p","Which glue would you try?",
      [...products,"Hot glue","Loose glue","Other"],a=>a.S1===repair,{random:products.length}),
    route("S1alt","What would you try instead?",
      ["Sewing","Tape","Rubber bands","Stapler","Another glue","Other"],a=>a.S1p==="Other"),
    route("S1why","Why wouldn’t you fix it yourself?",
      ["I don’t know how","It might not hold","No time","No tools or glue","I’d rather leave it to a pro","Other"],
      a=>a.S1==="Go to a cobbler"),
    route("S1new","Why buy a new pair instead of fixing these?",
      ["Too worn out","It might not hold","Not worth the cost","No time","I wanted new shoes","Other"],
      a=>a.S1==="Buy a new pair")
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

function walkingScene() {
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
      <g class="walker"><g class="bounce">
       <path class="swing far" d="M0-39l6 24 15 8" stroke="#425368" stroke-width="10"/>
       ${leg("far","#425368")}${leg("near","#182638")}
       <path d="M-13 2v-36q1-19 24-11l5 47Z" fill="#ffcb43"/>
       <circle cx="3" cy="-69" r="19" fill="#182638"/><path d="M12-73v2m-4 9q5 3 9-1" stroke="ivory"/>
       <path class="swing near" d="M0-39l-6 23 13 13" stroke-width="10"/>
      </g></g>
     </g>
    </svg>${illustration("S1")}
    <button id="replay" aria-label="Replay animation">↻</button></div>`;
}
