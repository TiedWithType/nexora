// Statycznie: style bazowe (w tym placeholdery) muszą być przed obserwatorem.
import './define';

const loaders: Record<string, () => Promise<unknown>> = {
  'nx-header': () => import('./components/nx-header/nx-header'),
  'nx-hero': () => Promise.all([
    import('./components/nx-hero/nx-hero'),
    import('./components/nx-dashboard/nx-dashboard'),
  ]),
  'nx-stats': () => import('./components/nx-stats/nx-stats'),
  'nx-features': () => import('./components/nx-features/nx-features'),
  'nx-cta': () => import('./components/nx-cta/nx-cta'),
  'nx-footer': () => import('./components/nx-footer/nx-footer'),
};

const loadAll = () => Promise.all(Object.values(loaders).map((load) => load()));

const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    observer.unobserve(target);
    void loaders[target.localName]!();
  }
}, { rootMargin: '200px' });

for (const tag of Object.keys(loaders)) {
  const element = document.querySelector(tag);
  if (element) observer.observe(element);
}

async function scrollToHash(hash: string): Promise<void> {
  await loadAll(); // inaczej cel przesunąłby się w trakcie przewijania
  document.getElementById(hash.slice(1))?.scrollIntoView();
}

// Linki-kotwice (także z shadow DOM).
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
  const hash = link?.getAttribute('href');
  if (!hash?.startsWith('#') || !document.getElementById(hash.slice(1))) return;

  event.preventDefault();
  history.pushState(null, '', hash);
  void scrollToHash(hash);
});

if (location.hash) void scrollToHash(location.hash);
