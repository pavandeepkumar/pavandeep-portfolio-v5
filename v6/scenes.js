// The three illustrations represent example states, not production data.
const map = `<svg viewBox="0 0 360 180" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <pattern id="streets" width="88" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
      <rect width="88" height="64" fill="#f5fbff"/>
      <path d="M4 4h32v56H4zM41 4h43v24H41zM41 33h43v27H41z" fill="#cce6fa"/>
    </pattern>
  </defs>
  <rect width="360" height="180" fill="url(#streets)"/>
  <path d="M0 97 Q130 132 160 45T360 26" stroke="#8bd0ef" stroke-width="24"/>
  <path d="M-5 164 102 119V72H200V23H308L337 170M230 192V94H390" stroke="white" stroke-width="14"/>
  <path d="M63 135 102 119V72H200V23H308" stroke="#1e60eb" stroke-width="5"/>
  <g class="rider-two"><path d="M230 152V94H184" stroke="#652eb2" stroke-width="4" stroke-dasharray="5 7"/></g>
</svg>`;

export const scenes = {
  mitgo: `${map}<span class="dropoff"></span><span class="ride-pin">Pickup</span><span class="rider-two extra-pin">Waiting</span>`,
  aunest: `<div class="receipt">
    <small>Digital gold</small><strong>₹1,000</strong>
    <span>✓ Credited</span><i></i>
  </div><div class="alert-stub">Duplicate ignored</div>`,
  'travel-buddy': `<svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="260" cy="63" r="38" fill="#ffe8aa"/>
    <path d="M0 112L58 60 146 123 220 77 285 112 360 58V180H0" fill="#c5b3ef"/>
    <path d="M0 92L125 140 210 103 290 142 360 89V180H0" fill="#9e8ad8"/>
    <path d="M0 162L125 135 270 174 360 149V180H0" fill="#7c6cc1"/>
    <path d="M20 66C130 -16 169 103 226 39S310 90 339 7" stroke="#7050b3" stroke-dasharray="5 6" stroke-width="2"/>
  </svg><div class="hotel-pass"><small>Weekend stay</small><strong><span>1 room left</span><span>Sold out</span></strong><i>★ ★ ★ ★ ★</i></div>`
};
