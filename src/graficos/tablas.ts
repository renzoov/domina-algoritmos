// Gráficos de la sección 16: tablas hash.
import { celdas, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

type Celda = string | number | null;
const operacion = (t: string) => `<p class="operacion">${t}</p>`;
const letra = (c: string) => c.charCodeAt(0) - 96;
/** Casillas numeradas. «e» dice el color de cada una */
const tabla = (d: Celda[], e: (i: number) => string = () => '', marca: (i: number) => string = () => '') =>
  `<div class="memoria">${d.map((v, i) => `<p><small>${i}</small><b data-e="${e(i)}">${v ?? '·'}</b><span>${marca(i)}</span></p>`).join('')}</div>`;
/** Una fila por casilla, con su lista */
export const cubetas = (d: Celda[][], fila = -1, dato: Celda = null, e = 'actual') =>
  d.map((xs, i) => celdas([{ t: i, e: i === fila ? 'actual' : 'vacia' }, ...(xs.length ? xs.flatMap((x) => [{ t: '→', e: 'vacia' }, { t: x!, e: i === fila && x === dato ? e : '' }]) : [])])).join('');

export const sumaLetras = (t: string) => [...t].reduce((s, c) => s + letra(c), 0);
export const por31 = (t: string) => [...t].reduce((h, c) => h * 31 + letra(c), 0);

/* 16.1 · De la palabra a la casilla */
function basica(): Lamina[] {
  const d: Celda[] = Array(7).fill(null), l: Lamina[] = [{ html: tabla(d), frase: 'Siete casillas vacías. Guardaremos el precio de cada fruta.' }];
  const cuenta = (t: string) => `${[...t].map(letra).join(' + ')} = ${sumaLetras(t)}`;
  for (const [t, precio] of [['uva', 3], ['kiwi', 5], ['pera', 2]] as const) {
    const c = sumaLetras(t) % 7;
    l.push({ html: operacion(`${t}: ${cuenta(t)}`) + tabla(d, (i) => (i === c ? 'actual' : '')), frase: `${sumaLetras(t)} mod 7 = ${c}. A «${t}» le toca la casilla ${c}.` });
    d[c] = `${t} ${precio}`; l.push({ html: operacion(`guardar ${t} → ${precio}`) + tabla(d, (i) => (i === c ? 'encontrado' : '')), frase: 'Se guardan la llave y su valor.' });
  }
  for (const t of ['kiwi', 'higo']) {
    const c = sumaLetras(t) % 7;
    l.push({ html: operacion(`buscar ${t}: ${sumaLetras(t)} mod 7 = ${c}`) + tabla(d, (i) => (i === c ? 'encontrado' : '')), frase: d[c] ? `Se repite la cuenta y se va directo a la casilla ${c}. Ahí está, sin mirar las demás.` : `La casilla ${c} está vacía: «${t}» no está. También se sabe con una sola mirada.` });
  }
  return l;
}

/* 16.2 · Dos funciones hash, letra a letra */
function letras(o: string): Lamina[] {
  const suma = o === 'Sumar las letras', l: Lamina[] = [];
  const fila = (t: string, k: number) => celdas([...t].map((c, i) => ({ t: `${c}${letra(c)}`, e: i === k ? 'actual' : i < k ? 'encontrado' : '' })));
  for (const t of ['amor', 'roma']) {
    let h = 0; l.push({ html: operacion(`${t} · h = 0`) + fila(t, -1), frase: 'Cada letra vale su puesto en el abecedario inglés: a es 1, m es 13.' });
    [...t].forEach((c, k) => { const antes = h; h = suma ? h + letra(c) : h * 31 + letra(c); l.push({ html: operacion(`${t} · h = ${h}`) + fila(t, k), frase: suma ? `${antes} + ${letra(c)} = ${h}` : `${antes} × 31 + ${letra(c)} = ${h}` }); });
    l.push({ html: operacion(`${t} → casilla ${h % 7}`) + fila(t, 9), frase: `${h} mod 7 = ${h % 7}.` });
  }
  const f = suma ? sumaLetras : por31, a = f('amor') % 7, b = f('roma') % 7;
  l.push({ html: tabla(Array.from({ length: 7 }, (_, i) => [a === i && 'amor', b === i && 'roma'].filter(Boolean).join(' ') || null), (i) => (i === a || i === b ? (a === b ? 'actual' : 'encontrado') : '')), frase: a === b ? 'Las mismas letras dan la misma suma: chocan siempre, haya las casillas que haya.' : 'El orden cuenta: cada una en su casilla.' });
  return l;
}

/* 16.3 · La primera colisión */
export function choque(ns: number[], m: number): Lamina[] {
  const d: Celda[] = Array(m).fill(null), l: Lamina[] = [{ html: tabla(d), frase: `${m} casillas. La casilla de un número es su resto al dividir por ${m}.` }];
  for (const n of ns) {
    const c = n % m;
    if (d[c] !== null) { l.push({ html: operacion(`${n} mod ${m} = ${c}`) + tabla(d, (i) => (i === c ? 'actual' : '')), frase: `La casilla ${c} ya es del ${d[c]}. Es una colisión, y quedan ${d.filter((x) => x === null).length} casillas vacías.` }); return l; }
    d[c] = n; l.push({ html: operacion(`${n} mod ${m} = ${c}`) + tabla(d, (i) => (i === c ? 'encontrado' : '')), frase: `Casilla ${c}, libre.` });
  }
  return l;
}

/* 16.4 · Encadenamiento */
function encadenar(): Lamina[] {
  const d: number[][] = [[], [], [], [], []], l: Lamina[] = [{ html: cubetas(d), frase: 'Cinco casillas. Cada una guarda una lista, que empieza vacía.' }];
  for (const n of [12, 8, 22, 5, 17]) { const c = n % 5; d[c].push(n); l.push({ html: operacion(`guardar ${n}: ${n} mod 5 = ${c}`) + cubetas(d, c, n, 'encontrado'), frase: d[c].length > 1 ? `En la ${c} ya había ${d[c].length - 1}. No importa: se agrega a su lista.` : `La lista de la ${c} estaba vacía.` }); }
  for (const [k, n] of d[2].entries()) if (n !== 17) l.push({ html: operacion('buscar 17: casilla 2') + cubetas(d, 2, n), frase: `¿${n} es 17? No${k ? '' : '. Se sigue por la lista'}.` });
  l.push({ html: operacion('buscar 17: casilla 2') + cubetas(d, 2, 17, 'encontrado'), frase: 'Encontrado con 3 comparaciones. El 8 y el 5 ni se miraron.' });
  l.push({ html: operacion('buscar 9: casilla 4') + cubetas(d, 4), frase: 'La lista de la 4 está vacía: el 9 no está. Cero comparaciones.' });
  d[2] = [12, 17]; l.push({ html: operacion('borrar 22: casilla 2') + cubetas(d, 2), frase: 'Se quita de su lista. Las demás no cambian.' });
  return l;
}

/* 16.5 · Direccionamiento abierto */
export function sondeo(o: string): Lamina[] {
  const m = 7, d: Celda[] = Array(m).fill(null), l: Lamina[] = [];
  const foto = (t: string, frase: string, c = -1, e = 'actual') => l.push({ html: operacion(t) + tabla(d, (i) => (i === c ? e : '')), frase });
  const meter = (n: number, detalle: boolean) => { let c = n % m; while (d[c] !== null) { if (detalle) foto(`meter ${n}`, `La ${c} está ocupada por el ${d[c]}: prueba la siguiente.`, c); c = (c + 1) % m; } d[c] = n; if (detalle) foto(`meter ${n}`, c === n % m ? `${n} mod ${m} = ${c}, y está libre.` : `La ${c} está libre: el ${n} se queda ahí.`, c, 'encontrado'); };
  if (o === 'Meter') { foto('vacía', 'Siete casillas y ninguna lista: cada dato va dentro de la propia tabla.'); for (const n of [10, 17, 4, 12]) meter(n, true); return l; }
  for (const n of [10, 17, 4]) meter(n, false);
  foto('al empezar', 'El 10 está en su casilla, la 3. El 17 y el 4 tuvieron que correrse.');
  const marca = o === 'Borrar con marca'; d[4] = marca ? '×' : null;
  foto('borrar 17', marca ? 'En la 4 queda una marca: «aquí hubo algo».' : 'La 4 queda vacía, como si nunca se hubiera usado.', 4);
  foto('buscar 4', marca ? '4 mod 7 = 4. Hay una marca: no es el 4, pero hay que seguir.' : '4 mod 7 = 4. Está vacía, así que la búsqueda termina: «no está». ¡Pero está en la 5!', 4);
  if (marca) foto('buscar 4', 'En la 5 está. La marca mantuvo el camino abierto.', 5, 'encontrado');
  return l;
}

/* 16.6 · Crecer y repartir de nuevo */
export function crecer(ns: number[]): { laminas: Lamina[]; tamano: number } {
  let m = 4, d: number[][] = Array.from({ length: m }, () => []), n = 0; const l: Lamina[] = [];
  const foto = (frase: string, c = -1, e = 'encontrado') => l.push({ html: operacion(`${n} datos ÷ ${m} casillas = ${String(n / m).replace('.', ',')}`) + tabla(d.map((x) => x.join(' ') || null), (i) => (i === c ? e : '')), frase });
  foto('Cuatro casillas. El límite será 0,75.');
  for (const x of ns) {
    d[x % m].push(x); n++; foto(`Entra el ${x}: ${x} mod ${m} = ${x % m}.`, x % m);
    if (n / m > 0.75) { const todos = d.flat(); foto(`Pasa de 0,75: hay que crecer.`); m *= 2; d = Array.from({ length: m }, () => []); for (const y of todos) d[y % m].push(y); foto(`El doble de casillas, y cada dato se vuelve a colocar con mod ${m}: ${todos.filter((y) => y % m !== y % (m / 2)).map((y) => `el ${y} pasa a la ${y % m}`).join(', ')}.`); }
  }
  return { laminas: l, tamano: m };
}

/* 16.7 · Contar y quitar repetidos */
function mapas(o: string): Lamina[] {
  const ps = ['sol', 'mar', 'sol', 'luz', 'mar', 'sol'], contar = o === 'Contar con un mapa', m = new Map<string, number>(), sale: string[] = [], l: Lamina[] = [];
  const foto = (k: number, frase: string) => l.push({ html: celdas(ps.map((t, i) => ({ t, e: i === k ? 'actual' : i < k ? 'encontrado' : '' }))) + `<p class="vistos">${contar ? 'Mapa' : 'Conjunto'}: <b>${[...m].map(([t, n]) => (contar ? `${t} → ${n}` : t)).join(' · ') || 'vacío'}</b></p>` + (contar ? '' : `<p class="vistos">Resultado: <b>${sale.join(' ') || 'vacío'}</b></p>`), frase });
  foto(-1, contar ? '¿Cuántas veces sale cada palabra?' : '¿Cuáles son las palabras, sin repetir?');
  ps.forEach((t, i) => { const antes = m.get(t) ?? 0; m.set(t, antes + 1); if (!antes) sale.push(t); foto(i, contar ? (antes ? `«${t}» ya estaba con ${antes}: ahora ${antes + 1}.` : `«${t}» no estaba: empieza en 1.`) : antes ? `«${t}» ya está en el conjunto: se salta.` : `«${t}» es nueva: al conjunto y al resultado.`); });
  return l;
}

/* 16.8 · Un objeto como llave */
function llaves(o: string): Lamina[] {
  const bien = o === 'Con las dos reglas', solo = o === 'Solo con la igualdad', c2 = bien ? 2 : 6;
  const d = (x: Celda) => { const t: Celda[] = Array(8).fill(null); t[2] = x; return t; };
  return [
    { html: operacion('guardar punto (2, 3) → cofre') + tabla(d('(2,3)'), (i) => (i === 2 ? 'encontrado' : '')), frase: 'Creas un punto y lo usas como llave. Su hash lo lleva a la casilla 2.' },
    { html: operacion('buscar otro punto (2, 3)') + tabla(d('(2,3)'), (i) => (i === c2 ? 'actual' : '')), frase: bien ? 'Creas otro punto igual. Su hash sale de x e y: también da 2.' : 'Creas otro punto igual. Pero el hash sale de dónde está en la memoria, y es otro objeto: da 6.' },
    { html: operacion(bien ? 'encontrado: cofre' : 'no está') + tabla(d('(2,3)'), (i) => (i === c2 ? (bien ? 'encontrado' : 'actual') : '')), frase: bien ? 'En la casilla hay un punto. ¿Es igual? x e y coinciden: es la llave.' : solo ? 'La casilla 6 está vacía. Tu igualdad era correcta, pero nadie llegó a preguntarle.' : 'La casilla 6 está vacía: para la tabla son dos llaves distintas.' },
  ];
}

/* 16.9 · Llaves elegidas para chocar */
export const comparaciones = (ns: number[], m: number) => { const n = Array(m).fill(0); return ns.reduce((s, x) => s + n[x % m]++, 0); };
function ataque(o: string): Lamina[] {
  const ns = o === 'Llaves corrientes' ? [13, 6, 24, 19, 47, 10] : [8, 16, 24, 32, 40, 48], d: number[][] = Array.from({ length: 8 }, () => []); let total = 0;
  const l: Lamina[] = [{ html: operacion('comparaciones: 0') + cubetas(d), frase: 'Ocho casillas con listas. Antes de guardar se compara con todos los de su lista.' }];
  for (const n of ns) { const c = n % 8, k = d[c].length; total += k; d[c].push(n); l.push({ html: operacion(`comparaciones: ${total}`) + cubetas(d, c, n), frase: `El ${n} va a la ${c}: ${k === 0 ? 'nadie con quien comparar' : k === 1 ? '1 comparación' : `${k} comparaciones`}.` }); }
  return l;
}

export const tablas: Record<string, Dibujo> = {
  'tabla-hash': { nombre: 'De la llave a la casilla', hace: basica },
  'hash-letras': { nombre: 'Dos funciones hash, letra a letra', etiqueta: 'Función', opciones: ['Sumar las letras', 'Multiplicar por 31'], hace: letras },
  colision: { nombre: 'La primera colisión', etiqueta: 'Números', opciones: ['23, 47, 12, 58, 87', '30, 41, 52, 63, 74, 82'], hace: (o) => choque(o.split(', ').map(Number), 10) },
  encadenar: { nombre: 'Encadenamiento: una lista por casilla', hace: encadenar },
  sondeo: { nombre: 'Direccionamiento abierto', etiqueta: 'Operación', opciones: ['Meter', 'Borrar sin marca', 'Borrar con marca'], hace: sondeo },
  crecer: { nombre: 'Crecer y repartir de nuevo', hace: () => crecer([5, 9, 2, 13, 7]).laminas },
  mapas: { nombre: 'Contar y quitar repetidos', etiqueta: 'Tarea', opciones: ['Contar con un mapa', 'Quitar repetidos con un conjunto'], hace: mapas },
  llaves: { nombre: 'Un objeto propio como llave', etiqueta: 'Clase', opciones: ['Sin reglas', 'Solo con la igualdad', 'Con las dos reglas'], hace: llaves },
  ataque: { nombre: 'Llaves elegidas para chocar', etiqueta: 'Datos', opciones: ['Llaves corrientes', 'Llaves elegidas'], hace: ataque },
};
