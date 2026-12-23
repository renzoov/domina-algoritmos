// Gráficos y cálculos de la sección 11 (arreglos). Se prueban en pruebas/arreglos.test.ts.
import { celdas, type Lamina } from './base.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;

/* 11.1 · De variables sueltas a un arreglo */
const casillas = (xs: { arriba: string | number; v: string | number; abajo?: string; e?: string }[]) => `<div class="memoria">${xs.map((x) => `<p><small>${x.arriba}</small><b data-e="${x.e ?? ''}">${x.v}</b><span>${x.abajo ?? ''}</span></p>`).join('')}</div>`;
export function queEs(): Lamina[] {
  const T = [21, 24, 19, 26, 23];
  const fila = (marca: number[] = [], e = 'actual') => casillas(T.map((v, i) => ({ arriba: `[${i}]`, v, e: marca.includes(i) ? e : '' })));
  return [
    { html: casillas([{ arriba: 'lunes', v: 21 }, { arriba: 'martes', v: 24 }, { arriba: 'miérc.', v: 19 }]), frase: 'Tres temperaturas en tres variables. Para sumarlas hay que escribir los tres nombres.' },
    { html: fila(), frase: 'Un arreglo guarda todas bajo un solo nombre: temperaturas. Cada casilla tiene un número, su índice.' },
    { html: fila([0]), frase: 'El primer índice es 0. temperaturas[0] es 21.' },
    { html: fila([3]), frase: 'temperaturas[3] es 26: el cuarto elemento, porque se cuenta desde 0.' },
    { html: fila([4]), frase: 'Hay 5 elementos y el último índice es 4: siempre la cantidad menos 1.' },
    { html: fila([0, 1, 2, 3, 4], 'encontrado'), frase: `Con un ciclo que va del índice 0 al 4 recorres todo. La suma es ${T.reduce((a, b) => a + b, 0)}.` },
  ];
}

/* 11.2 · Dirección de un elemento */
export const INICIO = 2000;
export const direccion = (indice: number, tamano: number) => INICIO + indice * tamano;

/* 11.3 · Insertar y borrar moviendo a los vecinos */
const plural = (n: number) => `${n} ${n === 1 ? 'movimiento' : 'movimientos'}`;
export function insertar(lista: number[], posicion: number, valor: number): Lamina[] {
  const l: (number | string)[] = [...lista, '·'], laminas: Lamina[] = [];
  let mov = 0;
  const foto = (frase: string, a = -1, hueco = -1) => laminas.push({ html: operacion(plural(mov)) + celdas(l.map((t, i) => ({ t: i === hueco ? '·' : t, e: i === a ? 'actual' : i === hueco || t === '·' ? 'vacia' : '' }))), frase });
  foto(`Hay ${lista.length} datos y una casilla libre al final. El ${valor} tiene que entrar en la posición ${posicion}.`);
  for (let i = lista.length; i > posicion; i--) { l[i] = l[i - 1]; mov++; foto(`El ${l[i]} pasa de la posición ${i - 1} a la ${i}.`, i, i - 1); }
  l[posicion] = valor;
  laminas.push({ html: operacion(plural(mov)) + celdas(l.map((t, i) => ({ t, e: i === posicion ? 'encontrado' : '' }))), frase: `${mov ? 'La casilla quedó libre' : 'No hay nadie a la derecha'}: se escribe el ${valor}. ${mov ? `Costó ${plural(mov)}.` : 'No hubo que mover nada.'}` });
  return laminas;
}
export function borrar(lista: number[], posicion: number): Lamina[] {
  const l: (number | string)[] = [...lista], laminas: Lamina[] = [];
  let mov = 0;
  const foto = (frase: string, a = -1, hueco = -1) => laminas.push({ html: operacion(plural(mov)) + celdas(l.map((t, i) => ({ t: i === hueco ? '·' : t, e: i === a ? 'actual' : i === hueco || t === '·' ? 'vacia' : '' }))), frase });
  laminas.push({ html: operacion(plural(0)) + celdas(l.map((t, i) => ({ t, e: i === posicion ? 'descartado' : '' }))), frase: `Se va el ${lista[posicion]}, de la posición ${posicion}. No puede quedar un hueco en medio.` });
  for (let i = posicion; i < lista.length - 1; i++) { l[i] = l[i + 1]; mov++; foto(`El ${l[i]} pasa de la posición ${i + 1} a la ${i}.`, i, i + 1); }
  l[lista.length - 1] = '·';
  foto(`Quedan ${lista.length - 1} datos, y la última casilla está libre. ${mov ? `Costó ${plural(mov)}.` : 'Era el último: no hubo que mover nada.'}`);
  return laminas;
}

/* 11.4 · Cuándo encoger: a la mitad o a la cuarta parte */
export type Regla = 'mitad' | 'cuarta';
/** Sube a cinco, y después quita y agrega sin parar alrededor del límite */
export const VAIVEN = [1, 1, 1, 1, 1, -1, 1, -1, 1, -1, 1];
export function encoger(regla: Regla, ops: number[] = VAIVEN): { laminas: Lamina[]; copias: number; cantidad: number; capacidad: number } {
  let n = 0, c = 1, copias = 0;
  const laminas: Lamina[] = [];
  const foto = (frase: string, e = 'actual') => laminas.push({ html: operacion(`Datos: ${n} · Capacidad: ${c} · Copias: ${copias}`) + celdas(Array.from({ length: c }, (_, i) => ({ t: i < n ? i + 1 : '·', e: i >= n ? 'vacia' : i === n - 1 ? e : '' }))), frase });
  foto('La lista empieza vacía, con una casilla.');
  for (const o of ops) {
    if (o === 1) {
      const llena = n === c;
      if (llena) { copias += n; c *= 2; }
      n++;
      foto(llena ? `Agregar: no cabe. Crece a ${c} y copia ${n - 1}.` : 'Agregar: hay sitio, no copia nada.');
    } else {
      n--;
      const sobra = n > 0 && n === Math.floor(c / (regla === 'mitad' ? 2 : 4));
      if (sobra) { copias += n; c = Math.floor(c / 2); }
      foto(sobra ? `Quitar: quedan ${n}. Encoge a ${c} y copia ${n}.` : `Quitar: quedan ${n}. No encoge todavía.`, '');
    }
  }
  laminas.at(-1)!.frase += ` En total, ${copias} copias.`;
  return { laminas, copias, cantidad: n, capacidad: c };
}

/* 11.5 · Una matriz guardada en una sola fila */
export const enFila = (f: number, c: number, columnas: number) => f * columnas + c;

/* 11.6 · Tres formas de recorrer una matriz */
export type Recorrido = 'filas' | 'columnas' | 'espiral';
export interface Tramo { nombre: string; casillas: [number, number][] }
export function recorrido(tipo: Recorrido, filas: number, columnas: number): Tramo[] {
  const r = (a: number, b: number) => (b >= a ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : []);
  if (tipo === 'filas') return r(0, filas - 1).map((f) => ({ nombre: `Fila ${f}, de izquierda a derecha.`, casillas: r(0, columnas - 1).map((c) => [f, c]) }));
  if (tipo === 'columnas') return r(0, columnas - 1).map((c) => ({ nombre: `Columna ${c}, de arriba abajo.`, casillas: r(0, filas - 1).map((f) => [f, c]) }));
  const t: Tramo[] = [];
  let arriba = 0, abajo = filas - 1, izq = 0, der = columnas - 1;
  while (arriba <= abajo && izq <= der) {
    t.push({ nombre: `Fila ${arriba}, hacia la derecha. El límite de arriba baja a ${arriba + 1}.`, casillas: r(izq, der).map((c) => [arriba, c]) }); arriba++;
    if (arriba <= abajo) t.push({ nombre: `Columna ${der}, hacia abajo. El límite derecho pasa a ${der - 1}.`, casillas: r(arriba, abajo).map((f) => [f, der]) });
    der--;
    if (arriba <= abajo && izq <= der) t.push({ nombre: `Fila ${abajo}, hacia la izquierda. El límite de abajo sube a ${abajo - 1}.`, casillas: r(izq, der).reverse().map((c) => [abajo, c]) });
    if (arriba <= abajo) abajo--;
    if (izq <= der && arriba <= abajo) t.push({ nombre: `Columna ${izq}, hacia arriba. El límite izquierdo pasa a ${izq + 1}.`, casillas: r(arriba, abajo).reverse().map((f) => [f, izq]) });
    izq++;
  }
  return t;
}
export function recorrer(tipo: Recorrido, filas: number, columnas: number): Lamina[] {
  const vistos: number[] = [], valor = (f: number, c: number) => f * columnas + c + 1;
  const dibuja = (ahora: number[]) => `<div class="cuadro">${Array.from({ length: filas }, (_, f) => celdas(Array.from({ length: columnas }, (_, c) => { const v = valor(f, c); return { t: v, e: ahora.includes(v) ? 'actual' : vistos.includes(v) ? 'encontrado' : '' }; }))).join('')}</div><p class="vistos">Recorridos: <b>${vistos.join(' ') || '–'}</b></p>`;
  const laminas: Lamina[] = [{ html: dibuja([]), frase: `Una matriz de ${filas} × ${columnas}: ${filas * columnas} casillas por visitar.` }];
  for (const t of recorrido(tipo, filas, columnas)) { const ahora = t.casillas.map(([f, c]) => valor(f, c)); vistos.push(...ahora); laminas.push({ html: dibuja(ahora), frase: t.nombre }); }
  laminas.push({ html: dibuja([]), frase: `Terminado: ${vistos.length} casillas, cada una visitada una sola vez.` });
  return laminas;
}

/* 11.7 · Rotar con tres inversiones */
export function rotar(lista: number[], lugares: number): Lamina[] {
  const n = lista.length, k = lugares % n, l = [...lista], laminas: Lamina[] = [];
  const foto = (frase: string, a = 0, b = -1, e = 'actual') => laminas.push({ html: celdas(l.map((t, i) => ({ t, e: i >= a && i <= b ? e : '' }))), frase });
  const inv = (a: number, b: number) => { while (a < b) { [l[a], l[b]] = [l[b], l[a]]; a++; b--; } };
  foto(`Hay que mover todo ${lugares} ${lugares === 1 ? 'lugar' : 'lugares'} a la derecha.${lugares >= n ? ` Como hay ${n} elementos, es igual que mover ${k}.` : ''}`);
  if (!k) { laminas.at(-1)!.frase += ' La lista queda igual: no hay nada que hacer.'; return laminas; }
  foto(`Los ${k} últimos tienen que acabar delante.`, n - k, n - 1);
  inv(0, n - 1); foto('Primera inversión: la lista entera. Los dos grupos ya están en su lado, pero cada uno al revés.', 0, n - 1);
  inv(0, k - 1); foto(`Segunda inversión: los ${k} primeros recuperan su orden.`, 0, k - 1);
  inv(k, n - 1); foto('Tercera inversión: el resto recupera su orden.', k, n - 1);
  foto(`Lista rotada ${k} ${k === 1 ? 'lugar' : 'lugares'}, sin crear otra.`, 0, n - 1, 'encontrado');
  return laminas;
}
