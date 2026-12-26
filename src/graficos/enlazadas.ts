// Gráficos de la sección 13: listas enlazadas.
import { AMARILLO, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
type Estado = '' | 'actual' | 'encontrado' | 'fuera';
export interface N { v: string | number; e?: Estado; marca?: string; x?: number; y?: number }
/** Flecha del nodo a al b: 'nueva' la resalta, 'fuera' la dibuja rota */
type F = [number, number, ('nueva' | 'fuera' | '')?];
const R = 21;
/** Dibuja nodos en fila (o donde diga cada uno) y sus flechas; las que no van al vecino se curvan */
export function nodos(ns: N[], fl: F[], alto = 130): string {
  const xs = ns.map((n, i) => n.x ?? 35 + i * 72), centro = 215 - (Math.min(...xs) + Math.max(...xs)) / 2;
  const p = ns.map((n, i) => ({ x: xs[i] + centro, y: n.y ?? 62 }));
  const flecha = ([a, b, tipo = '']: F) => {
    const color = tipo === 'nueva' ? AMARILLO : tipo === 'fuera' ? '#ff7cc4' : LIMA, trazo = `fill="none" stroke="${color}" stroke-width="2.5" ${tipo === 'fuera' ? 'stroke-dasharray="4 5"' : ''} marker-end="url(#p-${tipo || 'si'})"`;
    const A = p[a], B = p[b];
    if (a === b) return `<path d="M${A.x + R - 2} ${A.y - 9}c36 -14 36 32 5 18" ${trazo}/>`;
    const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy), recta = !p.some((q, i) => i !== a && i !== b && Math.abs(dy) < 5 && Math.abs(q.y - A.y) < 5 && (q.x - A.x) * (q.x - B.x) < 0);
    if (recta) { const ux = dx / l, uy = dy / l, s = fl.some(([c, d]) => c === b && d === a) ? 7 : 0; return `<path d="M${A.x + ux * R - uy * s} ${A.y + uy * R + ux * s}L${B.x - ux * (R + 5) - uy * s} ${B.y - uy * (R + 5) + ux * s}" ${trazo}/>`; }
    const lado = -1, h = Math.min(46, 20 + l / 7);
    return `<path d="M${A.x + Math.sign(dx) * 9} ${A.y + lado * R}Q${(A.x + B.x) / 2} ${A.y + lado * (R + h)} ${B.x - Math.sign(dx) * 7} ${B.y + lado * (R + 5)}" ${trazo}/>`;
  };
  const punta = (id: string, c: string) => `<marker id="p-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker>`;
  const relleno = { '': '#1f1433', actual: LIMA, encontrado: '#00e676', fuera: 'none' };
  const cuerpo = ns.map((n, i) => { const { x, y } = p[i], e = n.e ?? '', oscuro = e === 'actual' || e === 'encontrado'; return `<circle cx="${x}" cy="${y}" r="${R}" fill="${relleno[e]}" stroke="${e === 'fuera' ? '#ff7cc4' : VIOLETA}" stroke-width="2.5" ${e === 'fuera' ? 'stroke-dasharray="4 4"' : ''}/><text x="${x}" y="${y}" font-size="16" fill="${oscuro ? '#101800' : '#fff'}">${n.v}</text>${n.marca ? `<text x="${x}" y="${y + 38}" font-size="13" fill="${AMARILLO}" stroke="#0b0712" stroke-width="5" style="paint-order:stroke">${n.marca}</text>` : ''}`; }).join('');
  return svg(`0 0 430 ${alto}`, `<defs>${punta('si', LIMA)}${punta('nueva', AMARILLO)}${punta('fuera', '#ff7cc4')}</defs>${fl.map(flecha).join('')}${cuerpo}`, 'mapa');
}
const seguidas = (n: number): F[] => Array.from({ length: n - 1 }, (_, i) => [i, i + 1]);

/* 13.1 · De casillas repartidas a una cadena */
function repartidos(): Lamina[] {
  const mem = (e: Record<number, string> = {}) => `<div class="memoria">${([[1000, '9', 'fin'], [1016, '·', ''], [1032, '7', '1064'], [1048, '·', ''], [1064, '3', '1000']] as const).map(([d, v, s]) => `<p><small>${d}</small><b data-e="${e[d] ?? ''}">${v}</b><span>${s ? `→ ${s}` : ''}</span></p>`).join('')}</div>`;
  return [
    { html: mem(), frase: 'Tres datos repartidos por la memoria. Arriba, su dirección; abajo, a quién señala cada uno.' },
    { html: operacion('inicio = 1032') + mem({ 1032: 'actual' }), frase: 'La lista solo recuerda dónde está el primero: la 1032. Ahí está el 7, que señala la 1064.' },
    { html: operacion('siguiente = 1064') + mem({ 1032: 'encontrado', 1064: 'actual' }), frase: 'En la 1064 está el 3, que señala la 1000. Aunque quede a la izquierda, da igual.' },
    { html: operacion('siguiente = 1000') + mem({ 1032: 'encontrado', 1064: 'encontrado', 1000: 'actual' }), frase: 'En la 1000 está el 9. No señala a nadie: es el final.' },
    { html: nodos([{ v: 7, marca: 'inicio' }, { v: 3 }, { v: 9, marca: 'fin' }], seguidas(3)), frase: 'Es más fácil dibujarla así. El orden lo dan las flechas, no el lugar en la memoria.' },
  ];
}

/* 13.2 · Buscar siguiendo las flechas */
export function buscar(valor: number, l = [7, 3, 9, 5, 8]): Lamina[] {
  const r: Lamina[] = [{ html: nodos(l.map((v, i) => ({ v, marca: i ? '' : 'inicio' })), seguidas(l.length)), frase: `Buscamos el ${valor}. Solo sabemos dónde está el primero.` }];
  for (let i = 0; i < l.length; i++) {
    const si = l[i] === valor;
    r.push({ html: nodos(l.map((v, k) => ({ v, e: k === i ? (si ? 'encontrado' : 'actual') : '', marca: k === i ? 'nodo' : '' })), seguidas(l.length)), frase: si ? `Es el ${valor}. Está en la posición ${i}: hubo que seguir ${i} ${i === 1 ? 'flecha' : 'flechas'}.` : `Es ${l[i]}. No es: sigue su flecha.` });
    if (si) return r;
  }
  r.push({ html: nodos(l.map((v) => ({ v })), seguidas(l.length)), frase: `El último no señala a nadie. Se acabó la lista: el ${valor} no está.` });
  return r;
}

/* 13.3 · Insertar y borrar */
const CAMBIOS: Record<string, () => Lamina[]> = {
  'Insertar el 5 después del 3': () => [
    { html: nodos([{ v: 7 }, { v: 3, e: 'actual', marca: 'nodo' }, { v: 9 }], seguidas(3), 160), frase: 'Ya estás en el 3. El 5 tiene que ir entre el 3 y el 9.' },
    { html: nodos([{ v: 7 }, { v: 3, e: 'actual', marca: 'nodo' }, { v: 9 }, { v: 5, e: 'encontrado', x: 143, y: 134 }], [...seguidas(3), [3, 2, 'nueva']], 160), frase: 'Primero, el 5 señala al 9. Ahora dos nodos llegan al 9, y nada se ha perdido.' },
    { html: nodos([{ v: 7 }, { v: 3, e: 'actual', marca: 'nodo' }, { v: 9 }, { v: 5, e: 'encontrado', x: 143, y: 134 }], [[0, 1], [1, 3, 'nueva'], [3, 2]], 160), frase: 'Después, el 3 señala al 5. Dos flechas, y nadie se movió.' },
    { html: nodos([{ v: 7 }, { v: 3 }, { v: 5, e: 'encontrado' }, { v: 9 }], seguidas(4), 160), frase: 'Queda 7 → 3 → 5 → 9.' },
  ],
  'Insertar el 5 al principio': () => [
    { html: nodos([{ v: 7, marca: 'inicio' }, { v: 3 }, { v: 9 }], seguidas(3)), frase: 'El 5 tiene que ser el primero.' },
    { html: nodos([{ v: 5, e: 'encontrado' }, { v: 7, marca: 'inicio' }, { v: 3 }, { v: 9 }], [[0, 1, 'nueva'], [1, 2], [2, 3]]), frase: 'El 5 señala al que era el primero.' },
    { html: nodos([{ v: 5, e: 'encontrado', marca: 'inicio' }, { v: 7 }, { v: 3 }, { v: 9 }], seguidas(4)), frase: 'inicio pasa a ser el 5. Cuesta lo mismo con tres nodos que con un millón.' },
  ],
  'Borrar el 3': () => [
    { html: nodos([{ v: 7, e: 'actual', marca: 'anterior' }, { v: 3, marca: 'se va' }, { v: 9 }], seguidas(3)), frase: 'Para quitar el 3 hay que estar en el anterior, el 7: su flecha es la que cambia.' },
    { html: nodos([{ v: 7, e: 'actual', marca: 'anterior' }, { v: 3, e: 'fuera', marca: 'se va' }, { v: 9 }], [[0, 2, 'nueva'], [1, 2, 'fuera']]), frase: 'El 7 señala al que señalaba el 3. Nadie llega ya al 3.' },
    { html: nodos([{ v: 7 }, { v: 9 }], seguidas(2)), frase: 'Queda 7 → 9. Una sola flecha cambió.' },
  ],
  'Insertar en el orden equivocado': () => [
    { html: nodos([{ v: 7 }, { v: 3, e: 'actual', marca: 'nodo' }, { v: 9 }, { v: 5, x: 143, y: 134 }], seguidas(3), 160), frase: 'Queremos poner el 5 después del 3, pero empezamos por la flecha del 3.' },
    { html: nodos([{ v: 7 }, { v: 3, e: 'actual', marca: 'nodo' }, { v: 9, e: 'fuera' }, { v: 5, x: 143, y: 134 }], [[0, 1], [1, 3, 'nueva']], 160), frase: 'El 3 ya señala al 5. ¿Quién sabe ahora dónde está el 9? Nadie: se perdió, con todo lo que viniera detrás.' },
    { html: nodos([{ v: 7 }, { v: 3 }, { v: 9, e: 'fuera' }, { v: 5, e: 'actual', x: 143, y: 134 }], [[0, 1], [1, 3], [3, 3, 'fuera']], 160), frase: 'Si ahora haces 5.siguiente ← 3.siguiente, el 5 se señala a sí mismo: un ciclo infinito.' },
  ],
};

/* 13.4 · Lista doble */
function doble(): Lamina[] {
  const ida: F[] = [[0, 1], [1, 2], [2, 3]], vuelta: F[] = [[1, 0], [2, 1], [3, 2]];
  const base = (e: Partial<Record<number, N>> = {}): N[] => [7, 3, 9, 5].map((v, i) => ({ v, ...e[i] }));
  return [
    { html: nodos(base({ 0: { v: 7, marca: 'inicio' }, 3: { v: 5, marca: 'fin' } }), [...ida, ...vuelta]), frase: 'Cada nodo tiene dos flechas: al siguiente y al anterior. La lista recuerda los dos extremos.' },
    { html: nodos(base({ 2: { v: 9, e: 'actual', marca: 'nodo' } }), [...ida, ...vuelta]), frase: 'Queremos quitar el 9 y ya lo tenemos. Él mismo sabe quiénes son sus vecinos: el 3 y el 5.' },
    { html: nodos(base({ 2: { v: 9, e: 'fuera' } }), [[0, 1], [1, 0], [1, 3, 'nueva'], [2, 1, 'fuera'], [3, 2], [2, 3, 'fuera']]), frase: 'El siguiente del 3 pasa a ser el 5.' },
    { html: nodos(base({ 2: { v: 9, e: 'fuera' } }), [[0, 1], [1, 0], [1, 3], [3, 1, 'nueva'], [2, 1, 'fuera'], [2, 3, 'fuera']]), frase: 'El anterior del 5 pasa a ser el 3. Ya nadie llega al 9.' },
    { html: nodos([{ v: 7 }, { v: 3 }, { v: 5 }], [[0, 1], [1, 2], [1, 0], [2, 1]]), frase: 'Dos flechas cambiadas y ningún recorrido: O(1).' },
  ];
}

/* 13.5 · Ronda: se elimina uno de cada k */
export function ronda(n: number, k: number): { laminas: Lamina[]; queda: number } {
  let vivos = Array.from({ length: n }, (_, i) => i + 1), i = 0;
  const laminas: Lamina[] = [];
  const foto = (frase: string, marca: number, fuera = 0, e: Estado = 'actual') => {
    const ns: N[] = Array.from({ length: n }, (_, j) => { const a = (j / n) * 2 * Math.PI - Math.PI / 2, v = j + 1; return { v, x: 215 + 95 * Math.cos(a), y: 122 + 95 * Math.sin(a), e: v === fuera || !vivos.includes(v) ? 'fuera' : v === marca ? e : '' }; });
    laminas.push({ html: nodos(ns, vivos.length > 1 ? vivos.map((v, j) => [v - 1, vivos[(j + 1) % vivos.length] - 1] as F) : [], 245), frase });
  };
  foto(`${n} personas en círculo. El último señala al primero. Se cuenta de ${k} en ${k} y sale la que toca.`, 1);
  while (vivos.length > 1) { i = (i + k - 1) % vivos.length; const sale = vivos[i]; vivos = vivos.filter((v) => v !== sale); i %= vivos.length; foto(`Sale la ${sale}. Su anterior pasa a señalar a la ${vivos[i]}, y desde ahí se vuelve a contar.`, vivos[i]); }
  foto(`Queda la ${vivos[0]}.`, vivos[0], 0, 'encontrado');
  return { laminas, queda: vivos[0] };
}

/* 13.6 · Centinela */
const CENTINELA: Record<string, () => Lamina[]> = {
  'Borrar el primero': () => [
    { html: nodos([{ v: '★', marca: 'centinela' }, { v: 7, marca: 'se va' }, { v: 3 }, { v: 9 }], seguidas(4)), frase: 'Delante del primero hay un nodo sin dato, el centinela. Queremos borrar el 7.' },
    { html: nodos([{ v: '★', e: 'actual', marca: 'anterior' }, { v: 7, e: 'fuera' }, { v: 3 }, { v: 9 }], [[0, 2, 'nueva'], [1, 2, 'fuera'], [2, 3]]), frase: 'El 7 tiene un anterior, como cualquier otro: el centinela. Se salta igual que uno del medio.' },
    { html: nodos([{ v: '★', marca: 'centinela' }, { v: 3 }, { v: 9 }], seguidas(3)), frase: 'No hizo falta un «si es el primero».' },
  ],
  'Insertar en una lista vacía': () => [
    { html: nodos([{ v: '★', marca: 'centinela' }], []), frase: 'La lista está vacía, pero el centinela sigue ahí.' },
    { html: nodos([{ v: '★', e: 'actual', marca: 'anterior' }, { v: 7, e: 'encontrado' }], [[0, 1, 'nueva']]), frase: 'Insertar es siempre «después de un nodo», y siempre hay uno.' },
  ],
};

/* 13.7 · Invertir */
export function invertirLista(l = [7, 3, 9, 5]): Lamina[] {
  const n = l.length, sig: number[] = l.map((_, i) => (i + 1 < n ? i + 1 : -1));
  const flechas = (nueva = -1): F[] => sig.flatMap((b, a) => (b < 0 ? [] : [[a, b, a === nueva ? 'nueva' : ''] as F]));
  const marcas = (ant: number, act: number): N[] => l.map((v, i) => ({ v, e: i === act ? 'actual' : i <= ant ? 'encontrado' : '', marca: i === ant ? 'previo' : i === act ? 'nodo' : '' }));
  const r: Lamina[] = [{ html: nodos(marcas(-1, 0), flechas()), frase: 'previo empieza en nada y nodo, en el primero.' }];
  for (let i = 0; i < n; i++) { sig[i] = i - 1; r.push({ html: nodos(marcas(i, i + 1), flechas(i)), frase: `${i ? `El ${l[i]} pasa a señalar al ${l[i - 1]}` : `El ${l[i]} pasa a no señalar a nadie: será el último`}. ${i + 1 < n ? `Antes guardamos dónde estaba el ${l[i + 1]}, y vamos a él.` : 'No quedan más.'}` }); }
  r.push({ html: nodos(l.map((v, i) => ({ v, e: 'encontrado', marca: i === n - 1 ? 'inicio' : '' })), flechas()), frase: `El nuevo inicio es el ${l[n - 1]}: ${[...l].reverse().join(' → ')}. Una sola pasada.` });
  return r;
}

/* 13.8 · Lento y rápido */
export function lentoRapido(n: number, vuelve = -1): Lamina[] {
  const sig = (i: number) => (i < 0 ? -1 : i + 1 < n ? i + 1 : vuelve);
  const paso = 60, fl: F[] = [...seguidas(n), ...(vuelve >= 0 ? [[n - 1, vuelve] as F] : [])];
  const foto = (a: number, b: number, frase: string, fin = false): Lamina => ({ html: nodos(Array.from({ length: n }, (_, i) => ({ v: i + 1, x: 35 + i * paso, e: i === a ? (fin ? 'encontrado' : 'actual') : '', marca: [i === a ? 'lento' : '', i === b ? 'rápido' : ''].filter(Boolean).join(' y ') })), fl, 135), frase });
  let a = 0, b = 0;
  const r = [foto(0, 0, vuelve >= 0 ? `El ${n} vuelve a señalar al ${vuelve + 1}. ¿Cómo se descubre sin quedarse dando vueltas?` : `Una lista de ${n} nodos. ¿Cuál está en el medio, sin contarlos antes?`)];
  while (b >= 0 && sig(b) >= 0) {
    a = sig(a); b = sig(sig(b));
    if (vuelve >= 0 && a === b) { r.push(foto(a, b, `Se encontraron en el ${a + 1}. En una lista con final sería imposible: hay un ciclo.`, true)); return r; }
    r.push(foto(a, b, `El lento avanza uno, hasta el ${a + 1}. El rápido avanza dos${b < 0 ? ' y se sale de la lista' : `, hasta el ${b + 1}`}.`));
  }
  r.push(foto(a, b, `El rápido no puede dar otro salto: la lista tiene final. El lento está en el medio, el ${a + 1}.`, true));
  return r;
}

export const enlazadas: Record<string, Dibujo> = {
  repartidos: { nombre: 'Nodos repartidos por la memoria y unidos por flechas', hace: repartidos },
  'buscar-enlazada': { nombre: 'Buscar en una lista enlazada', etiqueta: 'Buscar el', opciones: ['5', '7', '4'], hace: (o) => buscar(Number(o)) },
  'cambios-enlazada': { nombre: 'Insertar y borrar cambiando flechas', etiqueta: 'Operación', opciones: Object.keys(CAMBIOS), hace: (o) => CAMBIOS[o]() },
  doble: { nombre: 'Quitar un nodo de una lista doble', hace: doble },
  ronda: { nombre: 'Una ronda en una lista circular', etiqueta: 'Contar de', opciones: ['2 en 2', '3 en 3'], hace: (o) => ronda(6, Number(o[0])).laminas },
  centinela: { nombre: 'El nodo centinela evita los casos especiales', etiqueta: 'Operación', opciones: Object.keys(CENTINELA), hace: (o) => CENTINELA[o]() },
  'invertir-enlazada': { nombre: 'Invertir una lista enlazada', hace: () => invertirLista() },
  'lento-rapido': { nombre: 'Un marcador lento y otro rápido', etiqueta: 'Lista', opciones: ['5 nodos', '6 nodos', 'Con un ciclo'], hace: (o) => (o === 'Con un ciclo' ? lentoRapido(6, 2) : lentoRapido(Number(o[0]))) },
};
