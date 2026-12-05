/**
 * Tabirly Astroloji — WordPress sayfa içi (iframe'siz) yükleyici.
 * Kullanım: <div class="tabirly-astro" data-lang="tr"></div>
 *           <script type="module" src=".../tabirly-astro.js"></script>
 * Uygulama, sitenin temasıyla stil çakışması olmasın diye shadow DOM içinde çalışır.
 */
import { createRoot } from 'react-dom/client';
import App from './App';
import css from './index.css?inline';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap';

const HOST_CSS = `
:host{all:initial;display:block;font-family:var(--font-sans);font-size:16px;line-height:1.6;color:var(--text-primary);text-align:left;-webkit-font-smoothing:antialiased}
:host *,:host *::before,:host *::after{box-sizing:border-box}
.tb-astro-root{background:transparent}
`;

function ensureDocumentAssets(cssText: string) {
  // @property kuralları shadow DOM içinde çalışmadığı için belgenin başına taşınır
  if (!document.getElementById('tabirly-astro-props')) {
    const props = cssText.match(/@property[^{]+\{[^}]*\}/g);
    if (props?.length) {
      const s = document.createElement('style');
      s.id = 'tabirly-astro-props';
      s.textContent = props.join('\n');
      document.head.appendChild(s);
    }
  }
  if (!document.getElementById('tabirly-astro-font')) {
    const l = document.createElement('link');
    l.id = 'tabirly-astro-font';
    l.rel = 'stylesheet';
    l.href = FONT_HREF;
    document.head.appendChild(l);
  }
}

function mount(host: HTMLElement) {
  if (host.dataset.tbMounted) return;
  host.dataset.tbMounted = '1';
  const lang = host.dataset.lang === 'en' ? 'en' : 'tr';
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css + HOST_CSS;
  shadow.appendChild(style);
  const container = document.createElement('div');
  container.className = 'tb-astro-root';
  shadow.appendChild(container);
  createRoot(container).render(<App initialLang={lang} inline />);
}

function init() {
  ensureDocumentAssets(css);
  document.querySelectorAll<HTMLElement>('.tabirly-astro').forEach(mount);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
