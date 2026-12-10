import { useEffect, useRef } from 'preact/hooks';
import { site } from '../site';
import s from './Header.module.css';

const links = [{ href: '#features', label: 'Features' }];

export function Header() {
  const menu = useRef<HTMLElement>(null);

  // Zamknij menu po przejściu do układu desktopowego, gdzie otwarty popover
  // zostałby w top layer i rozbił nawigację.
  useEffect(() => {
    const mobile = matchMedia('(width <= 48rem)');
    const onChange = ({ matches }: MediaQueryListEvent) => { if (!matches) close(); };
    mobile.addEventListener('change', onChange);
    return () => mobile.removeEventListener('change', onChange);
  }, []);

  function close() {
    if (menu.current?.matches(':popover-open')) menu.current.hidePopover();
  }

  function onNavClick(event: MouseEvent) {
    if ((event.target as Element).closest('a')) close();
  }

  return (
    <header class={s.header}>
      <div class={`container ${s.inner}`}>
        <a class="brand" href="/" aria-label={`${site.name} — home`}>
          <span class="brand-icon" aria-hidden="true">N</span>nexora
        </a>
        <button class={s.toggle} type="button" popovertarget="menu" aria-label="Navigation menu">
          <span /><span /><span />
        </button>
        <nav id="menu" ref={menu} class={s.nav} popover="auto" aria-label="Main navigation" onClick={onNavClick}>
          {links.map(({ href, label }) => <a href={href}>{label}</a>)}
          <a class={s.cta} href={site.signupUrl}>Get started →</a>
        </nav>
      </div>
    </header>
  );
}
