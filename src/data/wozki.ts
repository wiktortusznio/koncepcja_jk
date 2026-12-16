/**
 * Wózki widłowe na sprzedaż.
 *
 * KONCEPCJA: lista jest pusta / wypełniona placeholderami.
 * Każde pole null = [DO UZUPEŁNIENIA]. Docelowo dane od firmy (lub z prostego CMS-a).
 */
export type Naped = 'Diesel' | 'LPG' | 'elektryczny';

export interface Wozek {
  id: string;
  /** np. „Linde H16D” */
  model: string | null;
  naped: Naped | null;
  /** udźwig w tonach, np. 1.6 */
  udzwigT: number | null;
  rok: number | null;
  motogodziny: number | null;
  /** cena netto w PLN; null = „zapytaj o cenę” albo [DO UZUPEŁNIENIA] */
  cenaNetto: number | null;
  /** ścieżka do zdjęcia w /public; null = placeholder */
  zdjecie: string | null;
  opis?: string | null;
}

export const wozki: Wozek[] = [
  { id: 'placeholder-1', model: null, naped: null, udzwigT: null, rok: null, motogodziny: null, cenaNetto: null, zdjecie: null },
  { id: 'placeholder-2', model: null, naped: null, udzwigT: null, rok: null, motogodziny: null, cenaNetto: null, zdjecie: null },
  { id: 'placeholder-3', model: null, naped: null, udzwigT: null, rok: null, motogodziny: null, cenaNetto: null, zdjecie: null },
];
