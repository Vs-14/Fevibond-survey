// A fixed 4:3 surface keeps the gesture comparable across phone sizes.
// This preview holds only occupied cells in memory. No upload or scoring.
function playApplication(screen, back, finish) {
  screen.onchange = screen.oninput = null;
  screen.innerHTML = `<div class="apply-game">
    <div class="stephead"><button class="previous" id="back">← Back</button>
    <small>Quick challenge</small><button id="skip-game" class="previous">Skip</button></div>
    <h2 id="prompt" tabindex="-1">How would you glue this photo?</h2>
    <p>Tap or drag on the back of the photo to apply glue. Your first touch starts the 5 seconds.</p>
    <div class="game-clock"><div><b></b></div><strong>5.0 s</strong></div>
    <div class="workbench">
      <div class="photo-card">
        <svg class="glue-pad" viewBox="0 0 400 300" tabindex="0" role="application" aria-label="Back of photo. Tap or drag to apply glue. With a keyboard use arrows to move, and press or hold Space to apply.">
          <defs><pattern id="grain" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".7" fill="#e3dbc9"/></pattern></defs>
          <rect width="400" height="300" fill="#fffef7"/><rect width="400" height="300" fill="url(#grain)"/>
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
           <path id="glue-rim" stroke="#228ab1" stroke-width="23"/>
           <path id="glue-bead" stroke="#92e6fa" stroke-width="18"/>
           <path id="glue-shine" stroke="#eaffff" stroke-width="5" transform="translate(-2 -3)"/>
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
          <rect width="400" height="300" fill="#fffef7"/><rect x="14" y="14" width="372" height="258" fill="#ffc572"/>
          <circle cx="267" cy="103" r="52" fill="#fff19a"/>
          <path fill="#9285c6" d="M14 183l111-116 111 127 105-75 45 44v88H14Z"/>
          <path fill="#f9f4fa" d="M87 107l38-40 35 40-24-8-11 10-14-12Z"/>
          <path fill="#368e86" d="M14 147q86 3 191 76 97-59 181-44v93H14Z"/>
          <path fill="#79dcea" d="M14 219h372v53H14Z"/><path d="M56 237h70m94 15h70m-24-21h56" stroke="white" stroke-linecap="round" stroke-width="5"/>
        </svg>
      </div>
    </div>
    <div class="game-note" role="status">Ready when you are</div>
  </div>`;
  const root=screen.querySelector(".apply-game"), pad=root.querySelector(".glue-pad");
  const bar=root.querySelector(".game-clock b"), clock=root.querySelector(".game-clock strong");
  const note=root.querySelector(".game-note"), skip=$("skip-game"), prev=$("back");
  const paths=[...pad.querySelectorAll("g:first-of-type path")];
  const cells=new Set(), duration=5000;
  let active=null, end=0, done=false, last=null, line="", keyDown=false, x=200, y=150;
  prev.onclick=()=>{ if (!end && !done) back(); };
  skip.onclick=()=>{ if (!end && !done) { done=true; finish({skipped:true}); } };
  function tick() {
    if (!root.isConnected || done) return;
    const left=Math.max(0,end-performance.now());
    clock.textContent=(Math.ceil(left/100)/10).toFixed(1)+" s";
    bar.style.transform="scaleX("+left/duration+")";
    if (left>0) return requestAnimationFrame(tick);
    done=true;
    root.classList.add("finished");
    note.textContent="Time’s up!";
    setTimeout(()=>{ if(root.isConnected) finish({duration, cells:[...cells]}); },950);
  }
  function paint(px,py) {
    if(done || (end && performance.now()>=end)) return;
    if(!end) {
      end=performance.now()+duration;
      prev.disabled=skip.disabled=true;
      note.textContent="Apply glue as you normally would";
      tick();
    }
    const a=last||[px,py], dx=px-a[0], dy=py-a[1];
    // Interpolate fast swipes so the sampled pattern matches the visible line.
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/4));
    for(let i=1;i<=steps;i++){
      const col=Math.min(39,Math.floor((a[0]+dx*i/steps)/10));
      const row=Math.min(29,Math.floor((a[1]+dy*i/steps)/10));
      cells.add(row*40+col);
    }
    line+=last?`L${px} ${py}`:`M${px} ${py}h.01`;
    paths.forEach(p=>p.setAttribute("d",line));
    last=[px,py];
    $("nozzle").setAttribute("transform",`translate(${px} ${py}) rotate(28)`);
    $("nozzle").setAttribute("visibility","visible");
  }
  function point(e) {
    const r=pad.getBoundingClientRect();
    const px=Math.round((e.clientX-r.left)*400/r.width), py=Math.round((e.clientY-r.top)*300/r.height);
    if(px<0||py<0||px>400||py>300){last=null;return;}
    paint(px,py);
  }
  function lift(){last=null;$("nozzle").setAttribute("visibility","hidden");}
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
    x=Math.max(0,Math.min(400,x+(e.key==="ArrowLeft"?-20:e.key==="ArrowRight"?20:0)));
    y=Math.max(0,Math.min(300,y+(e.key==="ArrowUp"?-20:e.key==="ArrowDown"?20:0)));
    const aim=$("aim");aim.setAttribute("visibility","visible");aim.setAttribute("cx",x);aim.setAttribute("cy",y);
    if(keyDown)paint(x,y);
  };
  pad.onkeyup=e=>{if(e.key===" "){keyDown=false;lift();}};
  pad.onblur=()=>{keyDown=false;lift();};
  $("prompt").focus({preventScroll:true});
  window.scrollTo(0,0);
}
