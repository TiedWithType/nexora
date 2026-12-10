import s from './Stats.module.css';

const stats = [
  { value: '12k+', label: 'Active users' },
  { value: '98%', label: 'Satisfaction' },
  { value: '40+', label: 'Integrations' },
  { value: '24/7', label: 'Support' },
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
