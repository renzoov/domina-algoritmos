// Gráficos de la sección 8: bits, direcciones, referencias y basura. Se prueban en pruebas/datos.test.ts.
import { LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import { pila } from './memoria.ts';

/** Lo que se lee en un byte al contar hasta n: sin signo y con signo */
export const byte = (n: number) => { const sin = n & 255; return { bits: sin.toString(2).padStart(8, '0'), sin, con: sin > 127 ? sin - 256 : sin }; };

/* Casillas de memoria con su dirección */
const memoria = (xs: { dir: number; v: string | number; n?: string; e?: string }[]) => `<div class="memoria">${xs.map((x) => `<p><small>${x.dir}</small><b data-e="${x.e ?? ''}">${x.v}</b><span>${x.n ?? ''}</span></p>`).join('')}</div>`;
export function punteros(): Lamina[] {
  const m = (edad: number | string, p: number | string, a = '', b = '') => memoria([{ dir: 1000, v: '·' }, { dir: 1004, v: edad, n: 'edad', e: a }, { dir: 1008, v: '·' }, { dir: 1012, v: p, n: 'p', e: b }, { dir: 1016, v: '·' }]);
  return [
    { html: m('·', '·'), frase: 'La memoria es una fila de casillas numeradas. Ese número es la dirección.' },
    { html: m(30, '·', 'actual'), frase: 'edad = 30. El programa elige una casilla libre, la 1004, y guarda ahí el 30.' },
    { html: m(30, 1004, '', 'actual'), frase: 'p = dirección de edad. La casilla de p no guarda el 30: guarda 1004.' },
    { html: m(30, 1004, 'encontrado', 'actual'), frase: 'Para leer lo que señala p, va a la casilla 1004 y encuentra 30.' },
    { html: m(31, 1004, 'actual', 'encontrado'), frase: 'Escribir a través de p cambia la casilla 1004. Ahora edad vale 31, sin haberla nombrado.' },
  ];
}

/* Variables a la izquierda y objetos a la derecha, unidos con flechas */
interface Var { n: string; a: number | string }
const flechas = (vars: Var[], objs: string[], viva = -1) => {
  const alto = Math.max(vars.length, objs.length) * 70 + 10;
  const punta = (i: number) => 40 + i * 70;
  return svg(`0 0 460 ${alto}`, vars.map((v, i) => `<rect x="10" y="${punta(i) - 22}" width="120" height="44" fill="none" stroke="${VIOLETA}" stroke-width="2"/><text x="70" y="${punta(i)}" font-size="18">${typeof v.a === 'number' ? v.n : v.n + ' = ' + v.a}</text>${typeof v.a === 'number' ? `<path d="M130 ${punta(i)}L248 ${punta(v.a)}" stroke="${LIMA}" stroke-width="3" fill="none"/><circle cx="248" cy="${punta(v.a)}" r="7" fill="${LIMA}"/>` : ''}`).join('')
    + objs.map((o, i) => `<rect x="255" y="${punta(i) - 24}" width="195" height="48" fill="${i === viva ? LIMA : '#1d1030'}" stroke="${i === viva ? LIMA : VIOLETA}" stroke-width="2"/><text x="352" y="${punta(i)}" font-size="19" ${i === viva ? 'fill="#0b1200"' : ''}>${o}</text>`).join(''));
};
export function alias(): Lamina[] {
  return [
    { html: flechas([{ n: 'a', a: 0 }], ['[1, 2, 3]'], 0), frase: 'a = [1, 2, 3]. La lista está en un sitio y la variable guarda cómo llegar a ella.' },
    { html: flechas([{ n: 'a', a: 0 }, { n: 'b', a: 0 }], ['[1, 2, 3]']), frase: 'b = a. Se copia la flecha, no la lista. Las dos variables llegan a la misma.' },
    { html: flechas([{ n: 'a', a: 0 }, { n: 'b', a: 0 }], ['[1, 2, 3, 4]'], 0), frase: 'Añades un 4 usando b. Si miras a, también está: solo hay una lista.' },
    { html: flechas([{ n: 'a', a: 0 }, { n: 'b', a: 1 }], ['[1, 2, 3, 4]', '[1, 2, 3, 4]'], 1), frase: 'b = copia de a. Ahora sí: hay dos listas y cada variable llega a la suya.' },
    { html: flechas([{ n: 'a', a: 0 }, { n: 'b', a: 1 }], ['[1, 2, 3, 4]', '[9, 2, 3, 4]'], 1), frase: 'Cambias el primero de b por un 9. La lista de a no se entera.' },
  ];
}
export function pasar(): Lamina[] {
  const n = { n: 'n', a: '5' }, l = { n: 'l', a: 0 }, x = (v: string) => ({ n: 'x', a: v }), m = (a: number) => ({ n: 'm', a });
  return [
    { html: flechas([n, l], ['[1, 2]']), frase: 'Tienes un número n y una lista l. Llamas a una función con los dos.' },
    { html: flechas([n, l, x('5'), m(0)], ['[1, 2]']), frase: 'La función recibe copias: x tiene su propio 5, y m tiene su propia flecha hacia la misma lista.' },
    { html: flechas([n, l, x('6'), m(0)], ['[1, 2]']), frase: 'x = 6. Cambia solo la copia: n sigue valiendo 5.' },
    { html: flechas([n, l, x('6'), m(0)], ['[1, 2, 7]'], 0), frase: 'La función añade un 7 a m. La lista es la misma, así que l también lo ve.' },
    { html: flechas([n, l, x('6'), m(1)], ['[1, 2, 7]', '[0]'], 1), frase: 'm = [0]. Ahora m apunta a otra lista. La flecha de l no se mueve.' },
    { html: flechas([n, l], ['[1, 2, 7]']), frase: 'La función termina. n no cambió, y l conserva el 7.' },
  ];
}
export function pilaYMonton(): Lamina[] {
  const m = (marcos: { t: string; d: string }[], objetos: string[], suelto = -1) => `<div class="zonas"><div><h4>Pila</h4>${pila(marcos.map((x, i) => ({ ...x, e: i === marcos.length - 1 ? 'actual' : '' })))}</div><div><h4>Montón</h4><div class="monton">${objetos.map((o, i) => `<span data-e="${i === suelto ? 'suelto' : ''}">${o}</span>`).join('') || '<em>vacío</em>'}</div></div></div>`;
  return [
    { html: m([{ t: 'principal()', d: 'n = 3' }], []), frase: 'n es un número pequeño: cabe en la caja de la función, en la pila.' },
    { html: m([{ t: 'principal()', d: 'n = 3' }, { t: 'crear(3)', d: 'lista → A' }], ['A: [0, 0, 0]']), frase: 'crear pide sitio para una lista. La lista va al montón; en la pila queda la flecha.' },
    { html: m([{ t: 'principal()', d: 'n = 3 · datos → A' }], ['A: [0, 0, 0]']), frase: 'crear termina y su caja desaparece. La lista sobrevive: principal recibió la flecha.' },
    { html: m([{ t: 'principal()', d: 'n = 3 · datos → nada' }], ['A: [0, 0, 0]'], 0), frase: 'principal suelta la flecha. Nadie llega ya a la lista, pero sigue ocupando sitio.' },
    { html: m([{ t: 'principal()', d: 'n = 3 · datos → nada' }], []), frase: 'Alguien tiene que liberarla: el recolector de basura, el propio lenguaje o tú.' },
  ];
}
/** Los objetos a los que se llega desde la raíz, por orden de visita */
export function alcanzables(red: Record<string, string[]>, raiz: string): string[] { const v = [raiz], p = [raiz]; while (p.length) for (const y of red[p.pop()!] ?? []) if (!v.includes(y)) { v.push(y); p.push(y); } return v; }
export const OBJETOS: Record<string, string[]> = { raíz: ['A', 'B'], A: ['C'], B: [], C: [], D: ['E'], E: ['D'] };
export function basura(): Lamina[] {
  const P: Record<string, [number, number]> = { raíz: [50, 90], A: [160, 45], B: [160, 135], C: [270, 45], D: [380, 45], E: [380, 135] };
  const dibuja = (marcados: string[], quedan = Object.keys(P)) => svg('0 0 430 180', quedan.flatMap((a) => OBJETOS[a].filter((b) => quedan.includes(b)).map((b) => { const [x, y] = P[a], [u, v] = P[b], d = Math.hypot(u - x, v - y), c = a === 'D' ? 9 : a === 'E' ? -9 : 0; return `<path d="M${x + c} ${y}L${u - ((u - x) / d) * 26 + c} ${v - ((v - y) / d) * 26}" stroke="#8a83a0" stroke-width="3"/><circle cx="${u - ((u - x) / d) * 28 + c}" cy="${v - ((v - y) / d) * 28}" r="5" fill="#c9c2dc"/>`; })).join('')
    + quedan.map((n) => { const si = marcados.includes(n); return `<circle cx="${P[n][0]}" cy="${P[n][1]}" r="24" fill="${si ? LIMA : '#1d1030'}" stroke="${si ? LIMA : VIOLETA}" stroke-width="2"/><text x="${P[n][0]}" y="${P[n][1]}" font-size="${n === 'raíz' ? 14 : 18}" ${si ? 'fill="#0b1200"' : ''}>${n}</text>`; }).join(''));
  const todos = alcanzables(OBJETOS, 'raíz');
  return [
    { html: dibuja([]), frase: 'La raíz son las variables que tu programa todavía usa. Cada flecha es una referencia.' },
    { html: dibuja(['raíz']), frase: 'Marcar: el recolector empieza en la raíz.' },
    { html: dibuja(['raíz', 'A', 'B']), frase: 'Sigue las flechas: marca A y B.' },
    { html: dibuja(todos), frase: 'Desde A llega a C. No quedan más flechas por seguir.' },
    { html: dibuja(todos, todos), frase: 'Barrer: D y E no tienen marca. Se apuntan entre sí, pero nadie llega a ellos. Se borran los dos.' },
  ];
}
