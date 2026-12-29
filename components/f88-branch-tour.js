/* Seven-branch route, using the shared storefront and animated Haiku. */
(() => {
  if (customElements.get('f88-branch-tour')) return;
  const stops = [
    [180,170,'151 Hồ Tùng Mậu'],
    [530,170,'346 Đường Láng'],
    [530,350,'01 Đội Cấn'],
    [180,350,'2A Nguyễn Khánh Toàn'],
    [180,530,'2A Trần Duy Hưng'],
    [530,530,'144 Khâm Thiên'],
    [530,710,'216 Ngô Gia Tự']
  ];
  const road = 'M100 170 H580 Q665 170 665 260 Q665 350 580 350 H140 Q55 350 55 440 Q55 530 140 530 H580 Q665 530 665 620 Q665 710 580 710 H180';
  class F88BranchTour extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <style>
          :host{display:block;width:100%;height:100%;container-type:inline-size;color:#f7f0d2;font-family:Inter,ui-sans-serif,system-ui,sans-serif}
          *{box-sizing:border-box}
          .layout{height:100%;display:grid;grid-template-rows:auto minmax(0,1fr);gap:3.5%}
          h2{margin:0;font-size:3.8cqw;font-weight:800;line-height:1.15;letter-spacing:-.035em;color:#ffc56e}
          .body{display:grid;grid-template-columns:61% minmax(0,1fr);gap:3%;min-height:0;align-items:stretch}
          .map{display:block;width:100%;height:100%;min-height:0;overflow:hidden}
          .address{fill:#f7f0d2;font:700 21px Inter,ui-sans-serif,system-ui,sans-serif;text-anchor:middle}
          .stop-number{fill:#ffc56e;font:800 13px Inter,ui-sans-serif,system-ui,sans-serif;text-anchor:middle;dominant-baseline:central}
          ul{display:grid;align-content:center;gap:3.8cqw;margin:0;padding:0 0 0 2cqw;font-size:2.55cqw;font-weight:650;line-height:1.35}
          li{padding-left:.5cqw}
          li::marker{color:#ffc56e}
          li:first-child{font-size:3.8cqw;color:#ffc56e;font-weight:800}
          f88-branch,f88-head-office,haiku-mascot{display:block;width:100%;height:100%}
        </style>
        <div class="layout">
          <h2>Góc nhìn Outside in: Hành trình đi Phòng giao dịch</h2>
          <div class="body">
            <svg class="map" viewBox="0 0 760 760" role="img" aria-label="Haiku chạy dọc con đường qua bảy phòng giao dịch F88: ${stops.map(s=>s[2]).join(', ')}; điểm đến cuối là hội sở HO">
              <path d="${road}" fill="none" stroke="#ffc56e" stroke-opacity=".16" stroke-width="38" stroke-linecap="round"/>
              <path d="${road}" fill="none" stroke="#20354a" stroke-width="31" stroke-linecap="round"/>
              <path d="${road}" fill="none" stroke="#ffc56e" stroke-opacity=".75" stroke-width="2.5" stroke-dasharray="10 14" stroke-linecap="round"/>
              ${stops.map(([x,y,name],i)=>`
                <g>
                  <text class="address" x="${x}" y="${y-133}">${name}</text>
                  <foreignObject x="${x-36}" y="${y-113}" width="72" height="71"><f88-branch xmlns="http://www.w3.org/1999/xhtml"></f88-branch></foreignObject>
                  <path d="M${x} ${y-39} V${y-16}" stroke="#74e1bc" stroke-opacity=".5" stroke-width="2"/>
                  <circle cx="${x}" cy="${y}" r="13" fill="#0b1a2c" stroke="#ffc56e" stroke-width="2"/>
                  <text class="stop-number" x="${x}" y="${y}">${i+1}</text>
                </g>`).join('')}
              <g aria-label="Điểm đến cuối: Hội sở HO">
                <text class="address" x="180" y="577" style="fill:#74e1bc">Hội sở</text>
                <foreignObject x="140" y="594" width="80" height="94"><f88-head-office xmlns="http://www.w3.org/1999/xhtml"></f88-head-office></foreignObject>
                <path d="M180 689 V696" stroke="#74e1bc" stroke-width="2"/>
                <circle cx="180" cy="710" r="14" fill="#0b1a2c" stroke="#74e1bc" stroke-width="3"/>
                <circle cx="180" cy="710" r="5" fill="#74e1bc"/>
              </g>
              <g class="traveller">
                <animateMotion dur="22s" repeatCount="indefinite" path="${road}" rotate="0" keyPoints="0;1;1" keyTimes="0;.92;1" calcMode="linear"/>
                <foreignObject x="-42" y="-87" width="84" height="96"><haiku-mascot xmlns="http://www.w3.org/1999/xhtml" pose="run"></haiku-mascot></foreignObject>
              </g>
            </svg>
            <ul>
              <li>7 PGD</li>
              <li>Bản vẽ luồng E2E trọn vòng đời khách hàng</li>
              <li>Báo cáo đánh giá rủi ro luồng E2E tại F88</li>
            </ul>
          </div>
        </div>`;
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.sync = () => {
        const svg = this.shadowRoot.querySelector('.map');
        const paused = this.offscreen || this.motion.matches;
        paused ? svg.pauseAnimations() : svg.unpauseAnimations();
        this.shadowRoot.querySelector('haiku-mascot').toggleAttribute('paused', !!paused);
      };
      this.observer = new IntersectionObserver(entries=>{
        this.offscreen = !entries[0].isIntersecting;
        this.sync();
      });
    }
    connectedCallback() {
      this.observer.observe(this);
      this.motion.addEventListener('change',this.sync);
      this.sync();
    }
    disconnectedCallback() {
      this.observer.disconnect();
      this.motion.removeEventListener('change',this.sync);
    }
  }
  customElements.define('f88-branch-tour',F88BranchTour);
})();
