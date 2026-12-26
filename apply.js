// Engagement only. The visible stroke is discarded with the game screen.
function soleSurface() {
  const edge = "M350 87C371 111 373 150 359 177";
  return `<defs>
    <path id="sole-shape" d="M25 124C44 81 99 84 154 78C210 73 224 38 293 45C391 55 404 176 338 218C274 258 208 206 148 218C85 232 19 235 15 173Q13 146 25 124Z"/>
    <clipPath id="sole-mask"><use href="#sole-shape"/></clipPath>
    <pattern id="rubber-grain" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#d6b778"/></pattern>
  </defs>
  <rect width="400" height="300" fill="#9ae2cd"/>
  <g transform="rotate(-9 200 150)" stroke="#182638" stroke-width="5">
    <use href="#sole-shape" y="12" fill="#ff805e"/>
    <use href="#sole-shape" fill="#fff3cb"/>
    <use href="#sole-shape" fill="url(#rubber-grain)"/>
    <path id="toe-edge" d="${edge}" fill="none" stroke="#be4826" stroke-width="23" stroke-linecap="round"/>
    <path d="${edge}" fill="none" stroke="#ffca39" stroke-width="17" stroke-linecap="round"/>
    <path d="${edge}" fill="none" stroke="#80391e" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
  </g>`;
}

function fixedShoe() {
  return `<rect width="400" height="300" fill="#9ae2cd"/>
    <g stroke="#182638" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#182638" transform="translate(-27 22) scale(1.25)">${drawings.S1}</g>
    <path stroke="ivory" stroke-width="7" stroke-linecap="round" d="M280 66V26m21 49 25-27m-77 20-22-23"/>`;
}

function playApplication(screen, game, back, finish) {
  const shoe=game==="shoe";
  screen.onchange = screen.oninput = null;
  screen.innerHTML = `<div class="apply-game ${game}-game">
    <div class="stephead"><button class="previous" id="back">← Back</button>
    <small>Quick challenge</small><button id="skip-game" class="previous">Skip</button></div>
    <h2 id="prompt" tabindex="-1">${shoe?"Glue the loose toe edge!":"Stick the photo in place!"}</h2>
    <p>${shoe?"Trace the yellow edge with glue. You have 5 seconds from your first touch on the edge.":"Tap or drag on the back of the photo to apply glue. Your first touch starts the 5 seconds."}</p>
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
          <circle id="aim" r="14" cx="200" cy="150" fill="none" stroke="#182638" stroke-dasharray="4 3" stroke-width="2" visibility="hidden"/>
          <g id="nozzle" visibility="hidden" stroke="#182638" stroke-width="3" stroke-linejoin="round">
            <path d="M0 0l-4-22h8Z" fill="#ffbf43"/><rect x="-12" y="-29" width="24" height="10" fill="#ffbf43"/>
            <rect x="-21" y="-88" width="42" height="60" rx="10" fill="ivory"/>
            <path fill="#ff855a" d="M-21-76h42v32h-42Z"/>
            <path fill="white" d="M0-72Q-15-52 0-52T0-72Z"/>
          </g>
        </svg>
        <svg class="photo-front" viewBox="0 0 400 300" aria-hidden="true">
          ${shoe ? fixedShoe() : `<rect width="400" height="300" fill="#fffef7"/><rect x="14" y="14" width="372" height="258" fill="#ffc572"/>
          <circle cx="267" cy="103" r="52" fill="#fff19a"/>
          <path fill="#9285c6" d="M14 183l111-116 111 127 105-75 45 44v88H14Z"/>
          <path fill="#f9f4fa" d="M87 107l38-40 35 40-24-8-11 10-14-12Z"/>
          <path fill="#368e86" d="M14 147q86 3 191 76 97-59 181-44v93H14Z"/>
          <path fill="#79dcea" d="M14 219h372v53H14Z"/><path d="M56 237h70m94 15h70m-24-21h56" stroke="white" stroke-linecap="round" stroke-width="5"/>`}
        </svg>
      </div>
    </div>
    <div class="game-note" role="status">Ready when you are</div>
  </div>`;
  const root=screen.querySelector(".apply-game"), pad=root.querySelector(".glue-pad");
  const bar=root.querySelector(".game-clock b"), clock=root.querySelector(".game-clock strong");
  const note=root.querySelector(".game-note"), skip=$("skip-game"), prev=$("back");
  const paths=[...pad.querySelectorAll(".trail path")];
  // Snap finger input to the same short curve as the visible repair strip.
  // Interpolate along the curve so a fast swipe never cuts across the sole.
  const edge = shoe && $("toe-edge");
  const points = shoe && Array.from({length:41},(_,i)=>{
    const p=edge.getPointAtLength(edge.getTotalLength()*i/40);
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
    root.classList.add("finished");
    note.textContent=shoe?"Back on your feet!":"Photo in place!";
    setTimeout(()=>{ if(root.isConnected) finish(); },950);
  }
  function paint(px,py) {
    if(done || (end && performance.now()>=end)) return;
    if(shoe) {
      let nearest=-1, distance=26;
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
      const target=Math.max(0,Math.min(40,index+step));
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
