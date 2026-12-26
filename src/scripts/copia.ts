// Copia de seguridad de lo que la web guarda en el navegador.
const PREFIJO = 'domina-algoritmos-';
type Almacen = Pick<Storage, 'getItem' | 'setItem' | 'removeItem' | 'key' | 'length'>;
const claves = (s: Almacen) => Array.from({ length: s.length }, (_, i) => s.key(i)!).filter((k) => k.startsWith(PREFIJO));

export const copia = (s: Almacen) => JSON.stringify({ web: 'domina-algoritmos', datos: Object.fromEntries(claves(s).map((k) => [k.slice(PREFIJO.length), s.getItem(k)])) }, null, 1);
export const vacia = (s: Almacen) => claves(s).forEach((k) => s.removeItem(k));

/** Une la copia con lo que hay: las lecciones se suman y de cada repaso queda el más avanzado. Devuelve cuántos apartados traía */
export function recupera(s: Almacen, texto: string): number {
  const x = JSON.parse(texto) as { web?: string; datos?: Record<string, unknown> };
  if (x?.web !== 'domina-algoritmos' || !x.datos || typeof x.datos !== 'object') throw new Error('No es una copia');
  const lee = (k: string, vacio: unknown) => { try { return JSON.parse(s.getItem(PREFIJO + k) ?? '') as unknown; } catch { return vacio; } }, entradas = Object.entries(x.datos).filter((e): e is [string, string] => typeof e[1] === 'string');
  for (const [k, v] of entradas) {
    if (k === 'progreso') { const a = lee(k, []), b: unknown = JSON.parse(v); if (!Array.isArray(b)) throw new Error('Progreso mal'); s.setItem(PREFIJO + k, JSON.stringify([...new Set([...(Array.isArray(a) ? a : []), ...b])])); }
    else if (k === 'repaso') { const a = lee(k, {}) as Record<string, { n: number }>, b = JSON.parse(v) as Record<string, { n: number }>; for (const id in b) if (!a[id] || a[id].n < b[id].n) a[id] = b[id]; s.setItem(PREFIJO + k, JSON.stringify(a)); }
    else if (s.getItem(PREFIJO + k) === null) s.setItem(PREFIJO + k, v);
  }
  return entradas.length;
}
