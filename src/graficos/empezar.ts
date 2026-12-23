// Gráficos y cálculos de las secciones 1 y 2. No tocan la página: se prueban en pruebas/empezar.test.ts.
import { LIMA, VIOLETA, celdas, svg, type Lamina } from './base.ts';

const pseudo = (lineas: string[], viva: number) => `<ol class="pseudo">${lineas.map((l, i) => `<li class="${i === viva ? 'viva' : ''}">${l}</li>`).join('')}</ol>`;
const operacion = (t: string) => `<p class="operacion">${t}</p>`;

/* 1.1 · El mayor de una lista */
export function mayor(lista: number[]): Lamina[] {
  let m = 0;
  const foto = (i: number, frase: string, fin = false) => ({ html: operacion(`Candidato: ${lista[m]}`) + celdas(lista.map((t, k) => ({ t, e: fin ? (k === m ? 'encontrado' : '') : k === i ? 'actual' : k < i ? 'descartado' : '' }))), frase });
  const laminas = [foto(0, `Empieza con el primero: el candidato es ${lista[0]}.`)];
  for (let i = 1; i < lista.length; i++) {
    const antes = lista[m], si = lista[i] > antes;
    if (si) m = i;
    laminas.push(foto(i, `¿${lista[i]} es mayor que ${antes}? ${si ? `Sí: ahora el candidato es ${lista[i]}.` : 'No: el candidato sigue igual.'}`));
  }
  laminas.push(foto(-1, `Ya no quedan números. El mayor es ${lista[m]}, y miramos cada uno una sola vez.`, true));
  return laminas;
}

/* 1.2 · Los mismos cuatro datos en cinco estructuras */
export function estructuras(): Lamina[] {
  const d = [7, 3, 9, 5];
  const nodo = (x: number, y: number, t: number) => `<circle cx="${x}" cy="${y}" r="21" fill="#1f1433" stroke="${VIOLETA}" stroke-width="2.5"/><text x="${x}" y="${y}" font-size="17">${t}</text>`;
  const linea = (x1: number, y1: number, x2: number, y2: number, punta = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${LIMA}" stroke-width="2.5" ${punta}/>`;
  const punta = `<defs><marker id="sigue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${LIMA}"/></marker></defs>`;
  const cubetas = Array.from({ length: 5 }, (_, i) => d.find((x) => x % 5 === i));
  return [
    { html: operacion('Arreglo') + celdas(d.map((t) => ({ t }))), frase: 'Uno al lado del otro, con un número de posición. Ir a cualquiera es inmediato. Meter uno en el medio obliga a mover los demás.' },
    { html: operacion('Lista enlazada') + svg('0 0 430 70', punta + d.map((t, i) => (i < 3 ? linea(56 + i * 105, 35, 116 + i * 105, 35, 'marker-end="url(#sigue)"') : '') + nodo(35 + i * 105, 35, t)).join(''), 'mapa'), frase: 'Cada dato sabe cuál es el siguiente. Meter uno es cambiar dos flechas. Para llegar al último hay que pasar por todos.' },
    { html: operacion('Pila') + `<div class="pila">${[...d].reverse().map((t, i) => `<span data-e="${i ? '' : 'actual'}">${t}</span>`).join('')}</div>`, frase: 'Como una pila de platos: solo tocas el de arriba. El último en entrar es el primero en salir.' },
    { html: operacion('Tabla hash') + `<div class="columnas">${cubetas.map((t, i) => `<span data-e="${t === undefined ? 'vacia' : ''}"><small>casilla ${i}</small>${t ?? '·'}</span>`).join('')}</div>`, frase: 'Una cuenta dice en qué casilla va cada dato; aquí, el resto de dividir entre 5. Para buscar el 9 vas directo a la casilla 4.' },
    { html: operacion('Árbol binario de búsqueda') + svg('0 0 430 190', linea(215, 30, 125, 92) + linea(215, 30, 305, 92) + linea(125, 92, 170, 158) + nodo(215, 30, 7) + nodo(125, 92, 3) + nodo(305, 92, 9) + nodo(170, 158, 5), 'mapa'), frase: 'Los menores van a la izquierda y los mayores, a la derecha. Cada paso descarta una rama entera, y los datos quedan en orden.' },
  ];
}

/* 1.3 · La misma búsqueda en una lista desordenada y en una ordenada */
export const DESORDENADA = [58, 12, 83, 31, 95, 7, 66, 24, 90, 3, 72, 47, 19, 38, 51];
export function dosBusquedas(meta: number): Lamina[] {
  const ordenada = [...DESORDENADA].sort((a, b) => a - b), n = ordenada.length;
  const medios: { m: number; izq: number; der: number }[] = [];
  let izq = 0, der = n - 1;
  while (izq <= der) { const m = Math.floor((izq + der) / 2); medios.push({ m, izq, der }); if (ordenada[m] === meta) break; if (ordenada[m] < meta) izq = m + 1; else der = m - 1; }
  const donde = DESORDENADA.indexOf(meta), a = donde < 0 ? n : donde + 1, b = medios.length;
  const laminas: Lamina[] = [];
  for (let k = 0; k <= Math.max(a, b); k++) {
    const i = Math.min(k, a) - 1, p = medios[Math.min(k, b) - 1];
    const una = DESORDENADA.map((t, j) => ({ t, e: j === i && t === meta ? 'encontrado' : j < i || (j === i && k > a) ? 'descartado' : j === i ? 'actual' : '' }));
    const dos = ordenada.map((t, j) => ({ t, e: !p ? '' : j === p.m ? (t === meta ? 'encontrado' : k > b ? 'descartado' : 'actual') : j < p.izq || j > p.der || (k > b && ordenada[p.m] !== meta) ? 'descartado' : '' }));
    const sigue = (x: number) => (k >= x ? 'terminó' : 'busca');
    laminas.push({
      html: `<div class="dos"><p><b>Desordenada:</b> ${Math.min(k, a)} ${Math.min(k, a) === 1 ? 'mirada' : 'miradas'}, ${sigue(a)}</p>${celdas(una, 'finas')}<p><b>Ordenada:</b> ${Math.min(k, b)} ${Math.min(k, b) === 1 ? 'mirada' : 'miradas'}, ${sigue(b)}</p>${celdas(dos, 'finas')}</div>`,
      frase: k === 0 ? `Son los mismos 15 números. Buscamos el ${meta} en las dos listas a la vez.`
        : k === Math.max(a, b) ? `${donde < 0 ? `El ${meta} no está. ` : ''}La desordenada necesitó ${a} ${a === 1 ? 'mirada' : 'miradas'} y la ordenada, ${b}.${a < b ? ' Esta vez la suerte ayudó a la desordenada.' : ''}`
        : k === b && b < a ? `En la ordenada ya terminamos, con ${b} ${b === 1 ? 'mirada' : 'miradas'}. En la otra hay que seguir de uno en uno.`
        : k < b ? 'En la desordenada, una mirada descarta un número. En la ordenada, descarta la mitad de lo que queda.'
        : 'La desordenada sigue: ningún número da pistas sobre los demás.',
    });
  }
  return laminas;
}

/* 1.5 · Contar cuántos elementos de una lista están en la otra */
export const comunesConLista = (a: number[], b: number[]) => { let n = 0; for (const x of a) if (b.includes(x)) n++; return n; };
export const comunesConConjunto = (a: number[], b: number[]) => { const s = new Set(b); let n = 0; for (const x of a) if (s.has(x)) n++; return n; };

/* 2.4 · Seguir un pseudocódigo línea por línea */
const SUMA_PARES = ['función sumaPares(lista)', '    total ← 0', '    para cada n en lista', '        si n es par', '            total ← total + n', '    devolver total'];
export function seguirPseudocodigo(lista: number[]): Lamina[] {
  const laminas: Lamina[] = [];
  let total: number | null = null, n: number | null = null;
  const foto = (linea: number, frase: string) => laminas.push({ html: `<div class="traza">${pseudo(SUMA_PARES, linea)}<div class="columnas"><span><small>lista</small>${lista.join(', ') || 'vacía'}</span><span data-e="${linea === 2 ? 'actual' : ''}"><small>n</small>${n ?? '–'}</span><span data-e="${linea === 1 || linea === 4 ? 'actual' : ''}"><small>total</small>${total ?? '–'}</span></div></div>`, frase });
  foto(0, `La función recibe ${lista.length ? `la lista ${lista.join(", ")}` : "una lista vacía"}.`);
  total = 0; foto(1, 'La flecha guarda un valor: total empieza en 0.');
  for (const x of lista) {
    n = x; foto(2, `Toma el siguiente de la lista: n vale ${x}.`);
    const par = x % 2 === 0;
    foto(3, par ? `${x} es par: entra en la línea de abajo.` : `${x} es impar: se salta la línea de abajo.`);
    if (par) { const antes: number = total; total += x; foto(4, `${antes} + ${x} = ${total}. Se guarda en total.`); }
  }
  foto(5, `No quedan más. Devuelve ${total}.`);
  return laminas;
}

/* 2.5 · Los cinco pasos con un problema: ¿hay dos números que sumen la meta? */
export function hayPar(lista: number[], meta: number): { par: [number, number] | null; miradas: number } {
  const vistos = new Set<number>();
  for (let i = 0; i < lista.length; i++) { if (vistos.has(meta - lista[i])) return { par: [meta - lista[i], lista[i]], miradas: i + 1 }; vistos.add(lista[i]); }
  return { par: null, miradas: lista.length };
}
export function cincoPasos(): Lamina[] {
  const lista = [2, 11, 7, 4, 9, 3], meta = 10, laminas: Lamina[] = [];
  const pon = (html: string, frase: string) => laminas.push({ html, frase });
  const paso = (n: number, t: string) => operacion(`Paso ${n}: ${t}`);
  const tabla = (filas: string[][]) => `<table>${filas.map((f, i) => `<tr>${f.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;
  pon(paso(1, 'entender') + celdas(lista.map((t) => ({ t }))), `Entra una lista y una meta: ${meta}. Sale sí o no: ¿hay dos números que sumen ${meta}? Pregunta lo que falta: ¿puedo usar dos veces el mismo? No.`);
  pon(paso(2, 'ejemplos') + tabla([['Lista', 'Meta', 'Respuesta'], [lista.join(', '), '10', 'sí: 7 y 3'], ['5, 1', '10', 'no: solo hay un 5'], ['5, 5', '10', 'sí: son dos distintos'], ['vacía', '10', 'no']]), 'Resuelve casos a mano, también los raros. Aquí ya descubres la trampa del 5.');
  let pares = 0, hallado = false;
  for (let i = 0; i < lista.length && !hallado; i++) for (let j = i + 1; j < lista.length && !hallado; j++) { pares++; hallado = lista[i] + lista[j] === meta; }
  const total = (lista.length * (lista.length - 1)) / 2;
  pon(paso(3, 'fuerza bruta') + celdas(lista.map((t) => ({ t, e: t === 7 || t === 3 ? 'encontrado' : '' }))), `Prueba todos los pares: 2 con 11, 2 con 7, 2 con 4… Lo encuentra en el intento ${pares} de ${total}. Funciona, pero con 1000 números hay 499 500 pares.`);
  const vistos: number[] = [];
  for (const x of lista) {
    const falta = meta - x, si = vistos.includes(falta);
    pon(paso(4, 'mejorar') + celdas(lista.map((t) => ({ t, e: t === x ? (si ? 'encontrado' : 'actual') : si && t === falta ? 'encontrado' : vistos.includes(t) ? 'descartado' : '' }))) + `<p class="vistos">Ya vistos: <b>${vistos.join(', ') || 'ninguno'}</b></p>`,
      si ? `Al ${x} le falta ${falta}, y ya lo vimos: 7 + 3 = 10. Bastó una sola pasada.` : vistos.length ? `Al ${x} le falta ${falta}. ¿Ya lo vimos? No. Lo anotamos y seguimos.` : `Idea: en vez de probar pares, pregunta qué le falta a cada número. Al ${x} le falta ${falta}. Todavía no vimos ninguno.`);
    if (si) break;
    vistos.push(x);
  }
  const casos: [number[], number][] = [[lista, meta], [[5, 1], 10], [[5, 5], 10], [[], 10]];
  pon(paso(5, 'probar') + tabla([['Lista', 'Esperado', 'Tu idea'], ...casos.map(([l, m], i) => [l.join(', ') || 'vacía', ['sí', 'no', 'sí', 'no'][i], `${hayPar(l, m).par ? 'sí' : 'no'} ✓`])]), 'Pasa la solución por los mismos ejemplos del paso 2. Si uno falla, vuelves al paso que haga falta.');
  return laminas;
}

/* 2.6 · Programas con un error que solo aparece en un caso borde */
export interface Roto { nombre: string; lineas: string[]; hace: (l: number[]) => string; correcto: (l: number[]) => string; explica: string; pista: string }
const sale = (n: number) => (Number.isFinite(n) ? String(Math.round(n * 100) / 100).replace('.', ',').replace('-', '−') : 'un error: dividió entre cero');
export const ROTOS: Roto[] = [
  { nombre: 'El mayor de la lista', lineas: ['mayor ← 0', 'para cada n en lista', '    si n > mayor', '        mayor ← n', 'devolver mayor'],
    hace: (l) => sale(l.reduce((m, x) => (x > m ? x : m), 0)), correcto: (l) => (l.length ? sale(Math.max(...l)) : 'que no hay mayor'),
    pista: '¿Y si ningún número supera al valor inicial?', explica: 'Empieza en 0, un número que quizá no está en la lista. Hay que empezar con el primer elemento y decidir qué hacer si no hay ninguno.' },
  { nombre: 'El promedio', lineas: ['suma ← 0', 'para cada n en lista', '    suma ← suma + n', 'devolver suma ÷ cantidad de elementos'],
    hace: (l) => sale(l.reduce((a, x) => a + x, 0) / l.length), correcto: (l) => (l.length ? sale(l.reduce((a, x) => a + x, 0) / l.length) : 'que no hay promedio'),
    pista: '¿Qué pasa con la división si no hay nada que sumar?', explica: 'Con la lista vacía divide entre cero. Hay que comprobarlo antes.' },
  { nombre: '¿Está ordenada de menor a mayor?', lineas: ['para cada par de vecinos a, b', '    si no se cumple a < b', '        devolver no', 'devolver sí'],
    hace: (l) => (l.every((x, i) => !i || l[i - 1] < x) ? 'sí' : 'no'), correcto: (l) => (l.every((x, i) => !i || l[i - 1] <= x) ? 'sí' : 'no'),
    pista: '¿Y si dos vecinos son iguales?', explica: '2, 2, 5 está ordenada, pero 2 no es menor que 2. La comparación tenía que aceptar iguales: a\u00a0≤\u00a0b.' },
];
/** Lee «3, -1 4»; vacío es una lista vacía. Devuelve null si algo no es un número entero de hasta 6 cifras */
export function leerLista(t: string): number[] | null {
  const partes = t.replace(/−/g, '-').split(/[\s,;]+/).filter(Boolean);
  return partes.length <= 12 && partes.every((x) => /^-?\d{1,6}$/.test(x)) ? partes.map(Number) : null;
}

/* 2.8 · Fechas de repaso, cada vez más separadas */
export const INTERVALOS = [1, 3, 7, 14, 30];
export const repasos = (desde: Date) => INTERVALOS.map((d) => new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + d));
