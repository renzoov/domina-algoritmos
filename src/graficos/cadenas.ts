// Gráficos de la sección 12: cadenas.
import { celdas, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
const memoria = (xs: { arriba: string | number; v: string; abajo?: string; e?: string }[]) => `<div class="memoria">${xs.map((x) => `<p><small>${x.arriba}</small><b data-e="${x.e ?? ''}">${x.v}</b><span>${x.abajo ?? ''}</span></p>`).join('')}</div>`;
const letras = (t: string, e: (i: number) => string = () => '') => memoria([...t].map((v, i) => ({ arriba: i, v, e: e(i) })));

/* 12.1 · Palíndromo con dos marcadores */
export function palindromo(t: string): Lamina[] {
  const l: Lamina[] = [{ html: letras(t), frase: `«${t}» son ${t.length} casillas, de la 0 a la ${t.length - 1}. ¿Se lee igual al revés?` }];
  let i = 0, j = t.length - 1;
  while (i < j) {
    const igual = t[i] === t[j], [a, b] = [i, j];
    l.push({ html: letras(t, (k) => (k === a || k === b ? (igual ? 'encontrado' : 'actual') : '')), frase: `Posiciones ${i} y ${j}: ${t[i]} y ${t[j]}. ${igual ? 'Son iguales: los dos marcadores se acercan.' : 'Son distintas: no es un palíndromo, y no hace falta mirar más.'}` });
    if (!igual) return l;
    i++; j--;
  }
  l.push({ html: letras(t, () => 'encontrado'), frase: `Los marcadores se ${i === j ? 'encontraron en la letra del medio, que no necesita pareja' : 'cruzaron'}. «${t}» es un palíndromo.` });
  return l;
}

/* 12.2 · Cambiar un texto crea otro */
function inmutable(): Lamina[] {
  const zona = (vars: [string, string][], textos: [string, boolean][]) => `<div class="zonas"><div><h4>Variables</h4><div class="marcos">${vars.map(([v, a]) => `<p><b>${v} → ${a}</b></p>`).join('')}</div></div><div><h4>Textos en memoria</h4><div class="monton">${textos.map(([t, vivo]) => `<span data-e="${vivo ? '' : 'suelto'}">${t}</span>`).join('')}</div></div></div>`;
  return [
    { html: zona([['s', '#1']], [['#1 gato', true]]), frase: 's señala un texto que dice «gato».' },
    { html: zona([['s', '#1'], ['t', '#1']], [['#1 gato', true]]), frase: 't ← s copia la flecha. Los dos señalan el mismo texto, y no pasa nada: nadie puede cambiarlo.' },
    { html: zona([['s', '#1'], ['t', '#1']], [['#1 gato', true], ['#2 pato', true]]), frase: 'Queremos «pato». La primera letra de #1 no se puede tocar: se crea otro texto y se copian las demás letras.' },
    { html: zona([['s', '#2'], ['t', '#1']], [['#1 gato', true], ['#2 pato', true]]), frase: 's pasa a señalar el nuevo. t sigue viendo «gato»: su texto no cambió.' },
    { html: zona([['s', '#2'], ['t', '#2']], [['#1 gato', false], ['#2 pato', true]]), frase: 'Si t también cambia, nadie señala #1. Es basura, y el recolector la quitará.' },
  ];
}

/* 12.3 · Copias al unir con + o con piezas */
export function copias(palabras: string[], piezas: boolean): { laminas: Lamina[]; total: number } {
  let total = 0, texto = ''; const l: Lamina[] = [];
  const foto = (html: string, frase: string) => l.push({ html: operacion(`Letras copiadas: ${total}`) + html, frase });
  foto(celdas([{ t: '·', e: 'vacia' }]), piezas ? 'Empieza con una lista de piezas vacía.' : 'Empieza con un texto vacío.');
  palabras.forEach((p, i) => {
    if (piezas) foto(celdas(palabras.slice(0, i + 1).map((t, k) => ({ t, e: k === i ? 'actual' : '' }))), `Guarda la pieza «${p}». Todavía no copia ninguna letra.`);
    else { const antes = texto.length; texto += p; total += texto.length; foto(celdas([...texto].map((t, k) => ({ t, e: k >= antes ? 'actual' : 'descartado' })), 'finas').replaceAll('data-e="descartado"', 'data-e=""'), antes ? `Crea un texto de ${texto.length} letras: copia otra vez las ${antes} de antes y añade ${p.length}.` : `Copia las ${p.length} letras de «${p}».`); }
  });
  if (piezas) { texto = palabras.join(''); total = texto.length; foto(celdas([...texto].map((t) => ({ t, e: 'encontrado' })), 'finas'), `Al final se unen todas de una vez: ${total} letras, cada una copiada una sola vez.`); }
  else foto(celdas([...texto].map((t) => ({ t, e: 'encontrado' })), 'finas'), `El resultado tiene ${texto.length} letras, pero se copiaron ${total}.`);
  return { laminas: l, total };
}

/* 12.4 · Un carácter en UTF-8 */
export function utf8(c: string): Lamina[] {
  const p = c.codePointAt(0)!, bytes = [...new TextEncoder().encode(c)], n = bytes.length, hex = `U+${p.toString(16).toUpperCase().padStart(4, '0')}`;
  const forma = n === 1 ? ['0xxxxxxx'] : [`${'1'.repeat(n)}0${'x'.repeat(7 - n)}`, ...Array(n - 1).fill('10xxxxxx')];
  const fila = (xs: string[], abajo: string[] = [], e = '') => `<div class="columnas">${xs.map((x, i) => `<span data-e="${e}"><small>${abajo[i] ?? `byte ${i + 1}`}</small>${x}</span>`).join('')}</div>`;
  const bits = p.toString(2);
  return [
    { html: operacion(c), frase: `¿Cómo se guarda «${c}»? La memoria solo tiene bytes.` },
    { html: operacion(hex) + fila([String(p)], ['punto de código']), frase: `Unicode le da un número: ${p}, que se escribe ${hex}.` },
    { html: operacion(`${n} ${n === 1 ? 'byte' : 'bytes'}`) + fila(forma), frase: n === 1 ? 'Es menor que 128: cabe en un byte que empieza por 0, igual que en ASCII.' : `No cabe en 7 bits. UTF-8 usa ${n} bytes: el primero empieza con ${n} unos, y los siguientes, con 10.` },
    { html: operacion(`${p} = ${bits}`) + fila(bytes.map((b) => b.toString(2).padStart(8, '0')), [], 'encontrado'), frase: `Las x se rellenan con el número en binario, de derecha a izquierda.` },
    { html: fila(bytes.map(String), bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0'))), frase: `Resultado: ${n} ${n === 1 ? 'byte' : 'bytes'}. En UTF-16, el de JavaScript, Java y C#, ocupa ${c.length} ${c.length === 1 ? 'unidad' : 'unidades'} de 2 bytes.` },
  ];
}

/* 12.5 · Comparar letra por letra */
export function compara(a: string, b: string): Lamina[] {
  const l: Lamina[] = [], fila = (t: string, i: number, e: string) => letras(t, (k) => (k === i ? e : k < i ? 'encontrado' : ''));
  const foto = (i: number, frase: string, e = 'actual') => l.push({ html: `<div class="dos">${fila(a, i, e)}${fila(b, i, e)}</div>`, frase });
  foto(-1, `¿Cuál va primero, «${a}» o «${b}»?`);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) {
      const [x, y] = [a.charCodeAt(i), b.charCodeAt(i)];
      foto(i, `${a[i]} es ${x} y ${b[i]} es ${y}. Son distintas, y aquí se decide: va primero «${x < y ? a : b}».`); return l;
    }
    foto(i, `Posición ${i}: ${a[i]} y ${b[i]} son iguales. Se sigue.`, 'encontrado');
  }
  foto(Math.min(a.length, b.length), a.length === b.length ? 'Se acabaron las dos: son iguales.' : `«${a.length < b.length ? a : b}» se acabó sin diferencias: el más corto va primero.`, a.length === b.length ? 'encontrado' : 'actual');
  return l;
}

const PALABRAS = ['sol', 'mar', 'luz', 'pan'];
export const cadenas: Record<string, Dibujo> = {
  palindromo: { nombre: 'Comprobar si una palabra se lee igual al revés', etiqueta: 'Palabra', opciones: ['reconocer', 'anilina', 'casaca', 'noon', 'a'], hace: palindromo },
  inmutable: { nombre: 'Cambiar un texto inmutable crea otro', hace: inmutable },
  copias: { nombre: 'Letras copiadas al construir un texto', etiqueta: 'Forma de unir', opciones: ['Con +', 'Con piezas'], hace: (o) => copias(PALABRAS, o === 'Con piezas').laminas },
  utf8: { nombre: 'De un carácter a sus bytes', etiqueta: 'Carácter', opciones: ['ñ', 'a', '€', '👍'], hace: utf8 },
  comparar: { nombre: 'Comparar dos textos letra por letra', etiqueta: 'Textos', opciones: ['casa y casco', 'sol y soldado', 'Zorro y ana', '10 y 9', 'luz y luz'], hace: (o) => compara(...(o.split(' y ') as [string, string])) },
};
