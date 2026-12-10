import { define } from '../../define';
import html from './nx-header.html' with { type: 'text' };
import css from './nx-header.css' with { type: 'text' };

define('nx-header', html, css, (root) => {
  const menu = root.querySelector<HTMLElement>('#menu')!;

  // Zamknij mobilne menu po kliknięciu w link.
  menu.addEventListener('click', ({ target }) => {
    if ((target as Element).closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });
});
