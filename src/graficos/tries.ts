// Gráficos de la sección 28: tries. Cada nodo se identifica por el camino de letras que lleva hasta él.
import { arbol, fila, operacion, recorre, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

interface Tr { hijos: Map<string, Tr>; fin: boolean; camino: string }
const nuevo = (camino = ''): Tr => ({ hijos: new Map(), fin: false, camino });
export const PALABRAS = ['casa', 'caso', 'cama', 'sol', 'sola', 'sal'];
const mete = (t: Tr, p: string): string[] => { const nuevos: string[] = []; for (const c of p) { if (!t.hijos.has(c)) { t.hijos.set(c, nuevo(t.camino + c)); nuevos.push(t.camino + c); } t = t.hijos.get(c)!; } t.fin = true; return nuevos; };
export const hazTrie = (ps: string[]) => { const t = nuevo(); ps.forEach((p) => mete(t, p)); return t; };
const aT = (t: Tr): T => ({ v: t.camino.at(-1) ?? '·', id: t.camino || 'raiz', h: [...t.hijos.keys()].sort().map((c) => aT(t.hijos.get(c)!)) });
const fines = (t: Tr): string[] => [...(t.fin ? [t.camino] : []), ...[...t.hijos.keys()].sort().flatMap((c) => fines(t.hijos.get(c)!))];
const caminos = (p: string) => ['raiz', ...[...p].map((_, i) => p.slice(0, i + 1))];
const pinta = (t: Tr, e: (id: string) => Estado, marca?: (id: string) => string, alto = 300) => { const f = fines(t); return arbol(aT(t), { e: (v) => e(String(v)) || (f.includes(String(v)) ? 'celeste' : ''), marca: marca && ((v) => marca(String(v))), alto, paso: 58, lado: true }); };
const lista = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}` : xs.join(''));

export function construye(ps = PALABRAS): { laminas: Lamina[]; nodos: number } {
  const t = nuevo(); let nodos = 0; const l: Lamina[] = [];
  for (const p of ps) { const ns = mete(t, p); nodos += ns.length; l.push({ html: operacion(`insertar ${p}`) + pinta(t, (id) => (ns.includes(id) ? 'actual' : caminos(p).slice(1).includes(id) ? 'aviso' : '')), frase: ns.length === p.length ? `«${p}» no comparte nada: ${ns.length} nodos nuevos.` : ns.length ? `«${p}» aprovecha «${p.slice(0, p.length - ns.length)}», que ya estaba. ${ns.length === 1 ? 'Un nodo nuevo' : `${ns.length} nodos nuevos`}.` : `«${p}» ya estaba como camino. Solo se marca su final.` }); }
  l.push({ html: pinta(t, () => ''), frase: `En azul, los finales de palabra. ${ps.join('').length} letras en ${nodos} nodos, sin contar la raíz.` }); return { laminas: l, nodos };
}
export function buscar(p: string): { laminas: Lamina[]; esta: boolean } {
  const t = hazTrie(PALABRAS), l: Lamina[] = [], foto = (k: number, frase: string, e: Estado = 'actual') => l.push({ html: operacion(`buscar ${p}`) + pinta(t, (id) => { const i = caminos(p).indexOf(id); return i === k ? e : i >= 0 && i < k ? 'aviso' : ''; }), frase }); let n = t; foto(0, `Buscamos «${p}», letra a letra. Se empieza en la raíz.`);
  for (let i = 0; i < p.length; i++) { const h = n.hijos.get(p[i]); if (!h) { foto(i, `De aquí no sale ninguna «${p[i]}». «${p}» no está, y no hay ninguna palabra que empiece así.`, 'otro'); return { laminas: l, esta: false }; } n = h; if (i < p.length - 1) foto(i + 1, `Hay una «${p[i]}»: bajamos.`); }
  foto(p.length, n.fin ? `Se acabaron las letras y es un final de palabra: «${p}» está.` : `Se acabaron las letras, pero aquí no termina ninguna palabra. «${p}» es solo un prefijo.`, n.fin ? 'encontrado' : 'otro'); return { laminas: l, esta: n.fin };
}
export function prefijo(p: string): { laminas: Lamina[]; cuantas: number } {
  const t = hazTrie(PALABRAS), c = (id: string) => (id === 'raiz' ? PALABRAS.length : PALABRAS.filter((x) => x.startsWith(id)).length), l: Lamina[] = [{ html: operacion(`empiezan por ${p}`) + pinta(t, () => '', (id) => String(c(id))), frase: 'Cada nodo apunta cuántas palabras pasan por él.' }]; let n: Tr | undefined = t;
  for (let i = 0; i < p.length; i++) { const m: Tr | undefined = n.hijos.get(p[i]); if (!m) { const aqui = n.camino || 'raiz'; l.push({ html: operacion(`empiezan por ${p}`) + pinta(t, (id) => (id === aqui ? 'otro' : ''), (id) => String(c(id))), frase: `No hay «${p[i]}» desde aquí: 0 palabras.` }); return { laminas: l, cuantas: 0 }; } n = m; l.push({ html: operacion(`empiezan por ${p}`) + pinta(t, (id) => (id === n!.camino ? 'actual' : caminos(p).slice(0, i + 1).includes(id) ? 'aviso' : ''), (id) => String(c(id))), frase: i === p.length - 1 ? `Hemos llegado a «${p}». Su número es la respuesta: ${c(p)}.` : `Bajamos por la «${p[i]}».` }); }
  return { laminas: l, cuantas: c(p) };
}
export function completar(p = 'ca'): { laminas: Lamina[]; salen: string[] } {
  const t = hazTrie(PALABRAS); let n = t; for (const c of p) n = n.hijos.get(c)!; const salen: string[] = [], l: Lamina[] = [{ html: operacion(`completar ${p}`) + pinta(t, (id) => (id === p ? 'actual' : caminos(p).includes(id) ? 'aviso' : '')) + fila('sugerencias', []), frase: `Primero se baja hasta «${p}». Todo lo que cuelga de ahí empieza por «${p}».` }];
  const ve = (x: Tr) => { if (x.fin) salen.push(x.camino); if (x !== n) l.push({ html: operacion(`completar ${p}`) + pinta(t, (id) => (id === x.camino ? 'actual' : caminos(x.camino).includes(id) ? 'aviso' : '')) + fila('sugerencias', salen), frase: x.fin ? `«${x.camino}» es un final: se apunta.` : `«${x.camino}» no termina ninguna palabra. Seguimos bajando.` }); for (const c of [...x.hijos.keys()].sort()) ve(x.hijos.get(c)!); }; ve(n); l.push({ ...l.at(-1)!, frase: `Salen ${lista(salen)}, por orden alfabético, porque los hijos se visitan en orden.` }); return { laminas: l, salen };
}
export function borrar(p: string): { laminas: Lamina[]; quedan: string[]; quitados: number } {
  const t = hazTrie(PALABRAS), l: Lamina[] = [], cam: Tr[] = [t]; for (const c of p) cam.push(cam.at(-1)!.hijos.get(c)!); const foto = (id: string, frase: string, e: Estado = 'actual') => l.push({ html: operacion(`borrar ${p}`) + pinta(t, (x) => (x === id ? e : caminos(p).includes(x) && x !== 'raiz' ? 'aviso' : '')), frase });
  foto(p, `Bajamos hasta el final de «${p}».`); cam.at(-1)!.fin = false; foto(p, 'Le quitamos la marca de final. La palabra ya no está.'); let quitados = 0;
  for (let i = p.length; i > 0; i--) { const n = cam[i]; if (n.hijos.size) { foto(n.camino, `De la «${p[i - 1]}» cuelgan otras palabras: se queda.`, 'encontrado'); break; } if (n.fin) { foto(n.camino, `«${n.camino}» es otra palabra: se queda.`, 'encontrado'); break; } foto(n.camino, `Esta «${p[i - 1]}» no tiene hijos ni termina nada: se puede quitar.`, 'otro'); cam[i - 1].hijos.delete(p[i - 1]); quitados++; }
  l.push({ html: pinta(t, () => ''), frase: `${quitados ? `Se ${quitados === 1 ? 'ha' : 'han'} quitado ${quitados} ${quitados === 1 ? 'nodo' : 'nodos'}` : 'No se ha quitado ningún nodo'}. Las demás palabras siguen igual.` }); return { laminas: l, quedan: fines(t), quitados };
}
export const comprime = (t: Tr, desde = ''): T => { let n = t; if (desde || t.camino) while (n.hijos.size === 1 && !n.fin) n = [...n.hijos.values()][0]; return { v: n.camino.slice(desde.length) || '·', id: n.camino || 'raiz', h: [...n.hijos.keys()].sort().map((c) => comprime(n.hijos.get(c)!, n.camino)) }; };
const cuenta = (t: T) => { let k = -1; recorre(t, () => { k++; }); return k; };
export function comprimido(): { laminas: Lamina[]; antes: number; despues: number } {
  const ps = ['casa', 'casados', 'camino', 'sol', 'soldado'], t = hazTrie(ps), c = comprime(t), solo = (id: string) => { let n = t; for (const x of id === 'raiz' ? '' : id) n = n.hijos.get(x)!; return n.hijos.size === 1 && !n.fin && id !== 'raiz'; }, f = fines(t), antes = cuenta(aT(t)), despues = cuenta(c), e = (v: string | number): Estado => (f.includes(String(v)) ? 'celeste' : '');
  return { laminas: [{ html: arbol(aT(t), { e, alto: 380, paso: 46 }), frase: `Cinco palabras en un trie normal: ${antes} nodos.` }, { html: arbol(aT(t), { e: (v) => (solo(String(v)) ? 'aviso' : e(v)), alto: 380, paso: 46 }), frase: 'Los amarillos tienen un solo hijo y no terminan palabra. No deciden nada.' }, { html: arbol(c, { e, alto: 330, paso: 80 }), frase: `Cada uno se une con su hijo: quedan ${despues} nodos con trozos de texto.` }], antes, despues };
}
export const tries: Record<string, Dibujo> = {
  'trie-construir': { nombre: 'Un trie, palabra a palabra', hace: () => construye().laminas },
  'trie-buscar': { nombre: 'Buscar en un trie', etiqueta: 'Buscar', opciones: ['caso', 'cas', 'cal'], hace: (o) => buscar(o).laminas },
  'trie-prefijo': { nombre: 'Contar por prefijo', etiqueta: 'Prefijo', opciones: ['ca', 'so', 'mi'], hace: (o) => prefijo(o).laminas },
  'trie-completar': { nombre: 'Autocompletar', hace: () => completar().laminas },
  'trie-borrar': { nombre: 'Borrar una palabra', etiqueta: 'Borrar', opciones: ['cama', 'sola', 'sol'], hace: (o) => borrar(o).laminas },
  'trie-comprimido': { nombre: 'Comprimir un trie', hace: () => comprimido().laminas },
};
