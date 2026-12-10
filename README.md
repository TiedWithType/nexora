# Nexora

Landing page w [Preact](https://preactjs.com) + [Vite](https://vite.dev). HTML jest prerenderowany
przy buildzie (`@preact/preset-vite`), więc strona działa i indeksuje się bez JS — na kliencie
Preact tylko hydratuje gotowy markup (menu mobilne).

    bun install
    bun dev          # serwer deweloperski
    bun run build    # wynik w dist/ (z prerenderem)
    bun run preview  # podgląd builda
    bun run typecheck

## Struktura

- `index.html` — szablon dokumentu (stałe meta, skip-link, `#app`)
- `src/main.tsx` — hydratacja + `prerender()` (tytuł, meta/OG, preload fontu)
- `src/App.tsx` — skład strony
- `src/components/*.tsx` + `*.module.css` — sekcje ze stylami w zakresie komponentu (CSS Modules)
- `src/styles/global.css` — tokeny (`:root`) i współdzielone klasy (`.button`, `.eyebrow`, `.section-heading`, …)
- `src/nav.ts` — kotwice sekcji (nagłówek + stopka)
- `src/site.ts` — nazwa, opis, adres rejestracji (`signupUrl`) i produkcyjny (`url`)

## Do uzupełnienia

- `signupUrl` w `src/site.ts` — na razie prowadzi do sekcji CTA (`#start`).
- `url` w `src/site.ts` — włącza absolutne `canonical` i `og:url`.
- Treści FAQ (`src/components/Faq.tsx`) i liczby w `Stats.tsx` — przykładowe, do potwierdzenia z ofertą.
- Obraz `og:image` (1200×630), jeśli potrzebne są podglądy linków z grafiką.
