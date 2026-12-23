// Gráficos de la sección 26: árboles que se corrigen solos. Cada lámina es un estado real del algoritmo.
import { enOrden } from './abb.ts';
import { altura, arbol, bin, operacion, recorre, type B, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

type N = T & { rojo?: boolean; prio?: number };
const val = (t: T) => Number(t.v), I = 0, D = 1;
/** Sube al hijo del lado k (0 izquierda, 1 derecha) y devuelve la nueva raíz */
const sube = (t: N, k: number): N => { const c = t.h![k] as N; t.h![k] = c.h![1 - k]; c.h![1 - k] = t; return c; };
const balance = (t: T | null) => (t ? altura(t.h![0]) - altura(t.h![1]) : 0);
const busca = (raiz: N | null, x: number): N[] => { const c: N[] = []; let n = raiz; while (n) { c.push(n); if (val(n) === x) break; n = n.h![x < val(n) ? I : D] as N; } return c; };
const cuelga = (raiz: N | null, n: N): { raiz: N; camino: N[] } => { const c = busca(raiz, val(n)), p = c.at(-1); if (!p) return { raiz: n, camino: [n] }; p.h![val(n) < val(p) ? I : D] = n; return { raiz: raiz!, camino: [...c, n] }; };
const pinta = (m: Partial<Record<Estado, (string | number)[]>>) => (v: string | number): Estado => (Object.keys(m) as Estado[]).find((e) => m[e]!.includes(v)) ?? '';
const signo = (b: number) => (b > 0 ? `+${b}` : String(b).replace('-', '−'));

function equilibrio(o: string): Lamina[] {
  const t = bin(o === 'Equilibrado' ? [8, [3, 1, 6], [10, null, 14]] : [8, [3, [1, null, 2], 6], 10])!, bs = new Map<string | number, number>(); recorre(t, (x) => bs.set(x.v, balance(x)));
  if (o !== 'Equilibrado') { t.h![0]!.h![0]!.h![1]!.h![0] = null; }
  const l: Lamina[] = [{ html: arbol(t), frase: 'En cada nodo, resta: altura de la izquierda menos altura de la derecha.' }], vistos: (string | number)[] = [];
  const ve = (n: T | null) => { if (!n) return; n.h!.forEach(ve); vistos.push(n.v); const a = altura(n.h![0]), b = altura(n.h![1]); l.push({ html: arbol(t, { e: (v) => (v === n.v ? (Math.abs(bs.get(v)!) > 1 ? 'otro' : 'actual') : vistos.includes(v) ? 'encontrado' : ''), marca: (v) => (vistos.includes(v) ? signo(bs.get(v)!) : '') }), frase: `Nodo ${n.v}: izquierda ${String(a).replace('-', '−')}, derecha ${String(b).replace('-', '−')}. La resta da ${signo(bs.get(n.v)!)}${Math.abs(bs.get(n.v)!) > 1 ? ': se pasa de 1. Desequilibrado.' : '.'}` }); }; ve(t);
  if (o === 'Equilibrado') l.push({ html: arbol(t, { e: () => 'encontrado', marca: (v) => signo(bs.get(v)!) }), frase: 'Ninguno pasa de 1. No es perfecto, pero está equilibrado.' }); return l;
}
function rotacion(o: string): Lamina[] {
  const der = o === 'A la derecha', t = bin(der ? [6, [4, 2, 5], 7] : [4, 2, [6, 5, 7]])!, r = bin(der ? [4, 2, [6, 5, 7]] : [6, [4, 2, 5], 7])!, a = der ? 6 : 4, b = der ? 4 : 6, op = operacion(`rotar ${o.toLowerCase()}`), f = (x: T, m: Parameters<typeof pinta>[0], frase: string): Lamina => ({ html: op + arbol(x, { e: pinta(m) }), frase });
  return [f(t, { aviso: [a], actual: [b] }, `Queremos que el ${b} suba y el ${a} baje.`), f(t, { aviso: [a], actual: [b], celeste: [5] }, `El problema es el 5: el ${b} ya tiene dos hijos, y va a ganar otro.`), f(t, { celeste: [5] }, 'El 5 está entre el 4 y el 6. Puede colgar de cualquiera de los dos.'), f(r, { aviso: [a], actual: [b], celeste: [5] }, `El ${b} sube, el ${a} baja y el 5 cambia de padre. Han cambiado tres enlaces.`), f(r, {}, `En orden: ${enOrden(r).join(', ')}, igual que antes.`)];
}
/** Inserta en un AVL y guarda una lámina por inserción y por rotación */
export function avl(xs: number[]): { laminas: Lamina[]; raiz: T; giros: number } {
  let raiz: N | null = null, giros = 0; const l: Lamina[] = [], alto = 250;
  for (const x of xs) {
    let { raiz: r, camino } = cuelga(raiz, { v: x, h: [null, null] }); raiz = r; const mal = [...camino].reverse().find((n) => Math.abs(balance(n)) > 1), foto = (frase: string, m: Parameters<typeof pinta>[0]) => l.push({ html: operacion(`insertar ${x}`) + arbol(raiz, { e: pinta(m), alto, marca: (v) => { let b = 0; recorre(raiz, (n) => { if (n.v === v) b = balance(n); }); return Math.abs(b) > 1 ? signo(b) : ''; } }), frase });
    if (!mal) { foto(`Entra el ${x}. Todo sigue equilibrado.`, { actual: [x] }); continue; }
    const k = balance(mal) > 0 ? I : D, hijo = mal.h![k] as N, dobla = k === I ? balance(hijo) < 0 : balance(hijo) > 0, padre = camino[camino.indexOf(mal) - 1], lado = ['izquierda', 'derecha'];
    foto(`Entra el ${x} y el ${mal.v} se desequilibra: pesa de más a la ${lado[k]}.`, { otro: [mal.v], aviso: [hijo.v], actual: [x] });
    if (dobla) { mal.h![k] = sube(hijo, 1 - k); giros++; foto(`Es un zigzag. Primero se endereza: el ${hijo.v} rota a la ${lado[k]}.`, { otro: [mal.v], actual: [mal.h![k]!.v], aviso: [hijo.v] }); }
    const n = sube(mal, k); giros++; if (padre) padre.h![padre.h![0] === mal ? 0 : 1] = n; else raiz = n;
    foto(`El ${mal.v} rota a la ${lado[1 - k]} y sube el ${n.v}. Equilibrado otra vez.`, { encontrado: [n.v], aviso: [mal.v] });
  }
  return { laminas: l, raiz: raiz!, giros };
}
/** Rojinegro inclinado a la izquierda: las reglas se aplican subiendo por el camino */
export function rojinegro(xs: number[]): { laminas: Lamina[]; raiz: N } {
  let raiz: N | null = null; const l: Lamina[] = [], rojo = (n?: T | null) => Boolean((n as N | null)?.rojo);
  for (const x of xs) {
    const c = cuelga(raiz, { v: x, h: [null, null], rojo: true } as N); raiz = c.raiz; const camino = c.camino;
    const foto = (frase: string) => { const rs = new Set<string | number>(); recorre(raiz, (n) => { if (rojo(n)) rs.add(n.v); }); l.push({ html: operacion(`insertar ${x}`) + arbol(raiz, { alto: 250, e: (v) => (rs.has(v) ? 'rojo' : 'negro') }), frase }); };
    foto(camino.length === 1 ? `El ${x} es el primero.` : `El ${x} entra en rojo, colgado del ${camino.at(-2)!.v}.`);
    for (let i = camino.length - 1; i >= 0; i--) {
      let n = camino[i]; const pon = (m: N) => { const p = camino[i - 1]; if (p) p.h![p.h![0] === n ? 0 : 1] = m; else raiz = m; n = m; };
      const giro = (k: number) => { const v = n, m = sube(n, k); m.rojo = v.rojo; v.rojo = true; pon(m); return v; };
      if (rojo(n.h![1]) && !rojo(n.h![0])) { const v = giro(D); foto(`Un rojo a la derecha no se permite: el ${v.v} rota a la izquierda.`); }
      if (rojo(n.h![0]) && rojo(n.h![0]!.h![0])) { const v = giro(I); foto(`Dos rojos seguidos: el ${v.v} rota a la derecha.`); }
      if (rojo(n.h![0]) && rojo(n.h![1])) { n.rojo = true; (n.h![0] as N).rojo = (n.h![1] as N).rojo = false; foto(`Los dos hijos del ${n.v} son rojos: pasan a negro y el rojo sube al ${n.v}.`); }
    }
    if (rojo(raiz)) { raiz!.rojo = false; foto('La raíz siempre se deja en negro.'); }
  }
  l.push({ ...l.at(-1)!, frase: `Altura ${altura(raiz)}. Desde la raíz, todos los caminos pasan por el mismo número de negros.` }); return { laminas: l, raiz: raiz! };
}
interface M { k: number[]; h: M[] }
export function dosTres(xs: number[]): { laminas: Lamina[]; raiz: M } {
  let raiz: M = { k: [], h: [] }; const l: Lamina[] = [], pinto = (m: M): T => ({ v: m.k.join(' '), id: m.k.join(' '), h: m.h.map(pinto) }), foto = (op: string, frase: string, e: (v: string | number) => Estado) => l.push({ html: operacion(op) + arbol(pinto(raiz), { e, alto: 200, ancho: 60 }), frase });
  for (const x of xs) {
    const c = [raiz]; while (c.at(-1)!.h.length) { const n = c.at(-1)!; c.push(n.h[n.k.filter((y) => y < x).length]); } const op = `insertar ${x}`; let n = c.pop()!; n.k = [...n.k, x].sort((a, b) => a - b);
    const tiene = (v: string | number) => String(v).split(' ').includes(String(x));
    if (n.k.length < 3) { foto(op, n.k.length === 1 ? `El ${x} es el primero.` : `El ${x} cabe en una hoja que tenía sitio.`, (v) => (tiene(v) ? 'actual' : '')); continue; }
    foto(op, `El ${x} cae en una hoja que ya tenía dos. Ahora hay tres: no caben.`, (v) => (tiene(v) ? 'otro' : ''));
    while (n.k.length === 3) {
      const [a, m, b] = n.k, iz: M = { k: [a], h: n.h.slice(0, 2) }, de: M = { k: [b], h: n.h.slice(2) }, p = c.pop();
      if (!p) { raiz = { k: [m], h: [iz, de] }; foto(op, `Se divide, y el ${m} sube. No había nadie encima: es la nueva raíz, y el árbol crece por arriba.`, (v) => (v === String(m) ? 'encontrado' : '')); break; }
      const i = p.h.indexOf(n); p.h.splice(i, 1, iz, de); p.k.splice(i, 0, m); foto(op, `Se divide en dos y el del medio, el ${m}, sube con su padre.${p.k.length === 3 ? ' Ahora el padre tiene tres.' : ''}`, (v) => (String(v).split(' ').includes(String(m)) ? (p.k.length === 3 ? 'otro' : 'encontrado') : '')); n = p;
    }
  }
  l.push({ ...l.at(-1)!, frase: 'Todas las hojas están siempre a la misma profundidad.' }); return { laminas: l, raiz };
}
export const prioridad = (x: number) => (x * 40503) % 65536;
export function treap(xs: number[], prio = (x: number) => Math.floor(prioridad(x) / 656)): { laminas: Lamina[]; raiz: N } {
  let raiz: N | null = null; const l: Lamina[] = [];
  for (const x of xs) {
    const c = cuelga(raiz, { v: x, h: [null, null], prio: prio(x) } as N); raiz = c.raiz; const n = c.camino.pop()!, foto = (frase: string, m: Parameters<typeof pinta>[0]) => l.push({ html: operacion(`insertar ${x}`) + arbol(raiz, { alto: 250, e: pinta(m), marca: (v) => String(prio(Number(v))) }), frase });
    const p0 = c.camino.at(-1); foto(`El ${x} entra como hoja, con prioridad ${prio(x)} sacada al azar.${p0 && p0.prio! >= n.prio! ? ` Su padre tiene más, ${p0.prio}: se queda.` : ''}`, { actual: [x] });
    while (c.camino.length && c.camino.at(-1)!.prio! < n.prio!) { const p = c.camino.pop()!, g = c.camino.at(-1); sube(p, p.h![0] === n ? 0 : 1); if (g) g.h![g.h![0] === p ? 0 : 1] = n; else raiz = n; foto(`${n.prio} es más que ${p.prio}: el ${x} sube con una rotación.`, { actual: [x], aviso: [p.v] }); }
  }
  return { laminas: l, raiz: raiz! };
}
export function splay(b: B, x: number): { laminas: Lamina[]; raiz: T } {
  let raiz = bin(b) as N; const c = busca(raiz, x), n = c.at(-1)!, l: Lamina[] = [], foto = (frase: string, otros: (string | number)[] = []) => l.push({ html: operacion(`buscar ${x}`) + arbol(raiz, { alto: 400, paso: 55, e: (v) => (v === n.v ? 'actual' : otros.includes(v) ? 'aviso' : '') }), frase });
  foto(`Hay que bajar ${c.length} nodos para llegar al ${x}.`, c.map((y) => y.v)); c.pop();
  while (c.length) {
    const p = c.pop()!, g = c.pop(), gg = c.at(-1), kp = p.h![0] === n ? 0 : 1, une = (m: N, viejo: N) => { if (gg) gg.h![gg.h![0] === viejo ? 0 : 1] = m; else raiz = m; };
    if (!g) { sube(p, kp); raiz = n; foto(`Solo le queda un padre, el ${p.v}. Una rotación y el ${x} es la raíz.`, [p.v]); break; }
    const kg = g.h![0] === p ? 0 : 1;
    if (kp === kg) { sube(g, kg); sube(p, kp); une(n, g); foto(`Van los tres en línea: primero rota el ${g.v}, después el ${p.v}. El ${x} sube dos niveles.`, [p.v, g.v]); }
    else { g.h![kg] = sube(p, kp); sube(g, kg); une(n, g); foto(`Van en zigzag: rota el ${p.v} y después el ${g.v}. El ${x} sube dos niveles.`, [p.v, g.v]); }
  }
  l.push({ html: operacion(`altura ${altura(raiz)}`) + arbol(raiz, { alto: 400, paso: 55, e: (v) => (v === n.v ? 'encontrado' : '') }), frase: `El ${x} está arriba: la próxima vez se encuentra a la primera. Altura ${altura(raiz)}.` }); return { laminas: l, raiz };
}
const SIETE = [1, 2, 3, 4, 5, 6, 7], leer = (o: string) => o.split(' ').map(Number), FILA: B = [7, [6, [5, [4, [3, [2, 1, null], null], null], null], null], null];
export const balanceados: Record<string, Dibujo> = {
  equilibrio: { nombre: 'Medir el equilibrio', etiqueta: 'Árbol', opciones: ['Equilibrado', 'Desequilibrado'], hace: equilibrio },
  rotacion: { nombre: 'Una rotación', etiqueta: 'Rotar', opciones: ['A la derecha', 'A la izquierda'], hace: rotacion },
  avl: { nombre: 'Insertar en un AVL', etiqueta: 'Llegan', opciones: ['1 2 3 4 5 6 7', '3 2 1', '3 1 2', '1 3 2'], hace: (o) => avl(leer(o)).laminas },
  rojinegro: { nombre: 'Insertar en un rojinegro', etiqueta: 'Llegan', opciones: ['1 2 3 4 5 6 7', '8 3 10 1 6 14 4'], hace: (o) => rojinegro(leer(o)).laminas },
  'dos-tres': { nombre: 'Insertar en un árbol 2-3', etiqueta: 'Llegan', opciones: ['1 2 3 4 5 6 7', '8 3 10 1 6 14 4'], hace: (o) => dosTres(leer(o)).laminas },
  treap: { nombre: 'Insertar en un treap', etiqueta: 'Llegan', opciones: ['1 2 3 4 5 6 7', '7 6 5 4 3 2 1'], hace: (o) => treap(leer(o)).laminas },
  splay: { nombre: 'Buscar en un splay', etiqueta: 'Buscar', opciones: ['1', '4'], hace: (o) => splay(FILA, Number(o)).laminas },
};
export { SIETE };
