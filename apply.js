// Engagement only. The visible stroke is discarded with the game screen.
function soleSurface() {
  const edge = "M265 53C407 48 411 246 265 247";
  return `<defs>
    <path id="sole-shape" d="M265 36C427 31 431 264 265 264C201 264 165 229 98 231C-14 238-11 63 97 69C167 73 200 39 265 36Z"/>
    <clipPath id="sole-mask"><use href="#sole-shape"/></clipPath>
    <pattern id="rubber-grain" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#d6b778"/></pattern>
  </defs>
  <rect width="400" height="300" fill="#9ae2cd"/>
  <g transform="rotate(-9 200 150)" stroke="#182638" stroke-width="4" stroke-linejoin="round">
    <use href="#sole-shape" y="10" fill="#458b84" stroke="none"/>
    <use href="#sole-shape" y="6" fill="#fffdf0"/>
    <use href="#sole-shape" fill="#fff3cb"/>
    <use href="#sole-shape" fill="url(#rubber-grain)"/>
    <path d="M260 43Q318 145 266 257Q376 151 260 43" fill="#cf9953" opacity=".48" stroke="none"/>
    <path d="M263 42C197 42 160 79 94 76C-1 72-4 227 98 224C167 221 208 260 265 258Q316 154 263 42Z" fill="#ff815f"/>
    <path d="M243 55C191 58 159 90 97 87M243 244C191 241 159 210 97 213" fill="none" stroke-dasharray="4 6" stroke-width="2"/>
    <path d="M167 110Q212 97 225 119V181Q212 203 167 190" fill="#ed543d"/>
    <ellipse cx="96" cy="150" rx="68" ry="60" fill="ivory"/>
    <ellipse cx="96" cy="150" rx="53" ry="45" fill="#223b52"/>
    <path d="M108 126Q157 94 206 113V187Q157 206 108 174Z" fill="#ffb74c"/>
    ${[132,162,192,222].map(x=>`<rect x="${x}" y="99" width="14" height="102" rx="7" fill="ivory" transform="rotate(9 ${x} 150)"/>`).join("")}
    <path d="M263 42Q316 150 265 258Q233 143 263 42Z" fill="#fffdf0"/>
    <path id="toe-edge" d="${edge}" fill="none" stroke="#be4826" stroke-width="26" stroke-linecap="round"/>
    <path d="${edge}" fill="none" stroke="#ffca39" stroke-width="20" stroke-linecap="round"/>
    <path d="${edge}" fill="none" stroke="#80391e" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
  </g>`;
}

function repairedToe() {
  return `<g transform="rotate(-9 200 150)">
    <g class="toe-cap" stroke="#182638" stroke-width="4" stroke-linecap="round">
      <path d="M243 40C421 12 427 285 243 259" fill="#ff815f" stroke="none"/>
      <path d="M250 37C432 20 431 280 250 263" fill="#ff815f"/>
      <path d="M245 47C412 32 412 268 245 253Q296 150 245 47Z" fill="ivory"/>
      <path d="M234 60Q278 150 234 240" fill="none" stroke-dasharray="4 6" stroke-width="2"/>
    </g>
  </g>`;
}

function playApplication(screen, game, back, finish) {
  const shoe=game==="shoe";
  screen.onchange = screen.oninput = null;
  screen.innerHTML = `<div class="apply-game ${game}-game">
    <div class="stephead"><button class="previous" id="back">← Back</button>
    <small>Quick challenge</small><button id="skip-game" class="previous">Skip</button></div>
    <h2 id="prompt" tabindex="-1">${shoe?"Glue the loose toe edge!":"Stick the photo in place!"}</h2>
    <p>${shoe?"Trace the yellow curve around the toe. Your first touch on the curve starts the 5 seconds.":"Tap or drag on the back of the photo to apply glue. Your first touch starts the 5 seconds."}</p>
    <div class="game-clock"><div><b></b></div><strong>5.0 s</strong></div>
    <div class="workbench">
      <div class="photo-card">
        <svg class="glue-pad" viewBox="0 0 400 300" tabindex="0" role="application" aria-label="${shoe?"Loose toe edge. Use left and right arrows along the edge":"Back of photo"}. Tap or drag to apply glue. With a keyboard use arrows to move, and press or hold Space to apply.">
          ${shoe ? soleSurface() : `<defs><pattern id="grain" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".7" fill="#e3dbc9"/></pattern></defs>
          <rect width="400" height="300" fill="#fffef7"/><rect width="400" height="300" fill="url(#grain)"/>`}
          <g class="trail" ${shoe?'clip-path="url(#sole-mask)" transform="rotate(-9 200 150)"':""} fill="none" stroke-linecap="round" stroke-linejoin="round">
           <g ${shoe?'transform="rotate(9 200 150)"':""}>
           <path id="glue-rim" stroke="#228ab1" stroke-width="23"/>
           <path id="glue-bead" stroke="#92e6fa" stroke-width="18"/>
           <path id="glue-shine" stroke="#eaffff" stroke-width="5" transform="translate(-2 -3)"/></g>
          </g>
          ${shoe ? repairedToe() : ""}
          <circle id="aim" r="14" cx="200" cy="150" fill="none" stroke="#182638" stroke-dasharray="4 3" stroke-width="2" visibility="hidden"/>
          <g id="nozzle" visibility="hidden" stroke="#182638" stroke-width="3" stroke-linejoin="round">
            <path d="M0 0l-4-22h8Z" fill="#ffbf43"/><rect x="-12" y="-29" width="24" height="10" fill="#ffbf43"/>
            <rect x="-21" y="-88" width="42" height="60" rx="10" fill="ivory"/>
            <path fill="#ff855a" d="M-21-76h42v32h-42Z"/>
            <path fill="white" d="M0-72Q-15-52 0-52T0-72Z"/>
          </g>
        </svg>
        ${shoe ? "" : `<svg class="photo-front" viewBox="0 0 400 300" aria-hidden="true">
          <rect width="400" height="300" fill="#fffef7"/><rect x="14" y="14" width="372" height="258" fill="#ffc572"/>
          <circle cx="267" cy="103" r="52" fill="#fff19a"/>
          <path fill="#9285c6" d="M14 183l111-116 111 127 105-75 45 44v88H14Z"/>
          <path fill="#f9f4fa" d="M87 107l38-40 35 40-24-8-11 10-14-12Z"/>
          <path fill="#368e86" d="M14 147q86 3 191 76 97-59 181-44v93H14Z"/>
          <path fill="#79dcea" d="M14 219h372v53H14Z"/><path d="M56 237h70m94 15h70m-24-21h56" stroke="white" stroke-linecap="round" stroke-width="5"/>
        </svg>`}
      </div>
    </div>
    <div class="game-note" role="status">Ready when you are</div>
  </div>`;
  const root=screen.querySelector(".apply-game"), pad=root.querySelector(".glue-pad");
  const bar=root.querySelector(".game-clock b"), clock=root.querySelector(".game-clock strong");
  const note=root.querySelector(".game-note"), skip=$("skip-game"), prev=$("back");
  const paths=[...pad.querySelectorAll(".trail path")];
  // Snap finger input to the same curve as the visible repair strip.
  // Interpolate along the curve so a fast swipe never cuts across the sole.
  const edge = shoe && $("toe-edge");
  const points = shoe && Array.from({length:81},(_,i)=>{
    const p=edge.getPointAtLength(edge.getTotalLength()*i/80);
    return p.matrixTransform(edge.getCTM()).matrixTransform(pad.getCTM().inverse());
  });
  let index=0;
  const duration=5000;
  let active=null, end=0, done=false, drawing=false, line="", keyDown=false, x=200, y=150;
  prev.onclick=()=>{ if (!end && !done) back(); };
  skip.onclick=()=>{ if (!end && !done) { done=true; finish(); } };
  function tick() {
    if (!root.isConnected || done) return;
    const left=Math.max(0,end-performance.now());
    clock.textContent=(Math.ceil(left/100)/10).toFixed(1)+" s";
    bar.style.transform="scaleX("+left/duration+")";
    if (left>0) return requestAnimationFrame(tick);
    done=true;
    lift();
    $("aim").setAttribute("visibility","hidden");
    root.classList.add("finished");
    note.textContent=shoe?"Back on your feet!":"Photo in place!";
    setTimeout(()=>{ if(root.isConnected) finish(); },950);
  }
  function paint(px,py) {
    if(done || (end && performance.now()>=end)) return;
    if(shoe) {
      let nearest=-1, distance=29;
      points.forEach((p,i)=>{
        const d=Math.hypot(px-p.x,py-p.y);
        if(d<distance){distance=d;nearest=i;}
      });
      if(nearest<0){lift();return;}
      if(drawing){
        while(index!==nearest){
          index+=Math.sign(nearest-index);
          line+=`L${points[index].x} ${points[index].y}`;
        }
      }
      index=nearest;
      px=points[index].x;
      py=points[index].y;
    }
    if(!end) {
      end=performance.now()+duration;
      prev.disabled=skip.disabled=true;
      note.textContent=shoe?"Follow the yellow edge":"Apply glue as you normally would";
      tick();
    }
    line+=drawing?`L${px} ${py}`:`M${px} ${py}h.01`;
    paths.forEach(p=>p.setAttribute("d",line));
    drawing=true;
    $("nozzle").setAttribute("transform",`translate(${px} ${py}) rotate(${shoe?-32:28})`);
    $("nozzle").setAttribute("visibility","visible");
  }
  function point(e) {
    const r=pad.getBoundingClientRect();
    const px=Math.round((e.clientX-r.left)*400/r.width), py=Math.round((e.clientY-r.top)*300/r.height);
    if(px<0||py<0||px>400||py>300){drawing=false;return;}
    paint(px,py);
  }
  function lift(){drawing=false;$("nozzle").setAttribute("visibility","hidden");}
  pad.onpointerdown=e=>{
    if(active!==null||done||keyDown||e.button!==0)return;
    active=e.pointerId;pad.setPointerCapture(active);
    $("aim").setAttribute("visibility","hidden");
    point(e);
  };
  pad.onpointermove=e=>{if(active===e.pointerId)point(e);};
  pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{
    if(active===e.pointerId){active=null;lift();}
  };
  pad.onkeydown=e=>{
    if(done||active!==null||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(e.key))return;
    e.preventDefault();
    if(e.key===" ")keyDown=true;
    if(shoe){
      const step=e.key===" " ? 0 : ["ArrowLeft","ArrowUp"].includes(e.key) ? -4 : 4;
      const target=Math.max(0,Math.min(points.length-1,index+step));
      if(!keyDown)index=target;
      ({x,y}=points[target]);
    } else {
      x=Math.max(0,Math.min(400,x+(e.key==="ArrowLeft"?-20:e.key==="ArrowRight"?20:0)));
      y=Math.max(0,Math.min(300,y+(e.key==="ArrowUp"?-20:e.key==="ArrowDown"?20:0)));
    }
    const aim=$("aim");aim.setAttribute("visibility","visible");aim.setAttribute("cx",x);aim.setAttribute("cy",y);
    if(keyDown)paint(x,y);
  };
  pad.onkeyup=e=>{if(e.key===" "){keyDown=false;lift();}};
  pad.onblur=()=>{keyDown=false;lift();};
  $("prompt").focus({preventScroll:true});
  window.scrollTo(0,0);
}
