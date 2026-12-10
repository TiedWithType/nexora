import { Dashboard } from './Dashboard';
import { site } from '../site';
import s from './Hero.module.css';

export function Hero() {
  return (
    <section class={`container ${s.hero}`} aria-labelledby="hero-title">
      <div class={s.content}>
        <span class="eyebrow">One workspace, zero tab-hopping</span>
        <h1 id="hero-title" class={s.title}>Your work.<br />Your <span class={s.accent}>flow.</span></h1>
        <p class={`muted ${s.description}`}>{site.description}</p>
        <div class={s.actions}>
          <a href={site.signupUrl} class="button button-primary">Start for free →</a>
          <a href="#features" class="button button-secondary">Explore features</a>
        </div>
        <p class={`muted ${s.note}`}>Free plan with no time limit · No credit card required</p>
      </div>
      <Dashboard />
    </section>
  );
}
