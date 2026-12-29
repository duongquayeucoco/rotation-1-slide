/* Reusable F88 field-visit dialogue. Requires haiku-mascot.js. */
(() => {
  if (customElements.get('f88-field-visit')) return;
  class F88FieldVisit extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <style>
          :host{display:block;width:100%;height:100%;container-type:inline-size;color:#f7f0d2;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
          *{box-sizing:border-box}
          .layout{height:100%;display:grid;grid-template-rows:auto minmax(0,1fr);gap:5%;overflow:visible}
          h2{margin:0;font-size:3.8cqw;font-weight:800;line-height:1.15;letter-spacing:-.035em;white-space:nowrap}
          h2 span{color:#74e1bc}
          .scene{position:relative;min-height:0}
          .floor{position:absolute;left:2%;right:2%;bottom:2%;height:1px;background:linear-gradient(90deg,transparent,#567182 25%,#567182 75%,transparent);opacity:.45}
          .bubble{position:absolute;margin:0;border-radius:1.8cqw;z-index:2;font-weight:650;line-height:1.45}
          .bubble:after{content:"";position:absolute;width:2.4cqw;height:2.4cqw;transform:rotate(45deg);bottom:-1.1cqw}
          .question{left:1%;top:0;width:56%;padding:1.7cqw 2.2cqw;background:#f7f0d2;color:#142333;font-size:2.05cqw;box-shadow:0 12px 32px #0003}
          .question:after{left:25%;background:#f7f0d2}
          .answer{right:1%;top:15%;width:34%;padding:1.65cqw 2cqw;border:1.5px solid #fa887299;background:#25303d;color:#f7f0d2;font-size:2.35cqw}
          .answer:after{left:18%;background:#25303d;border-right:1.5px solid #fa887299;border-bottom:1.5px solid #fa887299}
          haiku-mascot{position:absolute;left:2%;bottom:2%;width:37%;height:67%}
          .employee{position:absolute;right:0;bottom:0;width:53%;height:69%;overflow:visible}
          .stick{fill:none;stroke:#f7e5c6;stroke-width:8;stroke-linecap:round;stroke-linejoin:round}
          .screen-grid{fill:none;stroke:#3f725d;stroke-width:1.2}
          .face{fill:none;stroke:#39232a;stroke-width:3.2;stroke-linecap:round}
          .reveal{opacity:0;transform:translateY(24px);transition:opacity .25s ease,transform .25s ease}
          :host([data-visible]) .reveal{opacity:1;transform:none;transition:opacity .8s cubic-bezier(.2,.78,.2,1),transform .8s cubic-bezier(.2,.78,.2,1)}
          :host([data-visible]) .d1{transition-delay:.08s}
          :host([data-visible]) .d2{transition-delay:.17s}
          :host([data-visible]) .d3{transition-delay:.26s}
          :host([data-visible]) .d4{transition-delay:.35s}
          @media(prefers-reduced-motion:reduce){.reveal{opacity:1!important;transform:none!important;transition:none!important}}
        </style>
        <div class="layout">
          <h2 class="reveal d1">Thực chất, chỉ đọng lại <span>1 điều ...</span></h2>
          <div class="scene">
            <div class="floor" aria-hidden="true"></div>
            <p class="bubble question reveal d3">Tại sao anh chị lại báo cáo XYZ vào file excel này, trong khi nhà mình đã có hệ thống nội bộ rồi ạ?</p>
            <p class="bubble answer reveal d4">Không tiện thôi em, chị lười</p>
            <haiku-mascot class="reveal d2" pose="ask"></haiku-mascot>
            <svg class="employee reveal d2" viewBox="0 0 520 340" role="img" aria-label="Chị nhân viên mặt chán chường, ngồi rũ trên ghế trước máy tính đang mở bảng Excel">
              <!-- Chair behind the connected seated figure. -->
              <g fill="#1c3449" stroke="#49647a" stroke-width="3">
                <path d="M143 164 Q138 153 126 157 L119 164 L128 256 Q130 263 143 263Z"/>
                <rect x="132" y="253" width="108" height="14" rx="6"/>
                <path d="M182 267 V311 M148 318 L182 310 L216 318" fill="none" stroke-width="7" stroke-linecap="round"/>
                <circle cx="147" cy="320" r="5"/><circle cx="217" cy="320" r="5"/>
              </g>
              <g class="stick">
                <path d="M204 140 Q192 193 177 246"/>
                <path d="M177 246 L238 259 L248 315 L270 315"/>
                <path d="M177 246 L204 282 L194 321 L218 321"/>
                <path d="M199 166 L245 210 L307 217"/>
                <!-- Elbow on the desk, cheek resting on one hand. -->
                <path d="M199 166 L251 221 L226 137"/>
              </g>
              <!-- Ponytail and face, with heavy eyelids and a tired mouth. -->
              <path d="M177 84 Q139 74 144 119 Q150 135 133 150 Q164 150 169 120Z" fill="#7b513f"/>
              <g transform="rotate(9 201 108)">
                <circle cx="201" cy="108" r="38" fill="#efd6af"/>
                <path d="M163 107 Q160 65 201 65 Q243 68 239 104 L225 91 Q200 102 181 85 L171 113Z" fill="#7b513f"/>
                <path class="face" d="M177 110 L191 113 M208 113 L222 110 M188 134 Q201 127 213 135"/>
                <path class="face" d="M177 102 L189 101 M209 101 L222 103" opacity=".55"/>
                <path d="M183 114 v4 M215 113 v4" stroke="#39232a" stroke-width="3.2" stroke-linecap="round"/>
              </g>
              <path class="stick" d="M226 145 L221 132 L213 130"/>
              <!-- Desk, keyboard and monitor with a legible spreadsheet motif. -->
              <rect x="234" y="230" width="275" height="12" rx="4" fill="#405a70"/>
              <path d="M250 242 V324 M488 242 V324" stroke="#2b4358" stroke-width="9" stroke-linecap="round"/>
              <path d="M282 229 L293 216 H367 L379 229Z" fill="#90a5ad" stroke="#c2d0d0" stroke-width="1.5"/>
              <path d="M299 221 H359 M296 225 H365" stroke="#526972" stroke-width="2"/>
              <rect x="327" y="85" width="174" height="121" rx="8" fill="#182b3d" stroke="#73958d" stroke-width="3"/>
              <rect x="336" y="94" width="156" height="102" rx="2" fill="#e0eee0"/>
              <path d="M336 94 H492 V113 H336Z" fill="#247849"/>
              <text x="346" y="107" fill="#fff" font-size="10" font-family="system-ui,sans-serif" font-weight="700">XYZ.xlsx</text>
              <path class="screen-grid" d="M337 131 H491 M337 148 H491 M337 165 H491 M337 182 H491 M359 114 V195 M402 114 V195 M446 114 V195"/>
              <rect x="403" y="149" width="42" height="15" fill="#b1dbb9" stroke="#247849" stroke-width="2"/>
              <path d="M408 206 V222 M388 224 H444" stroke="#73958d" stroke-width="6" stroke-linecap="round"/>
              <circle cx="478" cy="201" r="1.6" fill="#74e1bc"/>
            </svg>
          </div>
        </div>`;
      this.observer = new IntersectionObserver(entries => {
        this.toggleAttribute('data-visible', entries[0].isIntersecting);
      }, {threshold:.55});
    }
    connectedCallback() {
      this.observer.observe(this);
    }
    disconnectedCallback() {
      this.observer.disconnect();
    }
  }
  customElements.define('f88-field-visit',F88FieldVisit);
})();
