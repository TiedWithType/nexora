import { site } from '../site';
import s from './Cta.module.css';

export function Cta() {
  return (
    <section class="container section" id="start" aria-labelledby="cta-title">
      <div class={s.cta}>
        <div>
          <span class="eyebrow">Ready when you are</span>
          <h2 id="cta-title" class={s.title}>Give your team room to think.</h2>
          <p class="muted">Set up your workspace in a couple of minutes. Free for small teams, no credit card needed.</p>
        </div>
        <a href={site.signupUrl} class="button button-primary">Create your workspace →</a>
      </div>
    </section>
  );
}
