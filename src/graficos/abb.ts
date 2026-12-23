// Gráficos de la sección 25: árboles binarios de búsqueda. Las láminas salen de ejecutar el algoritmo.
import { altura, arbol, bin, operacion, recorre, type B, type Estado, type T } from './arboles.ts';
import { CELESTE, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

type V = string | number;
export const BASE: B = [8, [3, 1, [6, 4, 7]], [10, null, [14, 13, null]]];
const pinta = (m: Partial<Record<Estado, V[]>>) => (v: V): Estado => (Object.keys(m) as Estado[]).find((e) => m[e]!.includes(v)) ?? '';
const valores = (t: T | null): V[] => { const r: V[] = []; recorre(t, (x) => r.push(x.v)); return r; };
export const meter = (t: T | null, v: number): T => { if (!t) return { v, h: [null, null] }; if (v !== t.v) { const k = v < Number(t.v) ? 0 : 1; t.h![k] = meter(t.h![k], v); } return t; };
export const enOrden = (t: T | null): number[] => (t ? [...enOrden(t.h![0]), Number(t.v), ...enOrden(t.h![1])] : []);

function propiedad(): Lamina[] {
  const t = bin(BASE)!, f = (m: Parameters<typeof pinta>[0], frase: string): Lamina => ({ html: arbol(t, { e: pinta(m) }), frase });
  return [f({}, 'Nueve números colocados con una sola regla.'), f({ actual: [8], celeste: [3, 1, 6, 4, 7] }, 'A la izquierda del 8, todos son menores que 8. No solo su hijo: todos.'), f({ actual: [8], otro: [10, 14, 13] }, 'A la derecha del 8, todos son mayores.'), f({ actual: [3], celeste: [1], otro: [6, 4, 7] }, 'La regla se repite en cada nodo. A la izquierda del 3, menores que 3. A su derecha, mayores.'), f({ actual: [6], celeste: [4], otro: [7] }, 'Y otra vez en el 6. El 4 y el 7 cumplen las tres reglas: están entre 3 y 8.')];
}
export function buscar(x: number): { laminas: Lamina[]; miradas: number; esta: boolean } {
  const raiz = bin(BASE)!, l: Lamina[] = [{ html: operacion(`buscar ${x}`) + arbol(raiz), frase: `Buscamos el ${x}. Se empieza por la raíz.` }], camino: V[] = []; let t: T | null = raiz, vivos = valores(raiz);
  while (t) {
    camino.push(t.v); const v: number = Number(t.v), foto = (frase: string, e: Estado = 'actual') => l.push({ html: operacion(`buscar ${x}`) + arbol(raiz, { e: (n) => (n === v ? e : camino.includes(n) ? 'aviso' : vivos.includes(n) ? '' : 'fuera') }), frase });
    if (v === x) { foto(`Es el ${x}. Encontrado con ${camino.length} ${camino.length === 1 ? 'mirada' : 'miradas'} de 9 posibles.`, 'encontrado'); return { laminas: l, miradas: camino.length, esta: true }; }
    const s: T | null = t.h![x < v ? 0 : 1]; vivos = valores(s); foto(`${x} es ${x < v ? 'menor' : 'mayor'} que ${v}: a la ${x < v ? 'izquierda' : 'derecha'}. ${s ? 'El otro lado queda descartado.' : 'Pero ahí no hay nadie.'}`); t = s;
  }
  l.push({ html: operacion(`buscar ${x}`) + arbol(raiz, { e: (n) => (camino.includes(n) ? 'aviso' : 'fuera') }), frase: `Se acabó el camino: el ${x} no está. Si estuviera, solo podría estar ahí.` }); return { laminas: l, miradas: camino.length, esta: false };
}
function insertar(o: string): Lamina[] {
  const xs = o.split(' ').map(Number), l: Lamina[] = []; let t: T | null = null;
  for (const x of xs) {
    const camino: number[] = []; let p = t as T | null; while (p) { camino.push(Number(p.v)); p = p.h![x < Number(p.v) ? 0 : 1]; }
    t = meter(t, x); const u = camino.at(-1);
    l.push({ html: operacion(`insertar ${x}`) + arbol(t, { e: (n) => (n === x ? 'actual' : camino.includes(Number(n)) ? 'aviso' : ''), alto: 250 }), frase: u === undefined ? `El ${x} es el primero: será la raíz.` : `El ${x} baja por ${camino.join(', ')} y se cuelga a la ${x < u ? 'izquierda' : 'derecha'} del ${u}.` });
  }
  l.push({ html: operacion(`altura ${altura(t)}`) + arbol(t, { alto: 250 }), frase: `Los mismos siete números siempre, pero este orden da altura ${altura(t)}.` }); return l;
}
export function borrar(o: string): { laminas: Lamina[]; queda: number[] } {
  const x = o === 'Cero hijos' ? 4 : o === 'Un hijo' ? 10 : 3, t = bin(BASE)!, l: Lamina[] = [], op = operacion(`borrar ${x}`), f = (r: T, m: Parameters<typeof pinta>[0], frase: string) => l.push({ html: op + arbol(r, { e: pinta(m) }), frase }); let r: T;
  if (x === 4) { f(t, { aviso: [8, 3, 6], otro: [4] }, 'Primero se busca: 8, 3, 6, 4. El 4 no tiene hijos.'); r = bin([8, [3, 1, [6, null, 7]], [10, null, [14, 13, null]]])!; f(r, { actual: [6] }, 'Es el caso fácil: el 6 deja de apuntarlo y ya está.'); }
  else if (x === 10) { f(t, { aviso: [8], otro: [10] }, 'El 10 tiene un solo hijo, el 14.'); f(t, { otro: [10], celeste: [14, 13], aviso: [8] }, 'Todo lo que cuelga del 10 es mayor que 8. Puede colgar directamente del 8.'); r = bin([8, [3, 1, [6, 4, 7]], [14, 13, null]])!; f(r, { actual: [14], celeste: [13] }, 'El 14 ocupa el lugar del 10, con todo lo suyo.'); }
  else { f(t, { aviso: [8], otro: [3] }, 'El 3 tiene dos hijos. Si lo quitamos, el 1 y el 6 se quedan sin padre.'); f(t, { otro: [3], celeste: [6, 4, 7] }, 'Buscamos a alguien que pueda ocupar su sitio: el menor de su derecha.'); f(t, { otro: [3], actual: [4], aviso: [6] }, 'Es el 4. Es mayor que todos los de la izquierda y menor que los demás de la derecha.'); r = bin([8, [4, 1, [6, null, 7]], [10, null, [14, 13, null]]])!; f(r, { actual: [4], celeste: [1, 6] }, 'El 4 sube al lugar del 3, y se quita de donde estaba, que es un caso fácil.'); }
  const queda = enOrden(r); f(r, {}, `En orden: ${queda.join(', ')}. La regla se sigue cumpliendo.`); return { laminas: l, queda };
}
export function vecinos(o: string): { laminas: Lamina[]; da: number } {
  const t = bin(BASE)!, l: Lamina[] = [], cam: V[] = [], foto = (v: V, frase: string, e: Estado = 'actual', mejor?: V) => l.push({ html: operacion(o) + arbol(t, { e: (n) => (n === v ? e : n === mejor ? 'celeste' : cam.includes(n) ? 'aviso' : ''), marca: (n) => (n === mejor ? 'mejor' : '') }), frase });
  if (o === 'Mínimo' || o === 'Máximo') { const k = o === 'Mínimo' ? 0 : 1; let n = t; while (n.h![k]) { foto(n.v, `Hay alguien más a la ${k ? 'derecha' : 'izquierda'} del ${n.v}: seguimos.`); cam.push(n.v); n = n.h![k]!; } foto(n.v, `El ${n.v} no tiene hijo ${k ? 'derecho' : 'izquierdo'}: es el ${o.toLowerCase()}.`, 'encontrado'); return { laminas: l, da: Number(n.v) }; }
  const x = Number(o.split(' ').at(-1)); let n: T | null = t, mejor: number | undefined;
  while (n) { const v = Number(n.v); if (x < v) { mejor = v; foto(v, `${v} es mayor que ${x}: es el mejor por ahora. ¿Habrá uno más cercano? A la izquierda.`, 'actual', v); cam.push(v); n = n.h![0]; } else { foto(v, `${v} no es mayor que ${x}: no sirve. A la derecha.`, 'actual', mejor); cam.push(v); n = n.h![1]; } }
  foto(mejor!, `Se acabó el camino. El siguiente del ${x} es el ${mejor}, el último que apuntamos.`, 'encontrado', mejor); return { laminas: l, da: mejor! };
}
export function validar(o: string): { laminas: Lamina[]; vale: boolean } {
  const t = bin(o === 'Correcto' ? [8, [3, 1, 6], [10, null, 14]] : [8, [3, 1, 9], [10, null, 14]])!, l: Lamina[] = [], vistos: V[] = []; const di = (a: number, b: number) => (a === -Infinity && b === Infinity ? 'cualquiera' : a === -Infinity ? `menor que ${b}` : b === Infinity ? `mayor que ${a}` : `entre ${a} y ${b}`);
  const ve = (n: T | null, a: number, b: number): boolean => { if (!n) return true; const v = Number(n.v), bien = a < v && v < b; l.push({ html: operacion(`permitido: ${di(a, b)}`) + arbol(t, { e: (x) => (x === n.v ? (bien ? 'actual' : 'otro') : vistos.includes(x) ? 'encontrado' : '') }), frase: bien ? `El ${v} debe ser ${di(a, b)}. Lo es.` : `El ${v} debe ser ${di(a, b)}. No lo es: el árbol no sirve, aunque ${v} sea mayor que su padre.` }); vistos.push(n.v); return bien && ve(n.h![0], a, v) && ve(n.h![1], v, b); };
  const vale = ve(t, -Infinity, Infinity); if (vale) l.push({ html: arbol(t, { e: () => 'encontrado' }), frase: 'Todos cumplen sus límites: es un árbol de búsqueda.' }); return { laminas: l, vale };
}
function desbalance(o: string): Lamina[] {
  const xs = o === 'En orden' ? [1, 2, 3, 4, 5, 6, 7] : o === 'Mezclados' ? [4, 2, 6, 1, 3, 5, 7] : [1, 7, 2, 6, 3, 5, 4]; let t: T | null = null; const l: Lamina[] = [];
  xs.forEach((x, i) => { t = meter(t, x); if (i % 2 === 0) l.push({ html: arbol(t, { e: (n) => (n === x ? 'actual' : ''), alto: 400, paso: 55 }), frase: `Llegan ${xs.slice(0, i + 1).join(', ')}. Altura ${altura(t)}.` }); });
  const h = altura(t); l.push({ html: arbol(t, { e: () => (h > 2 ? 'otro' : 'encontrado'), alto: 400, paso: 55, arista: () => (h > 2 ? '' : CELESTE) }), frase: h > 2 ? `Altura ${h} con 7 nodos: buscar puede costar 7 miradas, como en una lista.` : 'Altura 2 con 7 nodos: ninguna búsqueda pasa de 3 miradas.' }); return l;
}
export const abb: Record<string, Dibujo> = {
  'abb-propiedad': { nombre: 'La regla del árbol de búsqueda', hace: propiedad },
  'abb-buscar': { nombre: 'Buscar en el árbol', etiqueta: 'Buscar', opciones: ['7', '13', '5', '12'], hace: (o) => buscar(Number(o)).laminas },
  'abb-insertar': { nombre: 'Insertar en el árbol', etiqueta: 'Llegan', opciones: ['8 3 10 1 6 14 4', '6 3 10 1 4 8 14'], hace: insertar },
  'abb-borrar': { nombre: 'Borrar: los tres casos', etiqueta: 'Se borra un nodo con', opciones: ['Cero hijos', 'Un hijo', 'Dos hijos'], hace: (o) => borrar(o).laminas },
  'abb-vecinos': { nombre: 'Mínimo, máximo y siguiente', etiqueta: 'Buscar', opciones: ['Mínimo', 'Máximo', 'Siguiente de 7', 'Siguiente de 8'], hace: (o) => vecinos(o).laminas },
  'abb-validar': { nombre: 'Validar con límites', etiqueta: 'Árbol', opciones: ['Con un error', 'Correcto'], hace: (o) => validar(o).laminas },
  'abb-desbalance': { nombre: 'El orden de llegada', etiqueta: 'Llegan', opciones: ['En orden', 'Mezclados', 'Alternando'], hace: desbalance },
};
