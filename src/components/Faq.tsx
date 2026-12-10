import s from './Faq.module.css';

const faq = [
  {
    q: 'Is the free plan really free?',
    a: 'Yes. Small teams can use the core features with no time limit and without adding a card. You only pay when you need more seats or advanced automation.',
  },
  {
    q: 'Can we move our existing work over?',
    a: 'You can import tasks from CSV files and popular project tools, or start from a template and move things over gradually.',
  },
  {
    q: 'Who can see our data?',
    a: 'Only the people you invite. Permissions can be set per workspace, project and document.',
  },
  {
    q: 'What if it isn’t a fit?',
    a: 'Export everything and cancel at any time, straight from the settings. No emails, no retention calls.',
  },
];

export function Faq() {
  return (
    <section class="container section" id="faq" aria-labelledby="faq-title">
      <div class="section-heading">
        <span class="eyebrow">FAQ</span>
        <h2 id="faq-title">Questions, answered.</h2>
      </div>
      <div class={s.list}>
        {faq.map(({ q, a }) => (
          <details class={s.item} name="faq">
            <summary>{q}</summary>
            <p class="muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
