// Gráficos y cálculos de la sección 3, Las matemáticas que necesitas. Se prueban en pruebas/mates.test.ts.
import { AMARILLO, CELESTE, FUCSIA, LIMA, VIOLETA, svg, type Lamina } from './base.ts';

export const miles = (x: number) => String(x).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const operacion = (t: string) => `<p class="operacion">${t}</p>`;
/** Lee un entero entre dos límites, o null si no vale */
export const entero = (t: string, min: number, max: number) => (/^\d{1,9}$/.test(t.trim()) && Number(t) >= min && Number(t) <= max ? Number(t) : null);

/* 3.1 · Potencias y logaritmos */
export function mitades(n: number): Lamina[] {
  const filas = [n];
  while (filas.at(-1)! > 1) filas.push(Math.floor(filas.at(-1)! / 2));
  return filas.map((x, i) => ({
    html: `<div class="barras">${filas.slice(0, i + 1).map((y, j) => `<div><b>${miles(y)}</b><i data-e="${j === i ? 'actual' : ''}" style="width:${Math.max((y / n) * 100, 1)}%"></i></div>`).join('')}</div>`,
    frase: i === 0 ? `Empezamos con ${miles(n)}. ¿Cuántas veces se puede partir por la mitad hasta llegar a 1?`
      : x === 1 ? `Llegamos a 1 en ${i} ${i === 1 ? 'división' : 'divisiones'}. El logaritmo en base 2 de ${miles(n)} es ${String(Math.round(Math.log2(n) * 100) / 100).replace('.', ',')}; sin los decimales, ${i}.`
      : `Mitad número ${i}: quedan ${miles(x)}.${filas[i - 1] % 2 ? ' Lo que sobra al dividir se descarta.' : ''}`,
  }));
}
/** Altura de una curva con un centímetro por unidad */
export function altura(cm: number): string {
  if (cm < 100) return `${String(Math.round(cm * 10) / 10).replace('.', ',')} cm`;
  if (cm < 100_000) return `${miles(Math.round(cm / 100))} m`;
  return `${miles(Math.round(cm / 100_000))} km`;
}

/* 3.2 · 1 + 2 + … + n como una escalera */
export function escalera(n: number): Lamina[] {
  const cubo = (x: number, y: number, c: string) => `<rect x="${x + .05}" y="${y + .05}" width=".9" height=".9" fill="${c}"/>`;
  const dibujo = (cols: number, doble: boolean) => {
    let s = '';
    for (let i = 0; i < cols; i++) for (let j = 0; j <= n; j++) if (j <= i) s += cubo(i, n - j, i === cols - 1 && !doble ? LIMA : VIOLETA); else if (doble) s += cubo(i, n - j, FUCSIA);
    return svg(`-.2 -.2 ${n + .4} ${n + 1.4}`, s, 'escalera');
  };
  const total = (k: number) => (k * (k + 1)) / 2;
  const laminas = Array.from({ length: n }, (_, i): Lamina => ({ html: dibujo(i + 1, false), frase: i === 0 ? 'Empieza con un cuadrado.' : `Suma una columna de ${i + 1}. Llevas ${total(i + 1)} cuadrados.` }));
  laminas.push({ html: dibujo(n, true), frase: `Pon encima otra escalera igual, girada. Sale un rectángulo de ${n} por ${n + 1}: ${n * (n + 1)} cuadrados.` });
  laminas.push({ html: operacion(`${n} × ${n + 1} ÷ 2 = ${total(n)}`) + dibujo(n, false), frase: `Una escalera es la mitad del rectángulo: ${total(n)}. No hizo falta sumar uno por uno.` });
  return laminas;
}

/* 3.3 · El resto, como un reloj */
export const modulo = (a: number, m: number) => ((a % m) + m) % m;
export function reloj(n: number, m: number): Lamina[] {
  const punto = (i: number) => { const a = (i / m) * 2 * Math.PI - Math.PI / 2; return [Math.cos(a) * 78, Math.sin(a) * 78]; };
  const dibujo = (viva: number) => svg('-105 -105 210 210', `<circle r="78" fill="none" stroke="${VIOLETA}" stroke-width="2"/>` + Array.from({ length: m }, (_, i) => {
    const [x, y] = punto(i), si = i === viva;
    return `<circle cx="${x}" cy="${y}" r="${si ? 19 : 15}" fill="${si ? LIMA : '#1f1433'}" stroke="${si ? LIMA : VIOLETA}" stroke-width="2"/><text x="${x}" y="${y}" font-size="15" fill="${si ? '#060508' : '#fff'}">${i}</text>`;
  }).join(''), 'mapa');
  const vueltas = Math.floor(n / m), resto = n % m;
  const laminas: Lamina[] = [{ html: operacion(`Quedan ${n} pasos`) + dibujo(0), frase: `Un reloj con ${m} posiciones, de 0 a ${m - 1}. Vas a avanzar ${n} pasos desde el 0.` }];
  for (let v = 1; v <= vueltas; v++) laminas.push({ html: operacion(`Quedan ${n - v * m} pasos`) + dibujo(0), frase: `Vuelta ${v}: gastas ${m} pasos y estás otra vez en el 0.` });
  const fin = resto === 0 ? 'No queda ningún paso: terminas en el 0.' : resto === 1 ? 'El paso que queda te lleva al 1.' : `Los ${resto} pasos que quedan te llevan al ${resto}.`;
  laminas.push({ html: operacion(`${n} = ${vueltas} × ${m} + ${resto}`) + dibujo(resto), frase: `${fin} La división entera es ${vueltas} y el módulo, ${resto}.` });
  return laminas;
}

/* 3.4 · Contar */
export function elecciones(letras: string[], k: number, orden: boolean): string[] {
  const salen: string[] = [];
  const sigue = (hecho: string[], desde: number) => {
    if (hecho.length === k) { salen.push(hecho.join('')); return; }
    letras.forEach((l, i) => { if (orden ? !hecho.includes(l) : i >= desde) sigue([...hecho, l], i + 1); });
  };
  sigue([], 0);
  return salen;
}
export const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
export function cuentaDe(n: number, k: number, orden: boolean): { formula: string; total: number } {
  const factores = Array.from({ length: k }, (_, i) => n - i), p = factores.reduce((a, b) => a * b, 1);
  return orden ? { formula: factores.join(' × '), total: p } : { formula: `${k > 1 ? `(${factores.join(' × ')})` : n} ÷ ${factorial(k)}`, total: p / factorial(k) };
}

/* 3.5 · Probabilidad */
/** De cada 36 tiradas de dos dados, cuántas dan esa suma */
export const formasDe = (suma: number) => 6 - Math.abs(suma - 7);
export function tira(veces: number, azar: () => number = Math.random): number[] {
  const salen = Array<number>(13).fill(0);
  const dado = () => Math.floor(azar() * 6) + 1;
  for (let i = 0; i < veces; i++) salen[dado() + dado()]++;
  return salen;
}
/** Probabilidad de que dos personas o más cumplan años el mismo día */
export const cumple = (personas: number) => { let ninguno = 1; for (let i = 0; i < personas; i++) ninguno *= Math.max(0, 365 - i) / 365; return 1 - ninguno; };

/* 3.6 · Demostrar */
export function impares(n: number): Lamina[] {
  const COL = [LIMA, VIOLETA, FUCSIA, CELESTE, AMARILLO];
  const dibujo = (k: number) => { let s = ''; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += `<rect x="${i + .04}" y="${j + .04}" width=".92" height=".92" fill="${COL[Math.max(i, j) % 5]}"/>`; return svg(`-.1 -.1 ${n + .2} ${n + .2}`, s, 'escalera'); };
  return Array.from({ length: n }, (_, i) => {
    const k = i + 1;
    return { html: operacion(`${Array.from({ length: k }, (_, j) => 2 * j + 1).join(' + ')} = ${k * k}`) + dibujo(k), frase: k === 1 ? 'El primer impar es 1, y 1 es un cuadrado de lado 1. Este es el punto de partida.' : `Para pasar del lado ${k - 1} al ${k}, añade un borde: ${k - 1} + ${k - 1} + 1 = ${2 * k - 1}, justo el impar que toca.${k === n ? ' Y ese paso funciona con cualquier lado.' : ''}` };
  });
}
/** El menor divisor mayor que 1; si es el propio número, es primo */
export function divisor(n: number): number { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; }
export const euler = (n: number) => n * n + n + 41;
