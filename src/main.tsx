import '@fontsource-variable/quicksand';
import quicksandLatin from '@fontsource-variable/quicksand/files/quicksand-latin-wght-normal.woff2?url';
import hydrate from 'preact-iso/hydrate';
import ssr from 'preact-iso/prerender';
import './styles/global.css';
import { App } from './App';
import { site } from './site';

if (typeof window !== 'undefined') {
  hydrate(<App />, document.getElementById('app')!);
}

type Tag = { type: string; props: Record<string, string> };

export async function prerender() {
  const { html } = await ssr(<App />);
  const canonical = site.url ? new URL('/', site.url).href : undefined;

  const elements = new Set<Tag>([
    { type: 'meta', props: { name: 'description', content: site.description } },
    { type: 'link', props: { rel: 'preload', href: quicksandLatin, as: 'font', type: 'font/woff2', crossorigin: '' } },
    { type: 'meta', props: { property: 'og:type', content: 'website' } },
    { type: 'meta', props: { property: 'og:site_name', content: site.name } },
    { type: 'meta', props: { property: 'og:title', content: site.title } },
    { type: 'meta', props: { property: 'og:description', content: site.description } },
    { type: 'meta', props: { name: 'twitter:card', content: 'summary' } },
  ]);
  if (canonical) {
    elements.add({ type: 'link', props: { rel: 'canonical', href: canonical } });
    elements.add({ type: 'meta', props: { property: 'og:url', content: canonical } });
  }

  return { html, head: { lang: 'en', title: site.title, elements } };
}
