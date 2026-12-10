import { site } from '../site';
import s from './Cta.module.css';

export function Cta() {
  return (
    <section class="container section" id="start" aria-labelledby="cta-title">
      <div class={s.cta}>
        <div>
          <span class="eyebrow">Ready when you are</span>
          <h2 id="cta-title" class={s.title}>Make room for better ideas.</h2>
          <p class="muted">Start building your better workflow today.</p>
        </div>
        <a href={site.signupUrl} class="button button-primary">Get started for free →</a>
      </div>
    </section>
  );
}
