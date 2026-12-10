import s from './Features.module.css';

const features = [
  { icon: '◈', title: 'Smart dashboard', text: 'Status, deadlines and blockers of every project at a glance — no status meeting required.' },
  { icon: '⌘', title: 'Real-time collaboration', text: 'Comment, assign and decide right next to the work, not in a separate chat thread.' },
  { icon: '↗', title: 'Analytics that build themselves', text: 'Spot bottlenecks early with reports generated from what your team is already doing.' },
  { icon: '⚡', title: 'Workflow automation', text: 'Turn repetitive steps into rules: move tasks, ping reviewers, wrap up finished sprints.' },
  { icon: '◇', title: 'Integrations', text: 'Plug in the chat, code, calendar and storage tools your team already relies on.' },
  { icon: '◎', title: 'Secure by design', text: 'Encryption in transit and at rest, granular permissions and single sign-on for larger teams.' },
];

export function Features() {
  return (
    <section class="container section" id="features" aria-labelledby="features-title">
      <div class="section-heading">
        <span class="eyebrow">What's inside</span>
        <h2 id="features-title">Everything your team needs. Nothing it doesn’t.</h2>
        <p class="muted">Plan, discuss, track and automate in one place. Every part knows about the others, so nothing falls through the cracks between tools.</p>
      </div>
      <ul class={s.grid} role="list">
        {features.map(({ icon, title, text }) => (
          <li class={s.card}>
            <span class={s.icon} aria-hidden="true">{icon}</span>
            <h3>{title}</h3>
            <p class="muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
