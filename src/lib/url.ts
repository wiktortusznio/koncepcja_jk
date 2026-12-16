/**
 * Buduje adres z uwzględnieniem `base` (np. /koncepcja_jk/ na GitHub Pages).
 * u('/kurs-wozki-widlowe/') → '/koncepcja_jk/kurs-wozki-widlowe/'
 */
export const u = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
};
