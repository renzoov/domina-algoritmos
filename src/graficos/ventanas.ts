// Gráficos de la sección 57: ventana deslizante. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rotulo } from './red.ts';

/** La fila con la ventana de «i» a «j» encendida. «nuevo» es el que acaba de entrar */
export const ventana = (xs: (string | number)[], i: number, j: number, nuevo = -1, e: Estado = 'encontrado') => hilera(xs, (k) => (k === nuevo ? 'actual' : k >= i && k <= j ? e : k < i ? 'fuera' : ''), (k) => k, (k) => (k === i && k === j ? 'i j' : k === i ? 'i' : k === j ? 'j' : ''));
const cuentas = (m: Map<string | number, number>) => { const xs = [...m].filter(([, n]) => n); return xs.length ? hilera(xs.map(([, n]) => n), () => 'celeste', (i) => xs[i][0]) : operacion('—'); };

/* 57.1 */
export function fija(xs: number[], k: number): { mejor: number; laminas: Lamina[] } {
  let s = xs.slice(0, k).reduce((a, b) => a + b, 0), m = s; const foto = (i: number, frase: string): Lamina => ({ html: hilera(xs, (p) => (p === i + k - 1 && i ? 'actual' : p >= i && p < i + k ? 'encontrado' : p === i - 1 ? 'otro' : ''), (p) => p, (p) => (p === i - 1 ? 'sale' : p === i + k - 1 && i ? 'entra' : '')) + operacion(`suma ${s} · mejor ${m}`), frase }), l = [foto(0, `La primera ventana se suma entera: ${s}.`)];
  for (let i = k; i < xs.length; i++) { const antes = s; s += xs[i] - xs[i - k]; m = Math.max(m, s); l.push(foto(i - k + 1, `Entra ${xs[i]} y sale ${xs[i - k]}: ${antes} + ${xs[i]} − ${xs[i - k]} = ${s}.`)); }
  return { mejor: m, laminas: l };
}
/* 57.2 */
export function larga(xs: number[], limite: number): { mejor: number; laminas: Lamina[] } {
  let i = 0, s = 0, m = 0; const l: Lamina[] = [], foto = (j: number, n: number, e: Estado, frase: string) => l.push({ html: ventana(xs, i, j, n, e) + operacion(`suma ${s} · mejor ${m}`), frase });
  xs.forEach((x, j) => { s += x; if (s <= limite) { m = Math.max(m, j - i + 1); foto(j, j, 'encontrado', `Entra ${x}: ${s} no pasa de ${limite}. Mide ${j - i + 1}.`); return; } foto(j, j, 'otro', `Entra ${x}: ${s} se pasa de ${limite}. Hay que encoger.`); while (s > limite) { const y = xs[i]; s -= y; i++; if (s > limite) foto(j, -1, 'otro', `Sale ${y}: ${s}. Aún se pasa.`); else { m = Math.max(m, j - i + 1); foto(j, -1, 'encontrado', `Sale ${y}: ${s}. Ya vale, y mide ${j - i + 1}.`); } } });
  l.push({ html: hilera(xs) + operacion(`mejor ${m}`), frase: `La más larga mide ${m}. Ningún puntero ha vuelto atrás.` }); return { mejor: m, laminas: l };
}
/* 57.3 */
export function sinRepetir(t: string): { r: string; laminas: Lamina[] } {
  const u = new Map<string | number, number>(); let i = 0, r = ''; const l: Lamina[] = [];
  [...t].forEach((c, j) => { const a = u.get(c) ?? -1, salta = a >= i; if (salta) i = a + 1; u.set(c, j); const w = t.slice(i, j + 1), mejor = w.length > r.length; if (mejor) r = w; const v = [...u]; l.push({ html: ventana([...t], i, j, j) + rotulo('última posición de cada letra') + hilera(v.map((x) => x[1]), (k) => (v[k][0] === c ? 'aviso' : ''), (k) => v[k][0]) + operacion(`mejor: ${r}`), frase: salta ? `La ${c} ya estaba dentro, en la ${a}. i salta a la ${a + 1}.` : a >= 0 ? `La ${c} salió en la ${a}, pero está fuera de la ventana. No importa.` : `La ${c} es nueva. ${mejor ? `«${w}» es lo más largo hasta ahora.` : 'La ventana crece.'}` }); });
  return { r, laminas: l };
}
/* 57.4 */
export function corta(xs: number[], meta: number): { mejor: number; laminas: Lamina[] } {
  let i = 0, s = 0, m = Infinity; const l: Lamina[] = [], di = () => (m === Infinity ? '—' : m), foto = (j: number, n: number, e: Estado, frase: string) => l.push({ html: ventana(xs, i, j, n, e) + operacion(`suma ${s} · mejor ${di()}`), frase });
  xs.forEach((x, j) => { s += x; if (s < meta) foto(j, j, 'celeste', `Entra ${x}: ${s}. Aún no llega a ${meta}.`); while (s >= meta) { m = Math.min(m, j - i + 1); foto(j, -1, 'encontrado', `Suma ${s}: llega. Mide ${j - i + 1}. Se apunta, y se prueba sin el ${xs[i]}.`); s -= xs[i++]; if (s < meta) foto(j, -1, 'celeste', `Sin él suma ${s}: ya no llega. A seguir creciendo.`); } });
  l.push({ html: hilera(xs) + operacion(`mejor ${di()}`), frase: m === Infinity ? 'Ni todos juntos llegan. No hay ninguno.' : `El más corto mide ${m}.` }); return { mejor: m === Infinity ? 0 : m, laminas: l };
}
/* 57.5 */
export function conTodas(t: string, p: string): { r: string; laminas: Lamina[] } {
  const debe = new Map<string, number>(); for (const c of p) debe.set(c, (debe.get(c) ?? 0) + 1); let f = p.length, i = 0, r = ''; const l: Lamina[] = [], filas = () => { const k = [...new Set(p)]; return rotulo('faltan de cada una') + hilera(k.map((c) => debe.get(c)!), (x) => (debe.get(k[x])! > 0 ? 'otro' : 'encontrado'), (x) => k[x]); }, foto = (j: number, n: number, e: Estado, frase: string) => l.push({ html: ventana([...t], i, j, n, e) + filas() + operacion(`mejor: ${r || '—'}`), frase });
  [...t].forEach((c, j) => { const n = debe.get(c) ?? 0; if (n > 0) f--; debe.set(c, n - 1); if (f) foto(j, j, 'celeste', p.includes(c) ? n > 0 ? `Entra una ${c}: hacía falta. ${f === 1 ? 'Queda' : 'Quedan'} ${f}.` : `Entra otra ${c}: sobra una. ${f === 1 ? 'Queda' : 'Quedan'} ${f}.` : `Entra ${c}: no la necesitamos.`); while (!f) { const w = t.slice(i, j + 1); if (!r || w.length < r.length) r = w; foto(j, -1, 'encontrado', `«${w}» las tiene todas. Se apunta si es la más corta, y sale ${t[i]}.`); const m = debe.get(t[i])! + 1; debe.set(t[i], m); if (m > 0) f++; i++; } });
  l.push({ html: hilera([...t]) + operacion(r), frase: `El trozo más corto es «${r}».` }); return { r, laminas: l };
}
/* 57.6 */
export function hasta(xs: number[], k: number): { total: number; laminas: Lamina[] } {
  const d = new Map<string | number, number>(); let i = 0, t = 0; const l: Lamina[] = [];
  xs.forEach((x, j) => { d.set(x, (d.get(x) ?? 0) + 1); let fuera = 0; while ([...d.values()].filter(Boolean).length > k) { d.set(xs[i], d.get(xs[i])! - 1); i++; fuera++; } t += j - i + 1; l.push({ html: ventana(xs, i, j, i <= j ? j : -1) + rotulo('dentro') + cuentas(d) + operacion(`total ${t}`), frase: `Entra ${x}${fuera ? ` y ${fuera === 1 ? 'sale 1' : `salen ${fuera}`}` : ''}. ${j - i ? 'Acaban' : 'Acaba'} aquí ${j - i + 1} ${j - i ? 'tramos' : 'tramo'} con ${k} ${k === 1 ? 'distinto' : 'distintos'} o menos.` }); });
  l.push({ html: hilera(xs) + operacion(`hasta(${k}) = ${t}`), frase: k === 2 ? 'Cambia a 1 y resta: los que tienen justo 2.' : `Con ${k} o menos hay ${t}.` }); return { total: t, laminas: l };
}
export const ventanas: Record<string, Dibujo> = {
  'ven-fija': { nombre: 'Tres seguidos', hace: () => fija([2, 1, 5, 1, 3, 2], 3).laminas },
  'ven-larga': { nombre: 'Lo más largo que cabe', etiqueta: 'Límite', opciones: ['7', '4'], hace: (o) => larga([3, 1, 2, 1, 4, 1, 1], Number(o)).laminas },
  'ven-sin-repetir': { nombre: 'Sin letras repetidas', etiqueta: 'Texto', opciones: ['casablanca', 'abba'], hace: (o) => sinRepetir(o).laminas },
  'ven-corta': { nombre: 'Lo más corto que llega', etiqueta: 'Meta', opciones: ['7', '100'], hace: (o) => corta([1, 4, 2, 5, 1, 3], Number(o)).laminas },
  'ven-todas': { nombre: 'Con una a, una b y una c', hace: () => conTodas('xaybzcab', 'abc').laminas },
  'ven-hasta': { nombre: 'Contar tramos', etiqueta: 'Distintos, como mucho', opciones: ['2', '1'], hace: (o) => hasta([1, 1, 2, 3, 3], Number(o)).laminas },
};
