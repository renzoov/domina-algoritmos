// Comparador de textos como el de Git: solución.
import { readFileSync, writeFileSync } from 'node:fs';

type Paso = [que: '=' | '-' | '+', linea: string];

// @parte comun
// t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final
function tabla(a: string[], b: string[]): number[][] {
  const t = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  }
  return t;
}

function comun(a: string[], b: string[]): string[] {
  const t = tabla(a, b), sale: string[] = [];
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) {
      sale.push(a[i++]);
      j++;
    } else if (t[i + 1][j] >= t[i][j + 1]) i++;
    else j++;
  }
  return sale;
}
// @fin

// @parte myers
// ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?
const baja = (v: number[], k: number, d: number, o: number) => k === -d || (k !== d && v[k - 1 + o] < v[k + 1 + o]);

// El guion más corto: lista de ['=' | '-' | '+', línea]. Y cuántos pasos dio
function myers(a: string[], b: string[]): { guion: Paso[]; pasos: number } {
  const n = a.length, m = b.length, o = n + m + 1; // la diagonal k se guarda en la casilla k + o
  const v: number[] = Array(2 * o + 1).fill(0), fotos: number[][] = [];
  let pasos = 0;
  for (let d = 0; ; d++) {
    fotos.push(v.slice(o - d - 1, o + d + 2)); // hasta dónde se llegaba con d - 1 cambios
    for (let k = -d; k <= d; k += 2) {
      let x = baja(v, k, d, o) ? v[k + 1 + o] : v[k - 1 + o] + 1;
      for (; x < n && x - k < m && a[x] === b[x - k]; x++) pasos++; // las líneas iguales salen gratis
      v[k + o] = x;
      pasos++;
      if (x >= n && x - k >= m) return { guion: vuelve(a, b, fotos), pasos };
    }
  }
}

// Del final al principio, deshaciendo cada paso con las fotos
function vuelve(a: string[], b: string[], fotos: number[][]): Paso[] {
  const sale: Paso[] = [];
  let x = a.length, y = b.length;
  for (let d = fotos.length - 1; d >= 0; d--) {
    const v = fotos[d], k = x - y, antes = baja(v, k, d, d + 1) ? k + 1 : k - 1;
    const px = v[antes + d + 1], py = px - antes;
    while (x > px && y > py && x > 0 && y > 0) {
      sale.push(['=', a[--x]]);
      y--;
    }
    if (d > 0) {
      sale.push(x === px ? ['+', b[py]] : ['-', a[px]]);
      [x, y] = [px, py];
    }
  }
  return sale.reverse();
}
// @fin

// @parte diff
interface Trozo { va: number; na: number; vb: number; nb: number; renglones: string[] }

// Parte el guion en trozos con cambios
function trozos(guion: Paso[], contexto: number): Trozo[] {
  const grupos: [number, number][] = [];
  guion.forEach(([que], i) => {
    if (que === '=') return;
    const ultimo = grupos.at(-1);
    if (ultimo && i - ultimo[1] <= 2 * contexto + 1) ultimo[1] = i; // dos cambios cercanos comparten trozo
    else grupos.push([i, i]);
  });
  return grupos.map(([primero, ultimo]) => {
    const desde = Math.max(0, primero - contexto), antes = guion.slice(0, desde), dentro = guion.slice(desde, ultimo + contexto + 1);
    const cuenta = (ys: Paso[], fuera: string) => ys.filter(([que]) => que !== fuera).length;
    const na = cuenta(dentro, '+'), nb = cuenta(dentro, '-');
    return { va: cuenta(antes, '+') + (na ? 1 : 0), na, vb: cuenta(antes, '-') + (nb ? 1 : 0), nb, renglones: dentro.map(([que, linea]) => (que === '=' ? ' ' : que) + linea) };
  });
}

const escribeDiff = (ts: Trozo[]) => (ts.length
  ? ['--- viejo', '+++ nuevo', ...ts.flatMap((t) => [`@@ -${t.va},${t.na} +${t.vb},${t.nb} @@`, ...t.renglones])].join('\n')
  : 'sin cambios');
// @fin

// @parte palabras
function palabras(vieja: string, nueva: string): string {
  const parte = (x: string) => x.split(' ').filter(Boolean), grupos: [string, string[]][] = [];
  for (const [que, palabra] of myers(parte(vieja), parte(nueva)).guion) {
    if (grupos.at(-1)?.[0] === que) grupos.at(-1)![1].push(palabra); // palabras seguidas del mismo tipo, juntas
    else grupos.push([que, [palabra]]);
  }
  return grupos.map(([que, ps]) => (que === '=' ? ps.join(' ') : que === '-' ? `[-${ps.join(' ')}-]` : `{+${ps.join(' ')}+}`)).join(' ');
}
// @fin

// @parte aplica
function leeParche(lineas: string[]): Trozo[] {
  const ts: Trozo[] = [];
  for (const linea of lineas) {
    const cabeza = linea.match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/)?.slice(1).map(Number);
    if (cabeza) ts.push({ va: cabeza[0], na: cabeza[1], vb: cabeza[2], nb: cabeza[3], renglones: [] });
    else ts.at(-1)?.renglones.push(linea); // las dos primeras líneas son los nombres
  }
  return ts;
}

const alReves = (ts: Trozo[]): Trozo[] => ts.map((t) => ({
  va: t.vb, na: t.nb, vb: t.va, nb: t.na,
  renglones: t.renglones.map((r) => (r[0] === '-' ? '+' : r[0] === '+' ? '-' : ' ') + r.slice(1)),
}));

// Las líneas nuevas y los avisos. Si un trozo no encaja, sin líneas y con el motivo
function aplica(lineas: string[], ts: Trozo[]): { sale?: string[]; avisos: string[] } {
  const sale: string[] = [], avisos: string[] = [];
  let usadas = 0, movido = 0;
  for (const [i, t] of ts.entries()) {
    const busca = t.renglones.filter((r) => r[0] !== '+').map((r) => r.slice(1)), espera = t.va - (t.na ? 1 : 0) + movido;
    const encaja = (p: number) => p >= usadas && p + t.na <= lineas.length && busca.every((linea, k) => lineas[p + k] === linea);
    let lejos = 0;
    while (lejos <= lineas.length && !encaja(espera - lejos) && !encaja(espera + lejos)) lejos++;
    if (lejos > lineas.length) return { avisos: [`el trozo ${i + 1} no encaja`] };
    const donde = encaja(espera - lejos) ? espera - lejos : espera + lejos;
    if (lejos) avisos.push(`trozo ${i + 1} movido ${donde - espera}`);
    movido += donde - espera;
    sale.push(...lineas.slice(usadas, donde), ...t.renglones.filter((r) => r[0] !== '-').map((r) => r.slice(1)));
    usadas = donde + t.na;
  }
  return { sale: [...sale, ...lineas.slice(usadas)], avisos };
}
// @fin

const cambios = (guion: Paso[]) => guion.filter(([que]) => que !== '=').length;

// @parte azar
function azar(s: number, n: number): string {
  const dado = (tope: number) => (s = (s * 48271) % 2147483647) % tope;
  const texto = () => Array.from({ length: dado(12) }, () => String(dado(3)));
  const da = (lineas: string[], ts: Trozo[], quiero: string[]) => {
    const { sale, avisos } = aplica(lineas, ts);
    return !avisos.length && sale?.join('\n') === quiero.join('\n');
  };
  for (let vez = 0; vez < n; vez++) {
    const a = texto(), b = texto(), { guion } = myers(a, b), ts = leeParche(escribeDiff(trozos(guion, vez % 4)).split('\n'));
    const bien = {
      minimo: cambios(guion) === a.length + b.length - 2 * comun(a, b).length,
      aplica: da(a, ts, b),
      deshace: da(b, alReves(ts), a),
    };
    for (const [que, vale] of Object.entries(bien)) if (!vale) return `falla ${que}: ${a.join(' ')} | ${b.join(' ')}`;
  }
  return 'bien';
}
// @fin

// @parte compara
function textos(s: number, n: number, c: number): [string[], string[]] {
  const dado = (tope: number) => (s = (s * 48271) % 2147483647) % tope;
  const a = Array.from({ length: n }, () => `linea ${dado(1000)}`), b = [...a];
  for (let i = 0; i < c; i++) b[dado(n)] = `cambio ${i}`;
  return [a, b];
}

function compara(s: number, n: number, c: number, tiempos = false): string {
  const [a, b] = textos(s, n, c), t0 = performance.now();
  tabla(a, b);
  const t1 = performance.now(), { guion, pasos } = myers(a, b), t2 = performance.now();
  return `tabla ${n * n} casillas, myers ${pasos} pasos, ${cambios(guion)} cambios${tiempos ? `\ntabla ${(t1 - t0).toFixed(1)} ms, myers ${(t2 - t1).toFixed(1)} ms` : ''}`;
}
// @fin

const lee = (archivo: string) => readFileSync(archivo, 'utf8').replace(/\r?\n$/, '').split(/\r?\n/);
const escribe = (archivo: string, lineas: string[]) => writeFileSync(archivo, lineas.map((l) => `${l}\n`).join(''));

const viejo: string[] = [], nuevo: string[] = [];
const conParche = ([archivo, parche, destino]: string[], gira: (ts: Trozo[]) => Trozo[]) => {
  const ts = gira(leeParche(lee(parche))), { sale, avisos } = aplica(lee(archivo), ts);
  if (!sale) return avisos.join('\n');
  escribe(destino, sale);
  return [`trozos aplicados: ${ts.length}`, ...avisos].join('\n');
};
const ordenes: Record<string, (args: string[]) => string | void> = {
  viejo: (xs) => void viejo.push(xs.join(' ')),
  nuevo: (xs) => void nuevo.push(xs.join(' ')),
  limpia: () => { viejo.length = nuevo.length = 0; },
  comun: () => { const c = comun(viejo, nuevo); return [c.length, ...c].join('\n'); },
  myers: () => { const { guion } = myers(viejo, nuevo); return `${cambios(guion)} cambios\n${guion.map((p) => p[0]).join('')}`.trim(); },
  diff: ([c]) => escribeDiff(trozos(myers(viejo, nuevo).guion, Number(c))),
  palabras: (xs) => { const [a, b] = xs.join(' ').split('|'); return palabras(a, b); },
  crea([a, b, parche]) {
    const ts = trozos(myers(lee(a), lee(b)).guion, 3);
    escribe(parche, escribeDiff(ts).split('\n'));
    return `trozos: ${ts.length}`;
  },
  aplica: (xs) => conParche(xs, (ts) => ts),
  deshace: (xs) => conParche(xs, alReves),
  iguales: ([a, b]) => (lee(a).join('\n') === lee(b).join('\n') ? 'si' : 'no'),
  compara: ([s, n, c]) => compara(Number(s), Number(n), Number(c)),
  mide: ([s, n, c]) => compara(Number(s), Number(n), Number(c), true),
  azar: ([s, n]) => azar(Number(s), Number(n)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
