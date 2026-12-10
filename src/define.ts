import baseCss from './styles/base.css' with { type: 'text' };

function sheet(css: string): CSSStyleSheet {
  const result = new CSSStyleSheet();
  result.replaceSync(css);
  return result;
}

const base = sheet(baseCss);
document.adoptedStyleSheets = [base]; // te same style dla dokumentu

export function define(name: string, html: string, css: string, setup?: (root: ShadowRoot) => void): void {
  const template = document.createElement('template');
  template.innerHTML = html;
  const own = sheet(css);

  customElements.define(name, class extends HTMLElement {
    connectedCallback(): void {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode: 'open' });
      root.adoptedStyleSheets = [base, own];
      root.append(template.content.cloneNode(true));
      setup?.(root);
    }
  });
}
