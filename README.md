# Koncepcja strony J.K. SERWIS (wózki widłowe, Kraków)

Wstępna koncepcja – **to nie jest oficjalna strona J.K. SERWIS**. Strona ma `noindex`.

## Uruchomienie na komputerze

Potrzebny **Node.js 18.20.8+, 20 lub 22** (sprawdź: `node -v`; pobierz z https://nodejs.org – wersja LTS).

```bash
git clone https://github.com/wiktortusznio/koncepcja_jk.git
cd koncepcja_jk
npm install
npm run dev
```

Otwórz http://localhost:4321 w przeglądarce.

Wersja produkcyjna: `npm run build` (wynik w `dist/`), podgląd: `npm run preview`.

> Plików z `dist/` nie otwieraj podwójnym kliknięciem (`file://`) – linki i style nie zadziałają.
> Użyj `npm run preview` albo GitHub Pages.

## Podgląd online (GitHub Pages)

Jednorazowo: **Settings → Pages → Source: „GitHub Actions”**. Potem każdy push na `main`
publikuje stronę pod https://wiktortusznio.github.io/koncepcja_jk/ (workflow `.github/workflows/pages.yml`,
można też uruchomić ręcznie w zakładce Actions).

## Struktura

- `src/data/firma.ts` – dane firmy (tylko z obecnej strony),
- `src/data/wozki.ts` – lista wózków na sprzedaż (na razie placeholdery),
- `src/config.ts` – flaga `koncepcja`, klucz Web3Forms,
- `ANALIZA.md` – problemy obecnej strony, `ZDJECIA.md` – opis zdjęć, `screenshots/` – zrzuty 390 i 1440 px.
