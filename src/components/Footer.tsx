import { site } from '../site';
import { sections } from '../nav';
import s from './Footer.module.css';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer class={s.footer}>
      <div class={`container ${s.inner}`}>
        <div class={s.about}>
          <a href="/" class="brand"><span class="brand-icon" aria-hidden="true">N</span>nexora</a>
          <p class="muted">Built for teams who’d rather do the work than manage it.</p>
        </div>
        <nav class={s.nav} aria-label="Footer">
          {sections.map(({ href, label }) => <a href={href}>{label}</a>)}
        </nav>
        <small class={`muted ${s.copy}`}>© {year} {site.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
