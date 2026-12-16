/**
 * Fakty o firmie – WYŁĄCZNIE z obecnej strony www.jkserwis.com.pl.
 * Niczego tu nie dopisywać bez potwierdzenia przez właściciela.
 *
 * UWAGA: numer konta bankowego jest na obecnej stronie, ale celowo go NIE umieszczamy.
 */
export const firma = {
  nazwa: 'J.K. SERWIS',
  nazwaPelna: 'J.K. SERWIS Jacek Kłosiński',
  nip: '659-117-11-32',
  telefony: [
    { label: '505 114 542', href: 'tel:+48505114542', typ: 'komórka' },
    { label: '606 287 547', href: 'tel:+48606287547', typ: 'komórka' },
    { label: '12 648 14 71', href: 'tel:+48126481471', typ: 'stacjonarny' },
  ],
  email: 'biuro@jkserwis.com.pl',
  /**
   * DO POTWIERDZENIA: na obecnej stronie są DWA różne adresy
   * (stopka vs podstrona Kontakt). Który jest aktualny / siedziba vs warsztat?
   */
  adresy: [
    {
      zrodlo: 'stopka obecnej strony',
      ulica: 'os. Wysokie 12/39',
      kod: '31-819',
      miasto: 'Kraków',
    },
    {
      zrodlo: 'podstrona „Kontakt” obecnej strony',
      ulica: 'ul. Jagiellońska 243',
      kod: '32-010',
      miasto: 'Luborzyca',
    },
  ],
  rzetelnaFirma: {
    // Link z odznaki na obecnej stronie (wizytówka firmy w programie Rzetelna Firma).
    href: 'https://wizytowka.rzetelnafirma.pl/pl?source=1&banner=NT0GCL1A',
  },
} as const;

export const mapsUrl = (a: { ulica: string; kod: string; miasto: string }) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${a.ulica}, ${a.kod} ${a.miasto}`);
