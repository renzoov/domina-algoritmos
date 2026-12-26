// Gráficos de la sección 51: problemas con cadenas. Cada lámina sale de ejecutar el algoritmo.
import { fila, hilera, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista } from './red.ts';

const visible = (c: string) => (c === ' ' ? '␣' : c);
const esLetra = (c: string) => /[a-z0-9]/i.test(c);

/* 51.1 */
export function frase(t: string): { ok: boolean; laminas: Lamina[] } {
  const l: Lamina[] = [], hechas = new Set<number>();
  const foto = (texto: string, i = -1, j = -1, e: Estado = 'actual') => { const h = new Set(hechas); l.push({ html: hilera([...t].map(visible), (k) => (k === i || k === j ? e : h.has(k) ? 'encontrado' : !esLetra(t[k]) ? 'fuera' : '')), frase: texto }); };
  foto(`«${t}». Los espacios no cuentan, y una mayúscula vale lo mismo que su minúscula.`);
  let i = 0, j = t.length - 1;
  while (i < j) {
    if (!esLetra(t[i])) { foto(`La posición ${i} es un espacio: el marcador izquierdo la salta.`, i, -1, 'aviso'); i++; continue; }
    if (!esLetra(t[j])) { foto(`La posición ${j} es un espacio: el marcador derecho la salta.`, j, -1, 'aviso'); j--; continue; }
    if (t[i].toLowerCase() !== t[j].toLowerCase()) { foto(`${t[i]} y ${t[j]} son distintas. No es un palíndromo.`, i, j, 'otro'); return { ok: false, laminas: l }; }
    foto(`${t[i]} y ${t[j]}: iguales. Los dos marcadores se acercan.`, i, j); hechas.add(i).add(j); i++; j--;
  }
  foto('Los marcadores se han juntado sin encontrar diferencias: es un palíndromo.'); return { ok: true, laminas: l };
}
/* 51.2 */
export function anagrama(a: string, b: string): { ok: boolean; laminas: Lamina[] } {
  const letras = [...new Set(a + b)].sort(), v: Record<string, number> = Object.fromEntries(letras.map((c) => [c, 0])), l: Lamina[] = [];
  const foto = (texto: string, i = -1, toca: string[] = [], fin = false) => { const n = letras.map((c) => v[c]); l.push({ html: fila('suma', [...a], (k) => (k === i ? 'actual' : '')) + fila('resta', [...b], (k) => (k === i ? 'actual' : '')) + hilera(n, (k): Estado => (fin ? (n[k] ? 'otro' : 'encontrado') : toca.includes(letras[k]) ? 'actual' : ''), (k) => letras[k]), frase: texto }); };
  foto('Un contador por letra, todos en 0. La primera palabra suma y la segunda resta.');
  for (let i = 0; i < a.length; i++) { v[a[i]]++; v[b[i]]--; foto(a[i] === b[i] ? `La ${a[i]} suma y resta: se queda igual.` : `La ${a[i]} suma 1. La ${b[i]} resta 1.`, i, [a[i], b[i]]); }
  const mal = letras.filter((c) => v[c]); foto(mal.length ? `${lista(mal)} no ${mal.length > 1 ? 'quedan' : 'queda'} en 0: no son anagramas.` : 'Todos en 0: tienen las mismas letras. Son anagramas.', -1, [], true); return { ok: !mal.length, laminas: l };
}
/* 51.3 */
export function cuenta(t: string): { veces: Record<string, number>; laminas: Lamina[] } {
  const v: Record<string, number> = {}, l: Lamina[] = [];
  const foto = (texto: string, i = -1) => { const ks = Object.keys(v), n = ks.map((k) => v[k]); l.push({ html: hilera([...t], (k) => (k === i ? 'actual' : i < 0 || k < i ? 'fuera' : '')) + fila('letra', ks, (k) => (ks[k] === t[i] ? 'actual' : '')) + fila('veces', n, (k) => (ks[k] === t[i] ? 'actual' : '')), frase: texto }); };
  l.push({ html: hilera([...t]) + fila('letra', []) + fila('veces', []), frase: 'La tabla empieza vacía. Se lee el texto una sola vez.' });
  [...t].forEach((c, i) => { const nueva = !v[c]; v[c] = (v[c] ?? 0) + 1; foto(nueva ? `La ${c} no estaba: entra con 1.` : `La ${c} ya estaba: pasa a ${v[c]}.`, i); });
  const max = Math.max(...Object.values(v)); foto(`Terminado. La que más sale: ${Object.keys(v).find((k) => v[k] === max)}, ${max} veces.`); return { veces: v, laminas: l };
}
/* 51.4 */
export function unCambio(x: string, y: string): { ok: boolean; laminas: Lamina[] } {
  const [a, b] = x.length > y.length ? [y, x] : [x, y], l: Lamina[] = [], pon = (ea: (k: number) => Estado, eb: (k: number) => Estado, texto: string) => l.push({ html: hilera([...a], ea) + hilera([...b], eb), frase: texto });
  pon(() => '', () => '', a.length === b.length ? 'Miden igual: solo vale cambiar una letra.' : `«${b}» tiene ${b.length - a.length} más: solo vale que sobre una.`);
  if (b.length - a.length > 1) { l.push({ html: l[0].html, frase: 'Sobran dos o más. No puede ser un solo cambio.' }); return { ok: false, laminas: l }; }
  for (let i = 0; i < a.length; i++) {
    const antes = (k: number): Estado => (k < i ? 'encontrado' : k === i ? (a[i] === b[i] ? 'actual' : 'otro') : '');
    if (a[i] === b[i]) { pon(antes, antes, `Posición ${i}: ${a[i]} y ${b[i]}, iguales.`); continue; }
    pon(antes, antes, `Posición ${i}: ${a[i]} y ${b[i]}. La primera diferencia. Ya no puede haber otra.`);
    const igual = a.length === b.length, ra = a.slice(i + (igual ? 1 : 0)), rb = b.slice(i + 1), ok = ra === rb;
    pon((k) => (k < i ? 'encontrado' : igual && k === i ? 'otro' : 'celeste'), (k) => (k < i ? 'encontrado' : k === i ? 'otro' : 'celeste'), `Los restos: «${ra}» y «${rb}». ${ok ? 'Iguales: basta un cambio.' : 'Distintos: hace falta más de un cambio.'}`); return { ok, laminas: l };
  }
  pon(() => 'encontrado', (k) => (k < a.length ? 'encontrado' : 'otro'), a.length === b.length ? 'No hay ninguna diferencia: cero cambios.' : 'Todo coincide y sobra la última: un cambio.'); return { ok: true, laminas: l };
}
/* 51.5 */
export function subsecuencia(p: string, t: string): { ok: boolean; laminas: Lamina[] } {
  let i = 0; const usa = new Set<number>(), l: Lamina[] = [], foto = (texto: string, j = -1) => { const u = new Set(usa), q = i; l.push({ html: hilera([...t], (k) => (k === j ? 'actual' : u.has(k) ? 'encontrado' : k < j || j < 0 && l.length ? 'fuera' : '')) + fila('palabra', [...p], (k) => (k < q ? 'encontrado' : k === q ? 'aviso' : '')), frase: texto }); };
  foto(`¿Está «${p}» dentro de «${t}», en orden, saltando letras? Se busca primero la ${p[0]}.`);
  for (let j = 0; j < t.length && i < p.length; j++) { if (t[j] === p[i]) { usa.add(j); i++; foto(`¡Una ${t[j]}! ${i < p.length ? `Ahora se busca la ${p[i]}.` : 'Era la última.'}`, j); } else foto(`${t[j]} no es ${p[i]}: se salta.`, j); }
  foto(i === p.length ? `Están todas: «${p}» es una subsecuencia.` : `Se acabó el texto y falta «${p.slice(i)}»: no lo es.`); return { ok: i === p.length, laminas: l };
}
/* 51.6 */
export function centros(t: string): { r: number; laminas: Lamina[] } {
  let r = 0; const l: Lamina[] = [{ html: operacion('0') + hilera([...t]), frase: 'Cada palíndromo tiene un centro: una letra, o el hueco entre dos.' }];
  for (let c = 0; c < t.length; c++) for (const d of [0, 1]) { let i = c, j = c + d, n = 0; while (i >= 0 && j < t.length && t[i] === t[j]) { n++; i--; j++; } r += n; const [a, b] = [i + 1, j - 1]; if (c + d < t.length) l.push({ html: operacion(String(r)) + hilera([...t], (k) => (n && k >= a && k <= b ? 'encontrado' : !n && (k === c || k === c + 1) ? 'otro' : '')), frase: `Centro ${d ? `entre la ${c} y la ${c + 1}` : `en la ${c}`}: ${n ? `${n} ${n > 1 ? 'palíndromos' : 'palíndromo'}, el mayor «${t.slice(a, b + 1)}».` : 'ninguno.'}` }); }
  l.at(-1)!.frase += ` En total, ${r}.`; return { r, laminas: l };
}
const dos = (o: string) => o.split(' y ') as [string, string];
export const textos: Record<string, Dibujo> = {
  'tex-frase': { nombre: 'Un palíndromo con espacios', etiqueta: 'Frase', opciones: ['Luz azul', 'La ruta natural', 'Casa roja'], hace: (o) => frase(o).laminas },
  'tex-anagrama': { nombre: 'Una suma, la otra resta', etiqueta: 'Palabras', opciones: ['roma y amor', 'casa y cosa'], hace: (o) => anagrama(...dos(o)).laminas },
  'tex-cuenta': { nombre: 'Contar cada letra', etiqueta: 'Texto', opciones: ['banana', 'murcielago'], hace: (o) => cuenta(o).laminas },
  'tex-cambio': { nombre: 'A un cambio de distancia', etiqueta: 'Palabras', opciones: ['casa y caza', 'plato y pato', 'sol y sola', 'gato y pata'], hace: (o) => unCambio(...dos(o)).laminas },
  'tex-subsecuencia': { nombre: 'Letras en orden, saltando', etiqueta: 'Palabra', opciones: ['mulo', 'lomo', 'cielo'], hace: (o) => subsecuencia(o, 'murcielago').laminas },
  'tex-centros': { nombre: 'Crecer desde cada centro', etiqueta: 'Texto', opciones: ['ana', 'noon'], hace: (o) => centros(o).laminas },
};
