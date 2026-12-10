import { site } from '../site';
import s from './Footer.module.css';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer class={s.footer}>
      <div class={`container ${s.inner}`}>
        <a href="/" class="brand"><span class="brand-icon" aria-hidden="true">N</span>nexora</a>
        <small class={`muted ${s.copy}`}>© {year} {site.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
