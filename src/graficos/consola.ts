// Láminas de una sesión de consola: cada paso añade una orden y lo que contesta el programa.
import type { Lamina } from './base.ts';

const seguro = (t: string) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
export function sesion(texto: string): Lamina[] {
  const pasos: { orden: string; sale: string[] }[] = [];
  for (const l of texto.split('\n')) if (l.startsWith('> ')) pasos.push({ orden: l.slice(2), sale: [] }); else pasos.at(-1)!.sale.push(l);
  return pasos.map((p, i) => ({
    html: `<div class="consola">${pasos.slice(Math.max(0, i - 7), i + 1).map((x) => [`<span class="orden${x === p ? ' viva' : ''}">&gt; ${seguro(x.orden)}</span>`, ...x.sale.map((s) => `<span${x === p ? ' class="viva"' : ''}>${seguro(s) || ' '}</span>`)].join('')).join('')}</div>`,
    frase: p.sale.length === 0 ? `Escribes «${p.orden}». El programa toma nota y no dice nada.` : p.sale.length === 1 && p.sale[0].length < 60 ? `Escribes «${p.orden}» y contesta «${p.sale[0]}».` : `Escribes «${p.orden}» y contesta con ${p.sale.length === 1 ? 'una línea' : `${p.sale.length} líneas`}.`,
  }));
}
