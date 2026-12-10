import s from './Steps.module.css';

const steps = [
  { title: 'Create a workspace', text: 'Sign up, name your workspace and invite your team. It takes about two minutes.' },
  { title: 'Bring your work in', text: 'Import tasks from spreadsheets or other tools, or start from a ready-made template.' },
  { title: 'Let it flow', text: 'Add a few automations and watch the busywork quietly disappear.' },
];

export function Steps() {
  return (
    <section class="container section" id="how" aria-labelledby="how-title">
      <div class="section-heading">
        <span class="eyebrow">How it works</span>
        <h2 id="how-title">From sign-up to flow in three steps.</h2>
        <p class="muted">No onboarding calls, no week-long setup. Start small and grow into it.</p>
      </div>
      <ol class={s.steps} role="list">
        {steps.map(({ title, text }) => (
          <li class={s.step}>
            <h3>{title}</h3>
            <p class="muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
