// Gráficos de la sección 14: pilas.
import { celdas, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
/** Una pila dibujada con la cima arriba. «e» colorea la cima */
const pila = (xs: (string | number)[], e = 'actual') => `<div class="pila" style="margin-top:1rem">${xs.length ? [...xs].reverse().map((t, i) => `<span data-e="${i ? '' : e}">${t}</span>`).join('') : '<span data-e="vacia">vacía</span>'}</div>`;
const dos = (a: string, b: string) => `<div class="zonas"><div>${a}</div><div>${b}</div></div>`;

/* 14.1 · Poner y quitar */
function basica(): Lamina[] {
  const p: number[] = [], l: Lamina[] = [{ html: operacion('La pila') + pila([]), frase: 'Una pila vacía. Solo se puede tocar por arriba.' }];
  for (const [op, v] of [['poner', 7], ['poner', 3], ['poner', 9], ['mirar', 0], ['quitar', 0], ['quitar', 0], ['poner', 5]] as const) {
    if (op === 'poner') { p.push(v); l.push({ html: operacion(`poner(${v})`) + pila(p), frase: `El ${v} queda en la cima${p.length > 1 ? `, encima del ${p.at(-2)}` : ''}.` }); }
    else if (op === 'mirar') l.push({ html: operacion('mirar()') + pila(p, 'encontrado'), frase: `Devuelve ${p.at(-1)} y no quita nada.` });
    else { const x = p.pop(); l.push({ html: operacion('quitar()') + pila(p), frase: `Sale el ${x}, el último que entró. Ahora la cima es ${p.at(-1)}.` }); }
  }
  return l;
}

/* 14.2 · La misma pila con arreglo y con lista */
function porDentro(o: string): Lamina[] {
  const arreglo = o === 'Con arreglo', p: number[] = [];
  const foto = (t: string, frase: string): Lamina => ({ html: operacion(t) + (arreglo ? celdas(Array.from({ length: 4 }, (_, i) => ({ t: p[i] ?? '·', e: i >= p.length ? 'vacia' : i === p.length - 1 ? 'actual' : '' }))) : celdas(p.length ? [...p].reverse().flatMap((v, i) => [...(i ? [{ t: '→', e: 'vacia' }] : []), { t: v, e: i ? '' : 'actual' }]) : [{ t: 'nada', e: 'vacia' }])), frase });
  const l = [foto('vacía', arreglo ? 'Un arreglo con sitio para 4. La cima será el último dato.' : 'La cima será el primer nodo de la lista.')];
  for (const v of [7, 3, 9]) { p.push(v); l.push(foto(`poner(${v})`, arreglo ? `Se escribe en la posición ${p.length - 1}. Nadie se mueve.` : `Un nodo nuevo delante${p.length > 1 ? `, que señala al ${p.at(-2)}` : ''}.`)); }
  p.pop(); l.push(foto('quitar()', arreglo ? 'Sale el de la posición 2. Los demás siguen en su sitio.' : 'El inicio pasa a ser el siguiente nodo, el 3.'));
  return l;
}

/* 14.3 · Paréntesis */
const PAR: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
export function parentesis(t: string): Lamina[] {
  const p: string[] = [], cs = [...t], l: Lamina[] = [];
  const foto = (i: number, frase: string, e = 'actual') => l.push({ html: celdas(cs.map((c, k) => ({ t: c, e: k === i ? e : '' }))) + pila(p, ''), frase });
  foto(-1, 'Se lee de izquierda a derecha. Los que abren van a la pila.');
  for (let i = 0; i < cs.length; i++) {
    const c = cs[i];
    if (!PAR[c]) { p.push(c); foto(i, `${c} abre: se pone en la pila, a la espera de su pareja.`); continue; }
    if (!p.length) { foto(i, `${c} cierra, pero la pila está vacía: nadie lo abrió. Está mal.`); return l; }
    if (p.at(-1) !== PAR[c]) { foto(i, `${c} cierra, pero el último abierto es ${p.at(-1)}. No son pareja: está mal.`); return l; }
    p.pop(); foto(i, `${c} cierra al último abierto, ${PAR[c]}. Se quita de la pila.`, 'encontrado');
  }
  l.push({ html: celdas(cs.map((c) => ({ t: c, e: p.length ? '' : 'encontrado' }))) + pila(p, 'actual'), frase: p.length ? `Se acabó el texto y quedó algo en la pila: ${p.join(' ')} no se cerró. Está mal.` : 'Se acabó el texto y la pila está vacía: está bien.' });
  return l;
}

/* 14.4 · Evaluar en notación posfija */
export function posfija(t: string): Lamina[] {
  const fs = t.split(' '), p: number[] = [], l: Lamina[] = [];
  const foto = (i: number, frase: string) => l.push({ html: celdas(fs.map((c, k) => ({ t: c, e: k === i ? 'actual' : k < i ? 'encontrado' : '' }))) + pila(p, ''), frase });
  foto(-1, 'Los números van a la pila. Un signo usa los dos de arriba.');
  fs.forEach((f, i) => {
    if (/^\d+$/.test(f)) { p.push(Number(f)); foto(i, `${f} es un número: a la pila.`); return; }
    const b = p.pop()!, a = p.pop()!, r = f === '+' ? a + b : f === '−' ? a - b : f === '×' ? a * b : a / b;
    p.push(r); foto(i, `Saca ${b} y después ${a}. ${a} ${f} ${b} = ${r}, que vuelve a la pila.`);
  });
  l.push({ html: operacion(`Resultado: ${p[0]}`) + pila(p, 'encontrado'), frase: `Queda un solo número: ${p[0]}.` });
  return l;
}

/* 14.5 · Deshacer y rehacer */
function deshacer(): Lamina[] {
  const a: string[] = [], b: string[] = [], l: Lamina[] = [];
  let texto = '';
  const foto = (t: string, frase: string) => l.push({ html: operacion(`«${texto}»`) + dos(`<h4>Deshacer</h4>${pila(a, '')}`, `<h4>Rehacer</h4>${pila(b, '')}`), frase: `${t}${frase}` });
  const escribe = (x: string) => { a.push(x); b.length = 0; texto += x; };
  foto('', 'Dos pilas vacías y un texto vacío.');
  escribe('sol'); foto('Escribes «sol». ', 'El cambio va a la pila de deshacer.');
  escribe(' y mar'); foto('Escribes « y mar». ', 'Otro cambio encima.');
  let x = a.pop()!; b.push(x); texto = texto.slice(0, -x.length); foto('Deshacer: ', `se quita «${x}» y el cambio pasa a la otra pila.`);
  x = b.pop()!; a.push(x); texto += x; foto('Rehacer: ', 'el cambio vuelve, y se aplica otra vez.');
  x = a.pop()!; b.push(x); texto = texto.slice(0, -x.length); foto('Deshacer de nuevo. ', 'Hasta aquí, todo es ir y volver.');
  escribe(' y luz'); foto('Escribes « y luz». ', 'Es un camino nuevo: la pila de rehacer se vacía. « y mar» ya no se puede recuperar.');
  return l;
}

/* 14.6 · Simular la pila de llamadas con una propia */
function llamadas(): Lamina[] {
  const m = (xs: [string, string][]) => `<div class="marcos">${[...xs].reverse().map(([a, b]) => `<p><b>${a}</b><span>${b}</span></p>`).join('') || '<p><span>vacía</span></p>'}</div>`;
  return [
    { html: m([['suma(3)', 'espera: 3 + suma(2)']]), frase: 'suma(3) necesita suma(2). Se detiene y guarda qué le falta por hacer.' },
    { html: m([['suma(3)', 'espera: 3 + suma(2)'], ['suma(2)', 'espera: 2 + suma(1)']]), frase: 'suma(2) hace lo mismo. Su caja va encima.' },
    { html: m([['suma(3)', 'espera: 3 + suma(2)'], ['suma(2)', 'espera: 2 + suma(1)'], ['suma(1)', 'espera: 1 + suma(0)'], ['suma(0)', 'devuelve 0']]), frase: 'suma(0) responde sin preguntar. Hay cuatro cajas: es el momento de mayor memoria.' },
    { html: m([['suma(3)', 'espera: 3 + suma(2)'], ['suma(2)', 'espera: 2 + suma(1)'], ['suma(1)', 'recibe 0 y devuelve 1']]), frase: 'Se quita la de arriba. La siguiente recibe la respuesta y termina lo que tenía pendiente.' },
    { html: m([['suma(3)', 'espera: 3 + suma(2)'], ['suma(2)', 'recibe 1 y devuelve 3']]), frase: 'La última en llegar es la primera en irse.' },
    { html: m([['suma(3)', 'recibe 3 y devuelve 6']]), frase: 'suma(3) devuelve 6 y la pila queda vacía.' },
  ];
}

/* 14.7 · Pila de mínimos */
export function minimos(ops: (number | '-')[]): Lamina[] {
  const p: number[] = [], m: number[] = [], l: Lamina[] = [];
  const foto = (t: string, frase: string) => l.push({ html: operacion(t) + dos(`<h4>Datos</h4>${pila(p, '')}`, `<h4>Mínimos</h4>${pila(m, 'encontrado')}`), frase });
  foto('vacía', 'Al lado de cada dato guardaremos el menor de todos los que hay hasta ahí.');
  for (const o of ops) {
    if (o === '-') { const x = p.pop(); m.pop(); foto('quitar()', `Sale el ${x}, y su mínimo con él. ${m.length ? `El menor vuelve a ser ${m.at(-1)}, sin buscar nada.` : 'No queda nada.'}`); }
    else { const antes = m.at(-1); p.push(o); m.push(antes === undefined ? o : Math.min(antes, o)); foto(`poner(${o})`, antes === undefined ? `Es el único: el menor es ${o}.` : o < antes ? `${o} es menor que ${antes}: es el nuevo mínimo.` : `${o} no mejora a ${antes}: el mínimo se repite.`); }
  }
  return l;
}

export const pilas: Record<string, Dibujo> = {
  'pila-basica': { nombre: 'Poner y quitar en una pila', hace: basica },
  'pila-por-dentro': { nombre: 'Una pila por dentro', etiqueta: 'Hecha', opciones: ['Con arreglo', 'Con lista enlazada'], hace: porDentro },
  parentesis: { nombre: 'Comprobar paréntesis con una pila', etiqueta: 'Texto', opciones: ['{[()]}', '([)]', '(()', '())'], hace: parentesis },
  posfija: { nombre: 'Evaluar una expresión posfija', etiqueta: 'Expresión', opciones: ['3 4 2 × +', '8 2 − 3 ÷', '5 1 2 + 4 × + 3 −'], hace: posfija },
  deshacer: { nombre: 'Deshacer y rehacer con dos pilas', hace: deshacer },
  'pila-llamadas': { nombre: 'La pila de llamadas de una función recursiva', hace: llamadas },
  minimos: { nombre: 'Una pila que sabe cuál es su mínimo', hace: () => minimos([5, 7, 3, 3, '-', '-', 9]) },
};
