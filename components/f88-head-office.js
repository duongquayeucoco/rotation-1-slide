/* Reusable office-tower destination for the branch journey. */
(() => {
  if (customElements.get('f88-head-office')) return;
  class F88HeadOffice extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <style>:host{display:block;width:100%;height:100%}svg{display:block;width:100%;height:100%}</style>
        <svg viewBox="0 0 100 120" role="img" aria-label="Tòa nhà văn phòng hội sở HO">
          <path d="M10 33 H32 V114 H10Z" fill="#244459" stroke="#74b7ac" stroke-width="2"/>
          <path d="M70 23 H90 V114 H70Z" fill="#244459" stroke="#74b7ac" stroke-width="2"/>
          <rect x="26" y="8" width="49" height="106" rx="3" fill="#dcefe8" stroke="#65b798" stroke-width="2.5"/>
          <rect x="28" y="10" width="45" height="24" rx="2" fill="#178555"/>
          <text x="50.5" y="28" text-anchor="middle" fill="#fff" font-family="Inter,system-ui,sans-serif" font-weight="900" font-size="20">HO</text>
          <g fill="#75b9be">
            <path d="M34 42 h12 v13 H34Z M55 42 h12 v13 H55Z M34 63 h12 v13 H34Z M55 63 h12 v13 H55Z"/>
            <path d="M16 43 h7 v10 H16Z M16 61 h7 v10 H16Z M16 79 h7 v10 H16Z M79 35 h6 v10 H79Z M79 54 h6 v10 H79Z M79 73 h6 v10 H79Z"/>
          </g>
          <rect x="40" y="87" width="21" height="27" rx="2" fill="#4b8791"/>
          <path d="M50.5 88 V113" stroke="#c7eee0" stroke-width="1.5"/>
          <path d="M5 115 H95" stroke="#9ddcc5" stroke-width="4" stroke-linecap="round"/>
        </svg>`;
    }
  }
  customElements.define('f88-head-office',F88HeadOffice);
})();
