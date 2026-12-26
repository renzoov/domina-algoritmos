// El buscador: sin tildes ni mayúsculas, todas las palabras tienen que aparecer. El título pesa más; el texto de la lección, menos.
export interface Ficha { t: string; u: string; s: string; k: 'Lección' | 'Reto' | 'Problema' | 'Diccionario' | 'Proyecto' | 'Página'; /** Otros nombres */ o?: string; /** Las demás palabras de la lección */ c?: string }
export const limpia = (x: string) => x.normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().replace(/[^a-z0-9ñ*#+]+/g, ' ').trim();
const VACIAS = new Set(['de', 'la', 'el', 'los', 'las', 'un', 'una', 'en', 'y', 'a', 'con', 'que', 'por', 'para', 'del']);

/** Las formas de una palabra que valen: «montículos» también busca «montículo», y «matriz», «matrices». */
export function formas(p: string): string[] {
  if (p.length < 4) return [p];
  if (p.endsWith('ces')) return [p, `${p.slice(0, -3)}z`];
  if (/[lrndj]es$/.test(p)) return [p, p.slice(0, -2)];
  if (p.endsWith('s')) return [p, p.slice(0, -1)];
  return p.endsWith('z') ? [p, `${p.slice(0, -1)}c`] : [p];
}
/** Las palabras del texto de una lección, sin repetir y sin el código de la página. */
export function palabrasDe(mdx: string): Set<string> {
  const texto = mdx.replace(/^import .*$/gm, '').replace(/^#+|\*+/gm, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/<\/?[A-Za-z][\w.]*/g, ' ').replace(/\b[\w-]+=(?=["'{])/g, ' ');
  return new Set(limpia(texto).split(' ').filter((p) => p.length > 2 && !/^\d/.test(p) && !VACIAS.has(p)));
}
export function prepara(fichas: Ficha[]) { return fichas.map((f) => ({ f, t: ` ${limpia(f.t)}`, o: ` ${limpia(f.o ?? '')}`, s: ` ${limpia(f.s)}`, c: ` ${f.c ?? ''}` })); }
export function busca(listas: ReturnType<typeof prepara>, texto: string, tope = 30): Ficha[] {
  const entero = limpia(texto), todas = entero.split(' ').filter(Boolean), palabras = todas.some((p) => !VACIAS.has(p)) ? todas.filter((p) => !VACIAS.has(p)) : todas;
  if (!palabras.length) return [];
  const sale: { f: Ficha; n: number }[] = [];
  const juntas = palabras.map(formas), enteros = todas.length === 1 ? formas(entero) : [entero];
  for (const { f, t, o, s, c } of listas) {
    let n = enteros.some((x) => t === ` ${x}` || o === ` ${x}`) ? 40 : t.startsWith(` ${entero}`) ? 12 : 0;
    // Se busca por el comienzo de cada palabra: «mont» encuentra «montículo»
    const va = juntas.every((fs) => { const en = (x: string) => fs.some((p) => x.includes(` ${p}`)), x = en(t) ? 10 : en(o) ? 8 : en(s) ? 3 : en(c) ? 1 : 0; n += x; return x > 0; });
    if (va) sale.push({ f, n: n - t.length / 100 });
  }
  return sale.sort((a, b) => b.n - a.n).slice(0, tope).map((x) => x.f);
}
