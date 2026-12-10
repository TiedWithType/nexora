# Nexora

Statyczna strona w [Astro](https://astro.build): HTML generowany przy buildzie, zero JS na starcie
(poza kilkoma liniami zamykającymi menu mobilne).

    bun install
    bun dev          # serwer deweloperski
    bun run build    # wynik w dist/
    bun run preview  # podgląd builda
    bun run typecheck

## Struktura

- `src/pages/index.astro` — skład strony
- `src/layouts/Base.astro` — `<head>`, meta/OG, font, skip-link
- `src/components/*.astro` — sekcje ze stylami w zakresie komponentu
- `src/styles/global.css` — tokeny (`:root`) i współdzielone klasy (`.button`, `.eyebrow`, …)
- `src/site.ts` — nazwa, opis i adres rejestracji (`signupUrl`)

## Do uzupełnienia

- `signupUrl` w `src/site.ts` — na razie prowadzi do sekcji CTA (`#start`).
- `site` w `astro.config.mjs` — włącza absolutne `canonical` i `og:url`.
- Odpowiedzi w FAQ (`Faq.astro`) i liczby w `Stats.astro` — przykładowe, do potwierdzenia z ofertą.
- Obraz `og:image` (1200×630), jeśli potrzebne są podglądy linków z grafiką.
