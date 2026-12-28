/* Shared storefront extracted unchanged from the execution-milestones slide. */
(() => {
  if (customElements.get('f88-branch')) return;
  class F88Branch extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <style>:host{display:block;width:100%;height:100%}svg{display:block;width:100%;height:100%}</style>
        <svg viewBox="308 30 126 123" role="img" aria-label="Phòng giao dịch F88">
        <rect x="314" y="42" width="114" height="108" rx="6" fill="#eef4ee" stroke="#008b47" stroke-width="2.5"/>
        <rect x="310" y="32" width="122" height="38" rx="5" fill="#008b47"/>
        <rect x="310" y="65" width="122" height="7" rx="2" fill="#ffd400"/>
        <text x="371" y="61" font-family="Inter,ui-sans-serif,sans-serif" font-weight="900" font-style="italic" font-size="26" fill="#ffffff" text-anchor="middle" letter-spacing="1">F88</text>
        <rect x="329" y="88" width="38" height="62" rx="3" fill="#b8e6cf" stroke="#008b47" stroke-width="2"/>
        <line x1="360" y1="120" x2="360" y2="127" stroke="#006b36" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="378" y="88" width="36" height="38" rx="3" fill="#ccecd9" stroke="#008b47" stroke-width="1.5"/>
        </svg>`;
    }
  }
  customElements.define('f88-branch',F88Branch);
})();
