// A paper star, card and unbranded bottle keep both outcomes brand neutral.
function character(gender, age, scale, headwear) {
  const hair = gender === 1 && age !== 2
    ? '<circle cx="40" cy="12" r="5" fill="currentColor"/>' : '';
  const accessories = [
    '<path d="M150 135l8-21 9 21m24 0-8-21-9 21" stroke="#ffb633" stroke-width="6"/>',
    '<path d="M146 100q13-19 17 35m39-35q-13-19-17 35" stroke="#ffcd43" stroke-width="8"/>',
    '<path d="M146 96l28 24 28-24" stroke="ivory" stroke-width="7"/>',
    '<path d="M150 94l46 46" stroke="#d6bbff" stroke-width="9"/>',
    '<path fill="#ffcd43" d="M163 93h22l-7 10 6 29-10 10-10-10 6-29z"/>',
    '', '', ''
  ];

  const head = age===0 ? '<path d="M39 16q11-19 24-2l9 1" fill="#ffcb47"/>' :
    age===7 ? '<path d="M41 18q-5-14 10-15 9-1 12 7-11-3-20 9Z" fill="ivory" stroke-width="3"/>' :
    [2,5,6].includes(age) ? headwear : "";
  return `<g class="avatar" stroke-width="3.5" stroke="currentColor" fill="none">
      <path d="${gender===1?'M-19 1 Q0-11 19 1L48 94H-48Z':'M-30 80V14Q-30-2 0-2Q30-2 30 14V80Z'}" fill="currentColor"/>
      <g transform="translate(-112 -72) scale(2.15)">
       <circle cx="52" cy="16" r="11" fill="currentColor"/>${hair}${head}
       <path stroke="ivory" stroke-width="1.8" d="M48 16v1m8-1v1M49 21q3 3 6 0"/>
      </g>
      <g transform="translate(-174 -94)">${accessories[age]}</g>
    </g>`;
}

function glueScene(gender, age, scale, headwear) {
  const top = 94 + (1-scale)*66;
  return `<svg class="glue-scene" viewBox="0 0 350 230" aria-hidden="true" data-top="${top}">
   <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" fill="none">
    <path fill="#bdeedc" d="M0 0H350V230H0z" stroke="none"/>
    <path d="M21 54l39-39M30 75l15-15M274 80l46-46M290 87l30-30" stroke="#eafff3" stroke-width="6"/>
    <g transform="translate(174 ${top}) scale(${scale})">
      ${character(gender,age,scale,headwear)}
    </g>
    <path fill="#f2b86d" d="M-5 145h360v90H-5z"/>
    <path d="M-4 215h358M13 160h28m-14 8h26m235 32h36" stroke="#cf884d"/>
    <rect x="114" y="158" width="119" height="48" rx="5" fill="ivory"/>
    <path d="M123 165h101v34H123z" stroke-width="1.5" stroke-dasharray="4 4"/>
    <ellipse cx="91" cy="178" rx="29" ry="5" fill="#d59751" stroke="none"/>
    <g stroke-width="15">
      <path class="arm-left"/><path class="arm-right"/>
    </g>
    <ellipse class="dab" cx="174" cy="182" rx="0" ry="0" fill="#87ddff" stroke-width="2"/>
    <path class="stream" d="M0 0" stroke="#56bada" stroke-width="6"/>
    <g class="bottle">
      <g class="squeeze">
        <path fill="ivory" d="M-19 19v-29q0-9 11-13H8q11 4 11 13v29q0 5-5 5h-28q-5 0-5-5Z"/>
        <path fill="#ff805b" d="M-19-8h38V13h-38Z"/>
        <path fill="white" d="M0-5q-12 13 0 15Q12 8 0-5Z" stroke-width="2"/>
        <path fill="#ffcf45" d="M-10-22v-7h5l3-15h4l3 15h5v7Z"/>
      </g>
    </g>
    <path class="star" fill="#ffcf45" d="M0-19 6-6 22-6 10 4 14 17 0 10-14 17-10 4-22-6-6-6Z"/>
    <g fill="currentColor"><circle class="grip" r="8"/><circle class="finger" r="8"/></g>
    <path class="gleam" d="M146 162l-8-9m36 1v-14m28 22 9-11" stroke="#087361" stroke-width="4" opacity="0"/>
   </g></svg>`;
}

// Use common coordinates for each prop and its hand so they move together.
function poseGlue(svg, yes, t) {
  const set=(name,attr,val)=>svg.querySelector("."+name).setAttribute(attr,val);
  const ease=(start,end)=>{
    const p=Math.max(0,Math.min(1,(t-start)/(end-start)));
    return p*p*(3-2*p);
  };
  const tip=yes ? ease(0,520)-ease(930,1360) : 0;
  const put=yes ? 0 : ease(0,700);
  const release=yes ? 0 : ease(700,990);
  const angle=tip*146;
  const x=91+58*tip, y=89+29*tip+64*put;
  const pressure=yes?ease(520,670)-ease(790,920):0;
  const width=1-.27*pressure;
  set("bottle","transform",`translate(${x} ${y}) rotate(${angle})`);
  set("squeeze","transform",`scale(${width} 1)`);
  const rad=angle*Math.PI/180;
  const hx=x-16*width*Math.cos(rad)-25*release, hy=y-16*width*Math.sin(rad)-33*release;
  const top=Number(svg.dataset.top)+14;
  set("arm-left","d",`M153 ${top}Q${102-32*put} ${top+52+15*put} ${hx} ${hy}`);
  set("grip","transform",`translate(${hx} ${hy})`);
  const drop=yes?ease(615,830):0;
  const stream=yes?ease(540,705)-ease(720,815):0;
  set("stream","d",`M174 ${182-stream*28}V182`);
  set("stream","opacity",stream);
  set("dab","rx",11*drop);
  set("dab","ry",6*drop);
  const place=yes?ease(1160,1730):0;
  const sx=266-92*place,sy=182-47*Math.sin(place*Math.PI);
  const lift=yes?ease(1760,2010):0;
  const fx=sx+14+51*lift,fy=sy-6-46*lift;
  set("star","transform",`translate(${sx} ${sy}) rotate(${15*(1-place)})`);
  set("arm-right","d",`M195 ${top}Q278 ${top-4} ${fx} ${fy}`);
  set("finger","transform",`translate(${fx} ${fy})`);
  set("gleam","opacity",lift);
}

function playGlue(svg,yes,done) {
  const duration=yes?2230:1230;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){
    poseGlue(svg,yes,duration);
    setTimeout(done,450);
    return;
  }
  const start=performance.now();
  function frame(now){
    if(!svg.isConnected)return;
    poseGlue(svg,yes,now-start);
    if(now-start<duration) requestAnimationFrame(frame);
    else done();
  }
  requestAnimationFrame(frame);
}
