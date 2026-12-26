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

type Listas = ReturnType<typeof prepara>;
/** Letras que sobran, faltan, cambian o están cruzadas entre lo escrito y el comienzo de una palabra, y con la palabra entera. */
export function errores(escrita: string, palabra: string, tope = Infinity): { comienzo: number; entera: number } {
  let antes: number[] = [], fila = Array.from({ length: palabra.length + 1 }, (_, j) => j);
  for (let i = 1; i <= escrita.length; i++) {
    const nueva = [i];
    for (let j = 1; j <= palabra.length; j++) {
      nueva[j] = Math.min(nueva[j - 1] + 1, fila[j] + 1, fila[j - 1] + (escrita[i - 1] === palabra[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && escrita[i - 1] === palabra[j - 2] && escrita[i - 2] === palabra[j - 1]) nueva[j] = Math.min(nueva[j], antes[j - 2] + 1);
    }
    [antes, fila] = [fila, nueva];
    if (Math.min(...antes) > tope && Math.min(...fila) > tope) break; // ya no puede bajar: ahorra casi todo el trabajo
  }
  return { comienzo: Math.min(...fila), entera: fila[palabra.length] };
}
// Las palabras de la web, cómo se escriben de verdad y cuánto pesan. Se calcula una vez, la primera que hace falta
const vocabularios = new WeakMap<Listas, Map<string, { real: string; peso: number }>>();
function vocabulario(listas: Listas) {
  let v = vocabularios.get(listas);
  if (v) return v;
  vocabularios.set(listas, v = new Map());
  const mete = (texto: string, peso: number) => {
    for (const real of texto.toLowerCase().split(/[^\p{L}\p{Mn}]+/u)) {
      const p = limpia(real);
      if (p.length < 4 || p.includes(' ')) continue;
      const ya = v.get(p);
      if (ya) ya.peso += peso; else v.set(p, { real, peso });
    }
  };
  for (const { f } of listas) { mete(f.t, 20); mete(f.o ?? '', 20); mete(f.s, 3); }
  for (const { c } of listas) mete(c, 1); // al final: el texto viene sin tildes, y manda la primera forma
  return v;
}
/** Las palabras de la web más parecidas a una mal escrita. Hasta 7 letras se perdona un error; desde 8, dos. */
function parecidas(listas: Listas, p: string): string[] {
  const tope = p.length < 4 || /\d/.test(p) ? 0 : p.length < 8 ? 1 : 2;
  if (!tope) return [];
  const sale: { real: string; peso: number; e: ReturnType<typeof errores> }[] = [];
  for (const [q, { real, peso }] of vocabulario(listas)) {
    if (q.length < p.length - tope) continue;
    const e = errores(p, q, tope);
    // Con dos errores, solo palabras de algún título: si no, «adatador» acabaría en «agotador»
    if (e.comienzo <= (peso < 20 ? 1 : tope)) sale.push({ real, peso, e });
  }
  const entra = (x: number) => (x <= tope ? 0 : 1); // la palabra entera antes que un comienzo parecido
  return sale.sort((a, b) => entra(a.e.entera) - entra(b.e.entera) || a.e.comienzo - b.e.comienzo || b.peso - a.peso).slice(0, 5).map((x) => x.real);
}
/** Busca y, si no hay nada, prueba a corregir las palabras que no están en la web. «por» es lo que se buscó en su lugar. */
export function encuentra(listas: Listas, texto: string, tope = 30): { fichas: Ficha[]; por?: string } {
  const fichas = busca(listas, texto, tope);
  if (fichas.length) return { fichas };
  let frases = [''];
  for (const p of limpia(texto).split(' ')) {
    const opciones = VACIAS.has(p) || busca(listas, p, 1).length ? [p] : parecidas(listas, p);
    frases = frases.flatMap((f) => opciones.map((o) => `${f} ${o}`.trim())).slice(0, 25);
  }
  for (const por of frases) { const r = busca(listas, por, tope); if (r.length) return { fichas: r, por }; }
  return { fichas: [] };
}
/** La frase cuando se ha corregido lo escrito */
export const corregido = (q: string, por: string) => `«${q}» no sale en la web. Esto es lo que hay de «${por}»:`;
