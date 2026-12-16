# Koncepcja strony J.K. SERWIS – zasady projektu

Typ projektu: **KONCEPCJA** (wstępna propozycja do rozmowy z firmą, nie oficjalna strona).

## Zasady koncepcji

- Baner na każdej stronie: „Wstępna koncepcja… To nie jest oficjalna strona J.K. SERWIS” (`src/components/KoncepcjaBanner.astro`).
- `noindex, nofollow` w `<head>` + `public/robots.txt` z `Disallow: /`.
- Flaga `koncepcja: true` w `src/config.ts` steruje banerem, noindex i dopiskiem w stopce.
- **Tylko fakty z obecnej strony** (`src/data/firma.ts`). Niczego nie dopisywać.
- Luki oznaczać widocznie: `<Todo>…</Todo>` → `[DO UZUPEŁNIENIA: …]`, `<Todo kind="potwierdzenia">` → `[DO POTWIERDZENIA: …]`.
- **Nie umieszczać numeru konta bankowego.**
- Nie wpisywać faktów o egzaminach i uprawnieniach operatorów, których firma nie podała.
- Zdjęcia tylko od firmy / z jej strony; braki = placeholder „W finalnej wersji: zdjęcia Państwa wózków i realizacji”. Bez stocków i AI.

## Technika

- Astro 5 (statyczne, Node ≥ 18.20.8), `npm run build` → `dist/`. Ścieżki wewnętrzne zawsze przez `u()` z `src/lib/url.ts` (obsługa `base` na GitHub Pages).
- Formularze: Web3Forms, klucz w `src/config.ts` (`web3formsKey`); pusty = tryb demo.
- Kolory z oryginału: czerwień logo `#ed1c24`, grafit `#231f20`, szarość `#dedede` (`src/styles/global.css`).
