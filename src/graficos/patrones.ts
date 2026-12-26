// Gráficos de la sección 52: buscar un patrón dentro de un texto. Cada lámina sale de ejecutar el algoritmo.
import { arbol, fila, hilera, operacion, type Estado, type T } from './arboles.ts';
import { CELESTE, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

const visible = (c: string) => (c === ' ' ? '␣' : c);
/** El texto y, debajo, el patrón colocado en la posición i. «e» da el estado de la letra j del patrón */
function encima(t: string, p: string, i: number, e: (j: number) => Estado, hechas: number[] = []): string {
  const abajo = [...t].map((_, k) => (k >= i && k < i + p.length ? visible(p[k - i]) : ''));
  return rejilla([[...t].map(visible), abajo], (f, k): Estado => { const j = k - i, dentro = j >= 0 && j < p.length; return dentro ? e(j) : f ? 'fuera' : hechas.some((h) => k >= h && k < h + p.length) ? 'encontrado' : ''; }, { cab: [...t].map((_, k) => k), w: 40, h: 36 });
}
/* 52.1 */
export function ingenua(t: string, p: string): { donde: number[]; comparadas: number; laminas: Lamina[] } {
  const donde: number[] = [], l: Lamina[] = []; let n = 0;
  l.push({ html: operacion('0 comparaciones') + encima(t, p, 0, () => ''), frase: `¿Dónde está «${p}»? Se coloca al principio y se compara de izquierda a derecha.` });
  for (let i = 0; i + p.length <= t.length; i++) {
    let j = 0; while (j < p.length && t[i + j] === p[j]) j++; const ok = j === p.length; n += ok ? j : j + 1; if (ok) donde.push(i);
    l.push({ html: operacion(`${n} comparaciones`) + encima(t, p, i, (k) => (k < j ? 'encontrado' : k === j ? 'otro' : ''), [...donde]), frase: ok ? `Comienzo ${i}: coinciden las ${j}. ¡Encontrado!` : j ? `Comienzo ${i}: coinciden ${j} y falla la siguiente. Se olvida todo y se corre un puesto.` : `Comienzo ${i}: falla la primera. Se corre un puesto.` });
  }
  l.at(-1)!.frase += ` Está en ${lista(donde) || 'ningún sitio'}.`; return { donde, comparadas: n, laminas: l };
}
/* 52.2 */
export function bordes(p: string): { b: number[]; laminas: Lamina[] } {
  const b = [0], l: Lamina[] = [], foto = (frase: string, i: number, k: number) => { const z = [...p].map((_, x) => b[x] ?? ''); l.push({ html: hilera([...p], (x) => (x === i ? 'actual' : x < k ? 'celeste' : x > i - k && x < i ? 'celeste' : ''), (x) => x, (x) => String(z[x])), frase }); };
  foto('Debajo de cada letra irá su borde: cuántas letras del principio se repiten justo hasta ahí. La primera tiene 0.', 0, 0);
  for (let i = 1, k = 0; i < p.length; i++) { const antes = k; while (k && p[i] !== p[k]) k = b[k - 1]; if (p[i] === p[k]) k++; b[i] = k; foto(k ? `Hasta la posición ${i}, las ${k > 1 ? `${k} últimas son iguales a las ${k} primeras` : 'última es igual a la primera'}: «${p.slice(0, k)}».` : antes ? `La ${p[i]} rompe la repetición, y no hay ninguna más corta: 0.` : `Nada del principio se repite al llegar a la ${p[i]}: 0.`, i, k); }
  return { b, laminas: l };
}
export function kmp(t: string, p: string): { donde: number[]; comparadas: number; laminas: Lamina[] } {
  const { b } = bordes(p), donde: number[] = [], l: Lamina[] = []; let k = 0, n = 0;
  l.push({ html: operacion('0 comparaciones') + encima(t, p, 0, () => ''), frase: `Los bordes de «${p}» son ${b.join(', ')}. El texto se lee una vez, sin volver atrás.` });
  for (let i = 0; i < t.length; i++) {
    for (;;) {
      n++; const q = k, ini = i - q;
      if (t[i] === p[q]) { k++; const ok = k === p.length; if (ok) donde.push(ini); l.push({ html: operacion(`${n} comparaciones`) + encima(t, p, ini, (x) => (x < q || ok ? 'encontrado' : x === q ? 'actual' : ''), [...donde]), frase: ok ? `Coinciden las ${k}: está en la posición ${ini}.` : `${t[i]} coincide. Van ${k}.` }); if (ok) k = b[k - 1]; break; }
      l.push({ html: operacion(`${n} comparaciones`) + encima(t, p, ini, (x) => (x < q ? 'encontrado' : x === q ? 'otro' : '')), frase: q ? `Falla con ${q} coincididas. El borde de esas ${q} es ${b[q - 1]}: el patrón se corre ${q - b[q - 1]} y ${b[q - 1] ? `conserva ${b[q - 1]}` : 'empieza de cero'}.` : 'Falla la primera: se pasa a la letra siguiente.' });
      if (!q) break; k = b[q - 1];
    }
  }
  return { donde, comparadas: n, laminas: l };
}
/* 52.3 */
export function huellas(t: string, p: string, M = 13): { donde: number; falsas: number; laminas: Lamina[] } {
  const m = p.length, h = Number(p) % M, l: Lamina[] = []; let falsas = 0, v = Number(t.slice(0, m)) % M; const alta = 10 ** (m - 1);
  l.push({ html: operacion(`${p} → ${h}`) + encima(t, p, 0, () => ''), frase: `La huella de ${p} es su resto al dividir entre ${M}: ${h}. Se busca una ventana con la misma huella.` });
  for (let i = 0; i + m <= t.length; i++) {
    const w = t.slice(i, i + m); if (i) v = (((v - Number(t[i - 1]) * alta) * 10 + Number(t[i + m - 1])) % M + M) % M;
    const igual = v === h, ok = w === p; if (igual && !ok) falsas++;
    l.push({ html: operacion(`${w} → ${v}`) + encima(t, p, i, () => (ok ? 'encontrado' : igual ? 'aviso' : 'celeste')), frase: `${i ? `Sale el ${t[i - 1]} y entra el ${t[i + m - 1]}. ` : ''}Huella ${v}: ${ok ? `es la misma, y al comparar coincide. Está en la posición ${i}.` : igual ? `es la misma, pero al comparar, ${w} no es ${p}. Falsa alarma.` : 'distinta. No hace falta comparar.'}` });
    if (ok) return { donde: i, falsas, laminas: l };
  }
  return { donde: -1, falsas, laminas: l };
}
/* 52.4 */
export function zeta(t: string): { z: number[]; laminas: Lamina[] } {
  const z = [t.length], l: Lamina[] = []; let a = 0, b = 0;
  const foto = (frase: string, i: number) => { const n = z[i], pie = [...t].map((_, k) => (z[k] === undefined ? '' : String(z[k]))); l.push({ html: hilera([...t], (k) => (k === i ? 'actual' : i && k < n ? 'celeste' : k > i && k < i + n && i ? 'encontrado' : ''), (k) => k, (k) => pie[k]), frase }); };
  foto('Debajo de cada posición: cuántas letras desde ahí son iguales a las del principio. La primera es el texto entero.', 0);
  for (let i = 1; i < t.length; i++) { const copia = i < b ? Math.min(b - i, z[i - a]) : 0, dentro = i < b; z[i] = copia; while (i + z[i] < t.length && t[z[i]] === t[i + z[i]]) z[i]++; foto(dentro ? `La posición ${i} está dentro del tramo ya comprobado, y equivale a la ${i - a}. Se copia ${copia}${z[i] > copia ? ` y se sigue comparando: ${z[i]}` : ' y no crece más'}.` : z[i] ? `Desde la ${i} hay ${z[i]} iguales al principio: «${t.slice(i, i + z[i])}».` : `La ${t[i]} no es la primera letra: 0.`, i); if (i + z[i] > b) { a = i; b = i + z[i]; } }
  return { z, laminas: l };
}
/* 52.5 */
export function saltos(t: string, p: string): { donde: number; comparadas: number; laminas: Lamina[] } {
  const m = p.length, s: Record<string, number> = {}; for (let i = 0; i < m - 1; i++) s[p[i]] = m - 1 - i; let n = 0;
  const l: Lamina[] = [{ html: operacion('0 comparaciones') + encima(t, p, 0, () => ''), frase: `Cada letra dice cuánto saltar: ${Object.entries(s).map(([c, x]) => `${c}, ${x}`).join('; ')}. Cualquier otra, ${m}. Se compara desde la derecha.` }];
  for (let i = 0; i + m <= t.length;) {
    let j = m - 1; while (j >= 0 && t[i + j] === p[j]) j--; n += j < 0 ? m : m - j; const c = t[i + m - 1], q = s[c] ?? m;
    l.push({ html: operacion(`${n} comparaciones`) + encima(t, p, i, (k) => (k > j ? 'encontrado' : k === j ? 'otro' : '')), frase: j < 0 ? `Coinciden todas: está en la posición ${i}.` : `Falla. Debajo de la última letra del patrón hay ${c === ' ' ? 'un espacio' : `una ${c}`}: ${s[c] ? `para alinearla con la del patrón, salta ${q}` : `no está en el patrón, salta ${q}`}.` });
    if (j < 0) return { donde: i, comparadas: n, laminas: l }; i += q;
  }
  return { donde: -1, comparadas: n, laminas: l };
}
/* 52.6 */
export const PALABRAS = ['el', 'la', 'cela', 'lar'];
export function varios(texto: string): { sale: string[]; laminas: Lamina[] } {
  type N = { id: string; h: Map<string, N>; a: N | null; f: string[] }; const nuevo = (id: string): N => ({ id, h: new Map(), a: null, f: [] }), r = nuevo('');
  for (const p of PALABRAS) { let n = r; for (const c of p) { if (!n.h.has(c)) n.h.set(c, nuevo(n.id + c)); n = n.h.get(c)!; } n.f.push(p); }
  const sigue = (n: N | null, c: string): N => { while (n && !n.h.has(c)) n = n.a; return n ? n.h.get(c)! : r; }, cola = [r]; for (const n of cola) for (const [c, h] of n.h) { h.a = sigue(n.a, c); h.f.push(...h.a.f); cola.push(h); }
  const pasa = (n: N): T => ({ v: n.id.at(-1) ?? '·', id: n.id || 'raiz', h: [...n.h.values()].map(pasa) }), t = pasa(r), nombre = (n: N) => (n.id ? `«${n.id}»` : 'la raíz');
  const pinta = (n: N, viene = '') => arbol(t, { ancho: 90, paso: 52, e: (v) => (v === (n.id || 'raiz') ? 'actual' : v === viene ? 'aviso' : ''), arista: (h) => (n.id.startsWith(String(h)) ? CELESTE : '') });
  const sale: string[] = [], l: Lamina[] = [{ html: pinta(r) + fila('texto', [...texto]), frase: `Un trie con ${lista(PALABRAS)}. Se empieza en la raíz y se lee «${texto}».` }]; let n = r;
  [...texto].forEach((c, i) => { const v = n; n = sigue(n, c); const baja = v.h.get(c) === n, hay = n.f.map((p) => `${p} en ${i - p.length + 1}`); sale.push(...hay); l.push({ html: pinta(n, baja ? '' : v.id) + fila('texto', [...texto], (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + fila('encontradas', [...sale], (k) => (k >= sale.length - hay.length && hay.length ? 'encontrado' : '')), frase: `${baja ? `Con la ${c} se baja a ${nombre(n)}.` : `Desde ${nombre(v)} no sigue ninguna ${c}. El enlace lleva a ${nombre(n)}.`}${hay.length ? ` Aquí acaba${hay.length > 1 ? 'n' : ''} ${lista(n.f)}.` : ''}` }); });
  return { sale, laminas: l };
}
export const patrones: Record<string, Dibujo> = {
  'pat-ingenua': { nombre: 'Probar cada comienzo', etiqueta: 'Buscar', opciones: ['ana en banana', 'AAB en AAAAAB'], hace: (o) => { const [p, t] = o.split(' en '); return ingenua(t, p).laminas; } },
  'pat-kmp': { nombre: 'Aprovechar lo que ya coincidió', etiqueta: 'Ver', opciones: ['Buscar', 'La tabla de bordes'], hace: (o) => (o === 'Buscar' ? kmp('ABABABC', 'ABABC') : bordes('ABABCABAB')).laminas },
  'pat-rabin': { nombre: 'Comparar huellas', etiqueta: 'Buscar', opciones: ['265', '926'], hace: (o) => huellas('3141592653', o).laminas },
  'pat-z': { nombre: 'Cuánto se parece al principio', etiqueta: 'Texto', opciones: ['ABABCABAB', 'AAAAA'], hace: (o) => zeta(o).laminas },
  'pat-saltos': { nombre: 'Comparar desde el final y saltar', etiqueta: 'Buscar', opciones: ['PERRO', 'GATO'], hace: (o) => saltos('UN GATO Y UN PERRO', o).laminas },
  'pat-varios': { nombre: 'Muchas palabras a la vez', etiqueta: 'Texto', opciones: ['celar', 'bacela'], hace: (o) => varios(o).laminas },
};
