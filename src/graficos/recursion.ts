// Gráficos de la sección 9: recursión. Se prueban en pruebas/datos.test.ts.
import { celdas, type Lamina } from './base.ts';
import { pila } from './memoria.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
export function pilaFactorial(n: number): Lamina[] {
  const laminas: Lamina[] = [], marcos: { t: string; d: string }[] = [];
  const foto = (frase: string) => laminas.push({ html: pila(marcos.map((m, i) => ({ ...m, e: i === marcos.length - 1 ? 'actual' : '' }))), frase });
  for (let k = n; k >= 0; k--) {
    marcos.push({ t: `factorial(${k})`, d: k ? `${k} × ¿?` : 'devuelve 1' });
    foto(k ? `factorial(${k}) necesita factorial(${k - 1}). Se queda esperando.` : 'Caso base: factorial(0) es 1. Ya no hay más llamadas.');
  }
  let r = 1;
  for (let k = 1; k <= n; k++) { marcos.pop(); const antes = r; r *= k; marcos.at(-1)!.d = `${k} × ${antes} = ${r}`; foto(`Vuelve un ${antes}. factorial(${k}) calcula ${k} × ${antes} = ${r}${k === n ? '. Terminado.' : ' y lo devuelve.'}`); }
  return laminas;
}
/** Escribe antes y después de la llamada */
export function antesYDespues(n: number): Lamina[] {
  const laminas: Lamina[] = [], marcos: { t: string; d: string }[] = [], salida: number[] = [];
  const foto = (frase: string) => laminas.push({ html: operacion(`Escrito: ${salida.join(' ') || 'nada'}`) + pila(marcos.map((m, i) => ({ ...m, e: i === marcos.length - 1 ? 'actual' : '' }))), frase });
  const va = (k: number) => {
    if (k === 0) { marcos.push({ t: 'cuenta(0)', d: 'caso base' }); foto('cuenta(0) no hace nada: solo termina.'); marcos.pop(); return; }
    marcos.push({ t: `cuenta(${k})`, d: 'escribe y llama' }); salida.push(k); foto(`Al entrar, escribe ${k}. Después llama a cuenta(${k - 1}).`);
    marcos.at(-1)!.d = 'espera'; va(k - 1);
    marcos.at(-1)!.d = 'sigue donde estaba'; salida.push(k); foto(`Vuelve a cuenta(${k}), que sigue donde estaba y escribe ${k} otra vez.${marcos.length === 1 ? ' Fin.' : ''}`); marcos.pop();
  };
  va(n); return laminas;
}
export const fibonacci = (n: number) => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };
/** Nodos del árbol de llamadas de fibonacci(n), con su sitio en el dibujo. Con memoria, lo repetido no se abre */
export interface Nodo { k: number; x: number; y: number; padre: number; repetido: boolean }
export function arbol(n: number, memoria: boolean): Nodo[] {
  const nodos: Nodo[] = [], vistos = new Set<number>(); let hoja = 0;
  const va = (k: number, y: number, padre: number): number => {
    const i = nodos.push({ k, x: 0, y, padre, repetido: vistos.has(k) }) - 1, corta = memoria && vistos.has(k);
    if (k < 2 || corta) nodos[i].x = hoja++;
    else { const a = va(k - 1, y + 1, i), b = va(k - 2, y + 1, i); nodos[i].x = (a + b) / 2; }
    vistos.add(k); return nodos[i].x;
  };
  va(n, 0, -1); return nodos;
}
export function colaContraNormal(n: number): Lamina[] {
  const laminas: Lamina[] = [], filas: string[] = [];
  let ac = 1;
  for (let k = n; k >= 0; k--) {
    filas.push(k ? `${k} × ` : '1');
    laminas.push({ html: `<table><thead><tr><th>Normal: queda algo pendiente</th><th>De cola: nada pendiente</th></tr></thead><tbody><tr><td>${filas.join('')}${k ? `f(${k - 1})` : ''}</td><td>f(${k}, ${ac})</td></tr><tr><td>${n - k + 1} ${n === k ? 'caja' : 'cajas'}</td><td>1 caja, si el lenguaje la reutiliza</td></tr></tbody></table>`, frase: k ? `A la izquierda queda ${k} por multiplicar al volver. A la derecha se multiplica antes de llamar: ${ac} × ${k} = ${ac * k}.` : `La izquierda todavía debe volver y multiplicar. La derecha ya tiene el resultado: ${ac}.` });
    ac *= k || 1;
  }
  return laminas;
}
/* De recursión a iteración: sumar cajas dentro de cajas con una pila propia */
export type Caja = number | Caja[];
export const sumaAnidada = (c: Caja[]): number => c.reduce<number>((t, x) => t + (Array.isArray(x) ? sumaAnidada(x) : x), 0);
const texto = (c: Caja): string => (Array.isArray(c) ? `[${c.map(texto).join(', ')}]` : String(c));
export function conPila(inicio: Caja[]): Lamina[] {
  const p: Caja[] = [inicio], laminas: Lamina[] = []; let total = 0;
  const foto = (frase: string) => laminas.push({ html: operacion(`Total: ${total}`) + (p.length ? pila(p.map((c, i) => ({ t: texto(c), e: i === p.length - 1 ? 'actual' : '' }))) : celdas([{ t: 'vacía', e: 'vacia' }])), frase });
  foto('Pon lo que falta por revisar en una pila tuya.');
  while (p.length) { const x = p.pop()!; if (Array.isArray(x)) { p.push(...x); foto(`Sacas una lista y pones en la pila lo que tiene dentro: ${x.map(texto).join(' y ') || 'nada'}.`); } else { total += x; foto(`Sacas un número: súmalo. Total: ${total}.${p.length ? '' : ' La pila está vacía: terminaste.'}`); } }
  return laminas;
}
