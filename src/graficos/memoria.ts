// Gráficos y cálculos de las secciones 5 (memoria) y 6 (análisis amortizado). Se prueban en pruebas/memoria.test.ts.
import { celdas, type Lamina } from './base.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
/** Pila de llamadas: la última en entrar va arriba */
export const pila = (marcos: { t: string; d?: string; e?: string }[]) => `<div class="marcos">${[...marcos].reverse().map((m) => `<p data-e="${m.e ?? ''}"><b>${m.t}</b>${m.d ? `<span>${m.d}</span>` : ''}</p>`).join('')}</div>`;

/* 5.1 · Casillas de memoria extra */
export const EXTRA = {
  sumar: { nombre: 'Sumar la lista', casillas: (_: number) => 1, costo: 'O(1)', por: 'Una variable para el total, con diez datos o con un millón.' },
  copiar: { nombre: 'Copiar la lista', casillas: (n: number) => n, costo: 'O(n)', por: 'Una casilla nueva por cada elemento.' },
  parejas: { nombre: 'Tabla de todos con todos', casillas: (n: number) => n * n, costo: 'O(n²)', por: 'Una fila y una columna por elemento, como una tabla de distancias entre ciudades.' },
} as const;

/* 5.3 · Tres funciones que se llaman */
export function llamadas(): Lamina[] {
  const P = { t: 'principal()', d: 'precio = 100' }, F = { t: 'precioFinal(100)', d: 'espera el impuesto' }, I = { t: 'impuesto(100)', d: 'calcula 100 × 0,2' };
  const viva = (xs: { t: string; d?: string }[]) => pila(xs.map((x, i) => ({ ...x, e: i === xs.length - 1 ? 'actual' : '' })));
  return [
    { html: viva([P]), frase: 'El programa empieza en principal. Su caja guarda sus variables.' },
    { html: viva([P, { ...F, d: 'precio = 100' }]), frase: 'Llama a precioFinal: aparece otra caja encima. principal se queda esperando.' },
    { html: viva([P, F, I]), frase: 'precioFinal llama a impuesto. Hay tres cajas: este es el momento de más memoria.' },
    { html: viva([P, { ...F, d: 'recibe 20 y calcula 100 + 20' }]), frase: 'impuesto devuelve 20 y su caja desaparece.' },
    { html: viva([{ ...P, d: 'recibe 120' }]), frase: 'precioFinal devuelve 120 y también desaparece. La última en llegar es la primera en irse.' },
  ];
}

/* 5.4 · Sumar muchos tramos de una lista */
export const tramos = (n: number, preguntas: number) => ({ directo: { pasos: n * preguntas, memoria: 1 }, tabla: { pasos: n + preguntas, memoria: n } });
export function acumulados(lista: number[]): Lamina[] {
  const ac: number[] = [], laminas: Lamina[] = [];
  const foto = (frase: string, a = -1, marca: number[] = []) => laminas.push({ html: `<div class="mezcla"><b>Lista</b>${celdas(lista.map((t, i) => ({ t, e: i === a ? 'actual' : '' })))}<b>Tabla</b>${celdas(lista.map((_, i) => ({ t: ac[i] ?? '·', e: ac[i] === undefined ? 'vacia' : marca.includes(i) ? 'encontrado' : i === a ? 'actual' : '' })))}</div>`, frase });
  foto('Prepara una tabla: en cada casilla, la suma de todo lo anterior y ese número.');
  let s = 0;
  lista.forEach((x, i) => { s += x; ac.push(s); foto(i ? `${s - x} + ${x} = ${s}.` : `La primera es ${x}.`, i); });
  const total = lista.slice(2, 5).reduce((a, b) => a + b, 0);
  foto(`¿Cuánto suman las posiciones 2, 3 y 4? Una sola resta: ${ac[4]} − ${ac[1]} = ${total}.`, -1, [1, 4]);
  return laminas;
}

/* 5.5 · Invertir en el lugar */
export function invertir(lista: number[]): Lamina[] {
  const l = [...lista], laminas: Lamina[] = [];
  let i = 0, j = l.length - 1;
  const foto = (frase: string) => laminas.push({ html: celdas(l.map((t, k) => ({ t, e: k === i || k === j ? (i < j ? 'actual' : 'encontrado') : k < i || k > j ? 'encontrado' : '' }))), frase });
  foto('Un marcador en cada extremo. No hace falta otra lista.');
  while (i < j) { [l[i], l[j]] = [l[j], l[i]]; laminas.push({ html: celdas(l.map((t, k) => ({ t, e: k === i || k === j ? 'actual' : k < i || k > j ? 'encontrado' : '' }))), frase: `Intercambia ${l[j]} y ${l[i]}, y acerca los marcadores.` }); i++; j--; }
  foto(i === j ? 'Los marcadores se juntaron. El del medio ya está en su sitio.' : 'Los marcadores se cruzaron: está invertida, con la misma memoria.');
  return laminas;
}

/* 6 · El arreglo dinámico. El costo de añadir es escribir uno, más copiar todos si no caben */
export type Crece = (capacidad: number) => number;
export const doble: Crece = (c) => c * 2;
export const masDiez: Crece = (c) => c + 10;
export function agregar(n: number, crece: Crece, inicial = 1) {
  let capacidad = inicial, copias = 0;
  const costos: number[] = [], capacidades: number[] = [];
  for (let i = 0; i < n; i++) { let c = 1; if (i === capacidad) { capacidad = crece(capacidad); copias += i; c += i; } costos.push(c); capacidades.push(capacidad); }
  return { costos, capacidades, copias, total: n + copias };
}
export function arregloDinamico(n: number): Lamina[] {
  const { costos, capacidades } = agregar(n, doble), laminas: Lamina[] = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += costos[i];
    const crecio = costos[i] > 1;
    laminas.push({ html: operacion(`Costo: ${costos[i]} · Total: ${total}`) + celdas(Array.from({ length: capacidades[i] }, (_, k) => ({ t: k <= i ? k + 1 : '·', e: k === i ? 'actual' : k > i ? 'vacia' : '' })), capacidades[i] > 8 ? 'finas' : ''), frase: crecio ? `No cabe. Se reserva un arreglo de ${capacidades[i]}, se ${i === 1 ? 'copia 1' : `copian ${i}`} y se escribe el ${i + 1}: cuesta ${costos[i]}.` : `Hay sitio: escribir el ${i + 1} cuesta 1.${i === n - 1 ? ` En total, ${total} para ${n} elementos.` : ''}` });
  }
  return laminas;
}
/* 6.3 · Cada elemento paga 3 monedas */
export function banquero(n: number): Lamina[] {
  const { costos, capacidades } = agregar(n, doble), laminas: Lamina[] = [];
  let ahorro = 0;
  for (let i = 0; i < n; i++) {
    const antes = ahorro; ahorro += 3 - costos[i];
    laminas.push({ html: operacion(`Ahorro: ${ahorro} ${ahorro === 1 ? 'moneda' : 'monedas'}`) + `<div class="monedas">${'<i></i>'.repeat(ahorro)}</div>` + celdas(Array.from({ length: capacidades[i] }, (_, k) => ({ t: k <= i ? k + 1 : '·', e: k === i ? 'actual' : k > i ? 'vacia' : '' })), capacidades[i] > 8 ? 'finas' : ''), frase: costos[i] === 1 ? `El ${i + 1} paga 3. Escribirlo gasta 1 y guarda 2.` : `Hay que crecer: el ${i + 1} paga 3, había ${antes} ahorradas y el gasto es ${costos[i]}. Quedan ${ahorro}: nunca falta dinero.` });
  }
  return laminas;
}
/* 6.4 · Pila con «quitar varios» */
export function pilaMultiple(): Lamina[] {
  const ops: [string, number][] = [['apilar', 3], ['quitar', 2], ['apilar', 4], ['quitar', 5], ['apilar', 2], ['quitar', 2]], laminas: Lamina[] = [];
  const p: number[] = []; let puestos = 0, quitados = 0;
  const foto = (frase: string) => laminas.push({ html: operacion(`Puestos: ${puestos} · Quitados: ${quitados}`) + celdas(p.length ? p.map((t, i) => ({ t, e: i === p.length - 1 ? 'actual' : '' })) : [{ t: '·', e: 'vacia' }]), frase });
  foto('Una pila vacía, tumbada: la parte de arriba queda a la derecha.');
  for (const [op, k] of ops) {
    if (op === 'apilar') { for (let i = 0; i < k; i++) p.push(++puestos); foto(`Apilas ${k}, uno a uno: cuesta ${k}.`); }
    else { p.splice(-k); quitados += k; foto(`Quitas ${k} de golpe: cuesta ${k}.${quitados === puestos ? ' Quedó vacía.' : ''}`); }
  }
  laminas.at(-1)!.frase += ` En total se quitaron ${quitados}, los mismos que se pusieron: nadie sale dos veces.`;
  return laminas;
}
/** Bits que cambian al contar de 0 a n en binario */
export const cambiosDelContador = (n: number) => { let t = 0; for (let i = 0; i < n; i++) for (let x = i ^ (i + 1); x; x >>>= 1) t += x & 1; return t; };

/* 7.5 · Ley de Amdahl: mejorar una parte del programa */
export const amdahl = (parte: number, veces: number) => 1 / (1 - parte + parte / veces);
