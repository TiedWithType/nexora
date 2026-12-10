import s from './Stats.module.css';

const stats = [
  { value: '12k+', label: 'People working in Nexora' },
  { value: '98%', label: 'Would recommend us' },
  { value: '40+', label: 'Ready-made integrations' },
  { value: '24/7', label: 'Support from real people' },
];

export function Stats() {
  return (
    <section class="container" aria-label="Key numbers">
      <dl class={s.stats}>
        {stats.map(({ value, label }) => (
          <div class={s.item}>
            <dt class="muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
