// Gráficos de la sección 29: árboles B y B+. Un nodo se escribe con sus claves separadas por espacios.
import { arbol, hilera, operacion, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

export interface M { k: number[]; h: M[] }
const id = (m: M) => m.k.join(' '), aT = (m: M): T => ({ v: id(m), id: id(m), h: m.h.map(aT) });
const n = (k: number[], ...h: M[]): M => ({ k, h });
const dib = (m: M, e: (v: string) => Estado = () => '', alto = 210) => arbol(aT(m), { e: (v) => e(String(v)), alto, paso: 72, ancho: 88 });
const por = (m: Partial<Record<Estado, string[]>>) => (v: string): Estado => (Object.keys(m) as Estado[]).find((e) => m[e]!.includes(v)) ?? '';
const miles = (x: number) => String(x).replace(/\B(?=(\d{3})+$)/g, ' ');

export function lecturas(o: string): { laminas: Lamina[]; total: number } {
  const cada = o === 'Árbol binario' ? 2 : 200, l: Lamina[] = [], filas: number[] = [1e6]; let q = 1e6; const f = (frase: string) => l.push({ html: operacion(`${filas.length - 1} lecturas`) + `<div class="barras">${filas.slice(-9).map((x) => `<div><b>${miles(x)}</b><i style="width:${Math.max(1, (Math.log(x) / Math.log(1e6)) * 100)}%"></i></div>`).join('')}</div>`, frase });
  f(`Un millón de datos en el disco. ${cada === 2 ? 'Cada nodo separa en 2 partes.' : 'Cada nodo tiene 199 claves y separa en 200 partes.'}`);
  while (q > 1) { q = Math.ceil(q / cada); filas.push(q); f(q > 1 ? `Lectura ${filas.length - 1}: quedan ${miles(q)} ${cada === 2 ? 'candidatos' : 'candidatos como mucho'}.` : `Lectura ${filas.length - 1}: solo queda uno. A 0,1 milisegundos cada una, ${String((filas.length - 1) / 10).replace('.', ',')} milisegundos.`); } return { laminas: l, total: filas.length - 1 };
}
const CHICO: M = n([30, 60], n([10, 20, 25]), n([37, 45]), n([62, 70, 80]));
export function buscar(x: number, m: M = CHICO): { laminas: Lamina[]; esta: boolean } {
  const l: Lamina[] = [{ html: operacion(`buscar ${x}`) + dib(m), frase: 'Nodos con varias claves. Entre cada dos claves hay un camino.' }], vistos: string[] = []; let y: M | undefined = m;
  while (y) { const i: number = y.k.filter((k) => k < x).length, esta = y.k[i] === x, hoja = !y.h.length, a = y.k[i - 1], b = y.k[i], sitio = a === undefined ? `es menor que ${b}` : b === undefined ? `es mayor que ${a}` : `está entre ${a} y ${b}`; l.push({ html: operacion(`buscar ${x}`) + dib(m, por({ [esta ? 'encontrado' : hoja ? 'otro' : 'actual']: [id(y)], aviso: vistos })), frase: esta ? `Ahí está el ${x}, con ${vistos.length + 1} ${vistos.length ? 'nodos leídos' : 'nodo leído'}.` : hoja ? `Es una hoja y no tiene el ${x}. No está.` : `${x} ${sitio}: es el camino ${i + 1} de ${y.h.length}.` }); if (esta) return { laminas: l, esta }; vistos.push(id(y)); y = y.h[i]; } return { laminas: l, esta: false };
}
export function insertar(xs: number[], max = 3): { laminas: Lamina[]; raiz: M } {
  let raiz: M = n([]); const l: Lamina[] = [];
  for (const x of xs) {
    const c = [raiz]; while (c.at(-1)!.h.length) { const y = c.at(-1)!; c.push(y.h[y.k.filter((k) => k < x).length]); } const op = operacion(`insertar ${x}`); let y = c.pop()!; y.k = [...y.k, x].sort((a, b) => a - b);
    const foto = (e: Partial<Record<Estado, string[]>>, frase: string) => l.push({ html: op + dib(raiz, por(e)), frase }); if (y.k.length <= max) { foto({ actual: [id(y)] }, `El ${x} cabe en su hoja.`); continue; } foto({ otro: [id(y)] }, `El ${x} va a esta hoja, y ya son ${y.k.length} claves. El máximo es ${max}.`);
    while (y.k.length > max) { const m = y.k.length >> 1, sube = y.k[m], iz = n(y.k.slice(0, m), ...y.h.slice(0, m + 1)), de = n(y.k.slice(m + 1), ...y.h.slice(m + 1)), p = c.pop(); if (!p) { raiz = n([sube], iz, de); foto({ encontrado: [id(raiz)], actual: [id(iz), id(de)] }, `Se divide en dos, y el ${sube} forma una raíz nueva. El árbol gana un nivel por arriba.`); break; } const i = p.h.indexOf(y); p.h.splice(i, 1, iz, de); p.k.splice(i, 0, sube); foto({ [p.k.length > max ? 'otro' : 'encontrado']: [id(p)], actual: [id(iz), id(de)] }, `Se divide en dos, y el ${sube} sube al padre.${p.k.length > max ? ' Que ahora también se ha pasado.' : ''}`); y = p; }
  }
  return { laminas: l, raiz };
}
export function borrar(o: string): Lamina[] {
  const f = (op: string, m: M, e: Partial<Record<Estado, string[]>>, frase: string): Lamina => ({ html: operacion(op) + dib(m, por(e), 140), frase });
  if (o === 'Sobra sitio') return [f('borrar 20', n([30, 60], n([10, 20]), n([37, 45]), n([62, 70])), { actual: ['10 20'] }, 'El 20 está en una hoja con dos claves. El mínimo aquí es una.'), f('borrar 20', n([30, 60], n([10]), n([37, 45]), n([62, 70])), { encontrado: ['10'] }, 'Se quita, y la hoja sigue teniendo suficientes. Nada más.')];
  if (o === 'Pide prestado') return [f('borrar 10', n([30, 60], n([10]), n([37, 45]), n([62, 70])), { actual: ['10'] }, 'La hoja solo tiene el 10. Si se quita, se queda vacía.'), f('borrar 10', n([30, 60], n([10]), n([37, 45]), n([62, 70])), { otro: ['10'], aviso: ['37 45'], celeste: ['30 60'] }, 'Su hermana de la derecha tiene dos: le sobra una. Pero el 37 no puede pasar directamente, porque el 30 está en medio.'), f('borrar 10', n([37, 60], n([30]), n([45]), n([62, 70])), { encontrado: ['30'], aviso: ['45'], celeste: ['37 60'] }, 'Se pasa girando: el 30 baja del padre a la hoja, y el 37 sube a su lugar.')];
  return [f('borrar 30', n([37, 60], n([30]), n([45]), n([62, 70])), { actual: ['30'] }, 'La hoja del 30 se va a quedar vacía.'), f('borrar 30', n([37, 60], n([30]), n([45]), n([62, 70])), { otro: ['30'], aviso: ['45'] }, 'Su hermana solo tiene una clave: no puede prestar.'), f('borrar 30', n([60], n([37, 45]), n([62, 70])), { encontrado: ['37 45'], celeste: ['60'] }, 'Se fusionan: las dos hojas y el 37 del padre forman un solo nodo.'), f('borrar 30', n([60], n([37, 45]), n([62, 70])), {}, 'El padre ha perdido una clave. Si se quedara sin ninguna, el problema seguiría hacia arriba.')];
}
const HOJAS = [[10, 15], [20, 25], [30, 35], [40, 45]], MAS = n([20, 30, 40], ...HOJAS.map((h) => n(h)));
function bmas(o: string): Lamina[] {
  const cadena = (vis: number[], e: (x: number) => Estado) => hilera(HOJAS.flat(), (i) => (vis.includes(i >> 1) ? e(HOJAS.flat()[i]) : ''), (i) => (i % 2 ? (i < 7 ? '→' : '') : `hoja ${(i >> 1) + 1}`)), f = (e: Partial<Record<Estado, string[]>>, vis: number[], q: (x: number) => Estado, frase: string): Lamina => ({ html: operacion(o.toLowerCase()) + dib(MAS, por(e), 130) + cadena(vis, q), frase });
  if (o === 'Buscar 30') return [f({}, [], () => '', 'Todos los datos están en las hojas. Arriba solo hay copias que sirven de señal.'), f({ actual: ['20 30 40'] }, [], () => '', 'El 30 aparece en la raíz, pero solo como señal. Hay que seguir bajando: 30 o más, por la derecha.'), f({ aviso: ['20 30 40'], encontrado: ['30 35'] }, [2], (x) => (x === 30 ? 'encontrado' : ''), 'En la hoja está el dato de verdad. Siempre se baja hasta el fondo.')];
  return [f({ actual: ['20 30 40'] }, [], () => '', 'Primero se busca el 25, el principio.'), f({ aviso: ['20 30 40'], actual: ['20 25'] }, [1], (x) => (x >= 25 ? 'encontrado' : 'fuera'), 'Está en la hoja 2. A partir de ahí no hace falta volver a subir.'), f({ aviso: ['20 30 40', '20 25'], actual: ['30 35'] }, [1, 2], (x) => (x >= 25 ? 'encontrado' : 'fuera'), 'Las hojas están enlazadas: se pasa a la siguiente. Entran el 30 y el 35.'), f({ aviso: ['20 30 40', '20 25', '30 35'], actual: ['40 45'] }, [1, 2, 3], (x) => (x >= 25 && x <= 40 ? 'encontrado' : 'fuera'), 'Entra el 40. El 45 se pasa: fin. Cuatro nodos leídos, y los datos ya salen en orden.')];
}
export const arbolesb: Record<string, Dibujo> = {
  'disco-lecturas': { nombre: 'Cuántas veces se lee el disco', etiqueta: 'Estructura', opciones: ['Árbol binario', 'Árbol B'], hace: (o) => lecturas(o).laminas },
  'b-buscar': { nombre: 'Buscar en un árbol B', etiqueta: 'Buscar', opciones: ['45', '80', '50'], hace: (o) => buscar(Number(o)).laminas },
  'b-insertar': { nombre: 'Insertar y dividir', etiqueta: 'Llegan', opciones: ['10 20 30 40 50 60 70 80', '50 20 80 10 30 60 90 40 25'], hace: (o) => insertar(o.split(' ').map(Number)).laminas },
  'b-borrar': { nombre: 'Borrar en un árbol B', etiqueta: 'Caso', opciones: ['Sobra sitio', 'Pide prestado', 'Fusiona'], hace: borrar },
  'b-mas': { nombre: 'Un árbol B+', etiqueta: 'Consulta', opciones: ['Buscar 30', 'De 25 a 40'], hace: bmas },
};
