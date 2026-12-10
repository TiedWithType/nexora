import s from './Dashboard.module.css';

const metrics = [
  { label: 'Active projects', value: '248', change: '12.8%' },
  { label: 'Delivered on time', value: '94.2%', change: '8.4%' },
];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const weekly = [35, 55, 45, 75, 60, 90, 80];
const summary = days.map((day, i) => `${day} ${weekly[i]}%`).join(', ');
const chartLabel = 'Tasks completed this week';

export function Dashboard() {
  return (
    <figure class={s.dashboard} aria-label="Workspace dashboard preview">
      <div class={s.top}>
        <div class={s.dots} aria-hidden="true"><span /><span /><span /></div>
        <span class={`muted ${s.label}`}>Workspace overview</span>
      </div>
      <div class={s.content}>
        {metrics.map(({ label, value, change }) => (
          <div class={s.panel}>
            <span class={`muted ${s.label}`}>{label}</span>
            <strong>{value}</strong>
            <span class={s.change}><span aria-hidden="true">↑</span> {change} vs last month</span>
          </div>
        ))}
        <div class={`${s.panel} ${s.chart}`}>
          <span class={`muted ${s.label}`}>{chartLabel}</span>
          <div class={s.bars} role="img" aria-label={`${chartLabel}: ${summary}`}>
            {weekly.map((value) => <span style={{ '--h': `${value}%` }} />)}
          </div>
        </div>
      </div>
    </figure>
  );
}
