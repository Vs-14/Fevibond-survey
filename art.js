// Original vector illustrations. The resting pose always shows the full problem.
const drawings = {
  welcome: `
    <ellipse cx="193" cy="182" rx="111" ry="9" fill="#248e81" stroke="none"/>
    <path d="M167 141l-8 33m55-31 9 31" stroke-width="9"/>
    <path fill="ivory" d="M166 166q-33-10-38 13l36 3zm50 0q33-10 38 13l-36 3z"/>
    <path d="M135 85q-32 0-39 34m149-27q33 7 42-31" fill="none" stroke-width="8"/>
    <g transform="rotate(-9 190 100)">
    <rect x="133" y="35" width="116" height="121" rx="12" fill="#f66d47"/>
    <rect x="128" y="30" width="116" height="121" rx="12" fill="ivory"/>
    <rect x="124" y="24" width="116" height="121" rx="12" fill="#ffcf42"/>
    <path d="M139 26v115" stroke-width="2"/>
    <path d="M117 43h15m-15 20h15m-15 20h15m-15 20h15m-15 20h15" stroke-width="6"/>
    <path d="M168 72v9m43-9v9" stroke-width="8"/>
    <path d="M177 94q13 30 27 0z" fill="white"/>
    <path d="M155 91h8m55 0h8" stroke="#f47a4f" stroke-width="7"/>
    <path d="M195 126h30" stroke-width="3"/>
    </g>
    <g class="wave"><path fill="ivory" d="M279 67q-22-18-12-21l9 4q-9-22 0-22l9 15q-1-25 8-19l2 19q11-18 16-10 0 13-17 36z"/></g>
    <g transform="rotate(-26 94 117)"><rect x="85" y="55" width="18" height="86" rx="4" fill="#ff805b"/><path d="M85 139l9 25 9-25zM85 70h18" fill="#fff4cf"/></g>
    <circle cx="96" cy="119" r="12" fill="ivory"/>
    <path d="M47 34l5 14 14 5-14 5-5 14-5-14-14-5 14-5zm260 78 6 17 17 6-17 6-6 17-6-17-17-6 17-6z" fill="#fff596"/>
    <path d="M37 121l10 6m-16 11 12-1m276-65 11-6m-10 18 13 3" stroke="ivory"/>
  `,
  S1: `
    <ellipse cx="180" cy="177" rx="121" ry="8" stroke="none" fill="#e8b348"/>
    <g transform="translate(0 -18)">
    <g class="sole">
      <path fill="#fff9e3" d="M72 139l210-9 16-8q14 32-44 35H78q-10 0-6-18z"/>
      <path d="M83 154v-5m13 5v-5m13 5v-5m13 5v-5m119 5v-5m13 4v-5m13 3v-5m12 1v-5" stroke-width="3"/>
    </g>
    <path fill="#ff704d" d="M72 139q-7-30 4-79 4-14 19-4 30 29 54-9l12-7q38 44 84 46 52 2 53 36-14 21-110 17z"/>
    <path fill="#fff9e3" d="M231 85q-29 14-24 54 74 0 91-17-2-35-67-37zM73 83q36 4 38 56H72q-5-16 1-56z"/>
    <path fill="none" d="M76 69q42 39 81-9M115 131h81q0-27 22-45" stroke-dasharray="4 5" stroke-width="2"/>
    <path d="M162 57l-19 18m34-7-18 18m35-9-17 17" stroke-width="10"/>
    <path d="M162 57l-19 18m34-7-18 18m35-9-17 17" stroke="ivory" stroke-width="5"/>
    <circle cx="132" cy="115" r="4"/><circle cx="149" cy="115" r="4"/>
    </g>
    <path class="pop" d="M309 116l17-8m-14 21 19 1m-24 11 13 10" stroke="#c03e28"/>
  `,
  S2: `
    <g transform="rotate(8 222 110)">
    <rect x="150" y="42" width="141" height="127" fill="#b77742"/>
    <rect x="150" y="36" width="141" height="127" fill="#e6ab69"/>
    <path d="M159 44h123v110H159z" stroke-dasharray="4 6" fill="none" stroke-width="2"/>
    </g>
    <g class="paper"><path d="M65 48l96-22 21 107-94 24z" fill="ivory"/>
    <circle cx="105" cy="80" r="14" fill="#ffc333"/>
    <path d="M97 134l18-31 15 6 8-26 27 34z" fill="#50c8ab"/></g>
    <path class="pop" d="M46 74l-14-3m21-9L41 49m24 5-4-14" />
  `,
  S3: `
    <ellipse cx="179" cy="178" rx="114" ry="10" stroke="none" fill="#b89ada"/>
    <path fill="#f87054" d="M91 69h176v104H91z"/>
    <path fill="#ffd35c" d="M81 49h196v32H81z"/>
    <path fill="#fff6dd" d="M151 50h54v30h-54z"/>
    <path d="M178 55C110 38 131 2 174 40Q213 0 229 27Q232 47 178 55Z" fill="#ff805b"/>
    <circle cx="178" cy="48" r="11" fill="#ffcf42"/>
    <g class="ribbon"><path fill="#72e2c6" d="M88 97H269Q275 113 269 130H88Q84 116 88 97Z"/>
    <path d="M94 104H264M94 123H264" stroke-width="2" stroke-dasharray="4 6"/></g>
    <path class="pop" d="M284 143l16-3m-17 15 17 6m-22 3 8 11" fill="none"/>
  `
};
function illustration(id) {
  return `<svg class="art ${id}" viewBox="0 0 360 200" aria-hidden="true">
    <g stroke="#182638" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#182638">${drawings[id]}</g>
  </svg>`;
}

// Three collectible stamps record participation regardless of the choices made.
function passport(answers) {
  return '<div class="passport">' + (rebuilding ? SCENES.slice(0,2) : SCENES).map(([id], i) =>
    `<div class="stamp ${(answers[id] || answers[id+"p"]) ? "earned" : ""}">${(answers[id] || answers[id+"p"]) ? (rebuilding && id==="S2" ? albumStamp() : illustration(id)) : i + 1}</div>`
  ).join("") + '</div>';
}

function chapterArt(q, answers) {
  if (q.id === "P04") return '<div id="coins" aria-live="polite"></div>';
  if (q.id === "P05") return '<small>★ Your shortlist · Final pick</small>';
  if (q.from || q.id === "S04") return passport(answers);
  if (["B01","T01","F15"].includes(q.id)) return `<svg class="counter" viewBox="0 0 340 100" aria-hidden="true">
    <g stroke="#182638" stroke-width="3" stroke-linejoin="round">
      <path fill="#70dbbd" d="M105 21h130v73H105z"/>
      <path fill="ivory" d="M116 46h59v34h-59zm72 0h33v48h-33z"/>
      <path fill="#ffcb46" d="M123 62h16v18h-16zm23-7h20v25h-20z"/>
      <path d="M194 66v8m-105 20h162" stroke-linecap="round"/>
      <g class="awning">${Array.from({length:7},(_,i)=>`<path fill="${i%2?"ivory":"#ff805b"}" d="M${93+i*22} 10h22v18a11 11 0 0 1-22 0z"/>`).join("")}</g>
      <path d="M65 21l4 12 12 4-12 4-4 12-4-12-12-4 12-4zm210 23 4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ffcb46"/>
    </g></svg>`;
  return "";
}
