# Analiza obecnej strony www.jkserwis.com.pl

Stan na 16.12.2026. Dokument wewnętrzny – nie trafia na stronę.

## Problemy techniczne

- **Brak HTTPS** – strona działa tylko po `http://`, `https://` nie odpowiada. Przeglądarki oznaczają ją jako
  „Niezabezpieczona”, a formularz kontaktowy wysyła dane bez szyfrowania. Google traktuje HTTPS jako sygnał rankingowy.
- Stary szablon na jQuery 1.11 + slider Cycle2; adresy podstron typu `index.php?id=Serwis+w%C3%B3zk%C3%B3w,5` (nieczytelne, słabe dla SEO).
- Slider z dwoma panoramami (najpewniej stock) zamiast zdjęć firmy.

## Dane kontaktowe

- **Dwa różne adresy:** stopka – os. Wysokie 12/39, 31-819 Kraków; podstrona Kontakt – ul. Jagiellońska 243, 32-010 Luborzyca.
  Klient nie wie, dokąd jechać. W koncepcji pokazujemy oba z oznaczeniem [DO POTWIERDZENIA].
- **Numer konta bankowego publicznie na stronie Kontakt** – zbędne na stronie usługowej i ułatwia podszywanie się
  (fałszywe faktury z podmienionym numerem). W koncepcji pominięty celowo.
- Na podstronie Kontakt podany jest tylko jeden telefon (606 287 547), w stopce trzy.

## Treść

- Podstrony mają po 1–3 zdania:
  - **Szkolenia:** jedno zdanie („Prowadzimy szkolenia operatorów wózków widłowych”) – brak terminów, ceny, czasu trwania, informacji o egzaminie.
  - **Transport:** jedno zdanie („Posiadamy pomoc drogową o ładowności do 6,5t”).
  - Sprzedaż, Serwis, UDT, Części – po 2–5 zdań lub krótka lista.
  Google nie ma czego pokazać na frazy typu „kurs wózki widłowe Kraków”, „serwis wózków widłowych Kraków”.
- **Brak listy wózków na sprzedaż** (model, rok, motogodziny, cena, zdjęcia) – a to główny powód wizyty kupującego.
- **Brak cennika / terminów kursów.**
- Wynajem wspomniany tylko w jednym zdaniu na stronie głównej, bez podstrony.
- Na podstronie „Części” jest zdanie o wózkach Linde, które pasuje raczej do „Sprzedaży”.
- Brak wyraźnego wezwania do działania (telefon nieklikalny w treści, brak przycisku „Zgłoś serwis”).

## Literówki

- „CZYTAJ WIECEJ” (powinno być „więcej”) – na stronie głównej przy każdej usłudze,
- „róznych” (→ „różnych”) – strona główna i Serwis,
- „podnosników” (→ „podnośników”) – podstrona Serwis (trzykrotnie),
- „oś. Wysokie” (→ „os. Wysokie”) – stopka, na każdej podstronie,
- „1.6 tony” – w polskim zapisie przecinek: „1,6 t”.

## Co proponuje koncepcja

- Trzy ścieżki w hero dla trzech typów klientów: awaria/serwis, zakup/wynajem wózka, kurs.
- Klikalne telefony wszędzie + przyklejony pasek „Zadzwoń · Zgłoś serwis” na telefonie.
- Formularz zgłoszenia serwisu (urządzenie, marka, opis, miejscowość, telefon), zapytania o wózek i zapisu na kurs.
- Osobne podstrony pod frazy: serwis wózków widłowych Kraków, przeglądy UDT, kurs na wózki widłowe Kraków,
  wózki widłowe używane Linde – z przyjaznymi adresami URL.
- Lista wózków na sprzedaż jako dane (`src/data/wozki.ts`) – łatwa do aktualizacji.
- HTTPS, JSON-LD LocalBusiness (adres po potwierdzeniu), szybka strona statyczna.
