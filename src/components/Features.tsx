import s from './Features.module.css';

const features = [
  { icon: '◈', title: 'Smart dashboard', text: 'All your important information in one clear view.' },
  { icon: '⌘', title: 'Team collaboration', text: 'Bring your team together and keep everyone aligned.' },
  { icon: '↗', title: 'Advanced analytics', text: 'Turn complex data into actionable insights.' },
  { icon: '⚡', title: 'Workflow automation', text: 'Automate repetitive tasks and save valuable time.' },
  { icon: '◇', title: 'Integrations', text: 'Connect the tools you already use every day.' },
  { icon: '◎', title: 'Secure by design', text: 'Your data stays protected at every step.' },
];

export function Features() {
  return (
    <section class="container section" id="features" aria-labelledby="features-title">
      <div class="section-heading">
        <span class="eyebrow">Everything you need</span>
        <h2 id="features-title">Tools that move your work forward.</h2>
        <p class="muted">Everything works together in one flexible, intelligent workspace.</p>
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
