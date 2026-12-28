/* Reusable Haiku mascot. Load as a classic script; also works from file://. */
(() => {
  if (customElements.get('haiku-mascot')) return;
  const defaultHead = new URL('../assets/claude-mark.png', document.currentScript.src).href;
  const ink = 'var(--haiku-ink, #39232a)';
  const eyes = '<g fill="' + ink + '"><ellipse cx="710" cy="550" rx="13" ry="20"/><ellipse cx="790" cy="550" rx="13" ry="20"/></g>';
  const faces = {
    wave: eyes + '<path d="M716 592 Q750 620 791 584" class="face-line"/>',
    run: eyes + '<path d="M689 514 L728 530 M773 530 L810 510 M727 602 L772 598" class="face-line"/>',
    nod: '<path d="M690 550 H726 M775 550 H811 M718 590 Q750 622 786 590" class="face-line"/>',
    talk: eyes + '<ellipse class="talk-mouth face-line" cx="750" cy="605" rx="19" ry="25"/>',
    ask: eyes + '<path d="M688 511 Q710 494 731 509 M771 512 H809" class="face-line"/><ellipse class="talk-mouth face-line" cx="750" cy="604" rx="19" ry="23"/>'
  };
  // Image and face deliberately share the ORIGINAL asset's coordinates.
  const head = (x, y, pose) => `<g transform="translate(${x} ${y})"><svg width="160" height="160" viewBox="260 70 920 940"><image class="flower" width="1541" height="1021"/>${faces[pose]}</svg></g>`;
  const path = d => `<path d="${d}"/>`;
  const limbs = content => '<g class="limbs">' + content + '</g>';
  const movingPath = (a, b) => `<path d="${a}"><animate attributeName="d" dur=".58s" repeatCount="indefinite" values="${a};${b};${a}" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1"/></path>`;
  const poses = {
    ask: () => limbs(
      path('M130 155 L138 235') +
      path('M132 178 L102 208 L136 222') +
      '<g class="ask-hand">' + path('M132 178 L182 202 L214 181 L228 183') + '</g>' +
      path('M138 235 L116 292 L101 294') +
      path('M138 235 L162 292 L179 294')
    ) + head(50,10,'ask'),
    wave: () => limbs(
      path('M130 155 L138 235') +
      path('M132 178 L104 207 L136 222') +
      path('M132 178 L176 207') +
      '<g class="wave-hand">' + path('M176 207 L199 171 L216 164') + '</g>' +
      path('M138 235 L123 293 L110 296') +
      path('M138 235 L164 268 L149 291 L162 299')
    ) + head(50, 10, 'wave'),
    run: () => '<path class="bolt" d="M75 35 L40 105 H69 L38 173 L115 84 H77 L111 35" fill="var(--haiku-gold,#ffc56e)"/>' +
      '<g class="speed-lines" fill="none" stroke="#6fc9f5" stroke-width="4" stroke-linecap="round"><path d="M18 200 H85"/><path d="M12 218 H65"/><path d="M25 236 H50"/></g>' +
      '<g class="runner">' + limbs(
        path('M175 140 Q162 182 138 220') +
        movingPath('M164 167 L131 186 L108 165','M164 167 L193 187 L215 160') +
        movingPath('M164 167 L201 190 L221 167','M164 167 L133 187 L113 162') +
        movingPath('M138 220 L181 244 L158 285 L175 285','M138 220 L113 255 L64 242 L57 250') +
        movingPath('M138 220 L103 251 L60 237 L55 246','M138 220 L177 244 L162 287 L177 287')
      ) + head(95,12,'run') + '</g>',
    nod: () => limbs(
      path('M130 150 L130 228') +
      path('M130 177 L94 211 L151 211') +
      path('M130 228 L108 285 L91 285') +
      path('M130 228 L155 285 L173 285')
    ) + '<g class="nod-head">' +
      limbs(path('M130 177 L172 195 L146 127')) +
      head(50,16,'nod') +
      limbs(path('M151 143 L146 127 L137 124')) +
      '</g><path class="sparkle" d="M232 74 l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#74e1bc"/>',
    talk: () => '<g class="chat">' +
      '<path d="M169 20 H255 Q270 20 270 35 V105 Q270 120 255 120 H189 L148 149 L160 120 Q150 116 150 105 V35 Q150 20 169 20Z" fill="#26303d" stroke="#fa8872" stroke-width="1.5"/>' +
      ['sjksandf;|jksd ?!#','blip blop|xyz @?!','asdfgh?!|...42?!'].map((phrase,i) =>
        '<g class="phrase phrase-' + i + '"><text x="165" y="56"><tspan x="165">' +
        phrase.split('|')[0] + '</tspan><tspan x="165" dy="23">' + phrase.split('|')[1] + '</tspan></text></g>'
      ).join('') + '</g>' +
      limbs(
        path('M80 188 L90 243') +
        path('M84 211 L48 199 L30 178') +
        '<g class="talk-hand">' + path('M84 211 L131 231 L143 204') + '</g>' +
        path('M90 243 L63 290 L46 290') +
        path('M90 243 L115 290 L133 290')
      ) + head(0,52,'talk')
  };
  const styles = `
    :host{display:inline-block;width:280px;height:320px;vertical-align:middle;contain:layout style}
    svg.scene{display:block;width:100%;height:100%;overflow:hidden}
    .limbs{fill:none;stroke:var(--haiku-body,#f7e5c6);stroke-width:8;stroke-linecap:round;stroke-linejoin:round}
    .face-line{fill:none;stroke:var(--haiku-ink,#39232a);stroke-width:14;stroke-linecap:round}
    .wave-hand{transform-origin:176px 207px;animation:wave 1.5s ease-in-out infinite}
    .ask-hand{transform-origin:132px 178px;animation:gesture 1.8s ease-in-out infinite alternate}
    .runner{animation:run-bob .29s ease-in-out infinite alternate}
    .speed-lines path{animation:speed .58s linear infinite}
    .speed-lines path:nth-child(2){animation-delay:-.2s}
    .speed-lines path:nth-child(3){animation-delay:-.4s}
    .bolt{animation:flash .58s ease-in-out infinite alternate}
    .nod-head{transform-origin:130px 177px;animation:nod 2.4s ease-in-out infinite}
    .sparkle{transform-origin:232px 87px;animation:twinkle 2.4s ease-in-out infinite}
    .talk-mouth{transform-box:fill-box;transform-origin:center;animation:speak .32s ease-in-out infinite alternate}
    .talk-hand{transform-origin:84px 211px;animation:gesture .8s ease-in-out infinite alternate}
    .chat{animation:chat-bob .8s ease-in-out infinite alternate}
    .chat text{fill:#f7f0d2;font:12px ui-monospace,monospace}
    .phrase{opacity:0;animation:words 2.4s steps(1,end) infinite}
    .phrase-1{animation-delay:-1.6s}.phrase-2{animation-delay:-.8s}
    @keyframes wave{0%,100%{transform:rotate(0)}20%,50%{transform:rotate(-26deg)}35%,65%{transform:rotate(12deg)}80%{transform:rotate(0)}}
    @keyframes run-bob{from{transform:translateY(0)}to{transform:translateY(-5px)}}
    @keyframes speed{from{transform:translateX(10px);opacity:1}to{transform:translateX(-9px);opacity:.15}}
    @keyframes flash{from{opacity:.65}to{opacity:1}}
    @keyframes nod{0%,100%{transform:rotate(-3deg)}35%,65%{transform:rotate(6deg)}}
    @keyframes twinkle{0%,100%{transform:scale(.8);opacity:.55}50%{transform:scale(1.1);opacity:1}}
    @keyframes speak{from{transform:scaleY(.4)}to{transform:scaleY(1.1)}}
    @keyframes gesture{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
    @keyframes chat-bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
    @keyframes words{0%,32.99%{opacity:1;transform:translateY(0)}33%,100%{opacity:0;transform:translateY(-3px)}}
    :host([data-still]) *{animation-play-state:paused!important}
    @media(prefers-reduced-motion:reduce){*{animation:none!important}.phrase{opacity:0}.phrase-0{opacity:1}}
  `;
  const labels = {
    ask: 'Haiku tò mò đặt câu hỏi, đưa tay về phía người đối diện',
    wave: 'Haiku vẫy tay chào',
    run: 'Haiku chạy nhanh với tia sét',
    nod: 'Haiku nhắm mắt, chống cằm và gật gù',
    talk: 'Haiku nói với bong bóng chat nhảy chữ linh tinh'
  };
  class HaikuMascot extends HTMLElement {
    static get observedAttributes() { return ['pose','paused','head-src']; }
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.syncMotion = () => {
        const still = this.hasAttribute('paused') || this.motion.matches || this.offscreen;
        this.toggleAttribute('data-still', !!still);
        const svg = this.shadowRoot.querySelector('svg.scene');
        if (svg) still ? svg.pauseAnimations() : svg.unpauseAnimations();
      };
      this.observer = new IntersectionObserver(entries => {
        this.offscreen = !entries[0].isIntersecting;
        this.syncMotion();
      });
    }
    connectedCallback() {
      this.render();
      this.observer.observe(this);
      this.motion.addEventListener('change',this.syncMotion);
    }
    disconnectedCallback() {
      this.observer.disconnect();
      this.motion.removeEventListener('change',this.syncMotion);
    }
    attributeChangedCallback(name) {
      if (!this.isConnected) return;
      name === 'paused' ? this.syncMotion() : this.render();
    }
    render() {
      const requested = this.getAttribute('pose') || 'wave';
      const pose = Object.hasOwn(poses,requested) ? requested : 'wave';
      this.setAttribute('role','img');
      this.setAttribute('aria-label',labels[pose]);
      this.shadowRoot.innerHTML = '<style>' + styles + '</style><svg class="scene" viewBox="0 0 280 320" aria-hidden="true">' + poses[pose]() + '</svg>';
      this.shadowRoot.querySelector('.flower').setAttribute('href',this.getAttribute('head-src') || defaultHead);
      this.syncMotion();
    }
  }
  customElements.define('haiku-mascot',HaikuMascot);
})();
