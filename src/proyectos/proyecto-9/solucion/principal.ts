// Red social: solución.
import { readFileSync } from 'node:fs';

type Grafo = Map<string, Set<string>>;

// @parte red
// Un grafo sin dirección para las amistades y otro dirigido para los seguimientos
class Red {
  de: Grafo = new Map(); // persona -> conjunto de personas
  sigueA: Grafo = new Map();

  persona(a: string): void {
    if (this.de.has(a)) return;
    this.de.set(a, new Set());
    this.sigueA.set(a, new Set());
  }

  amigos(a: string, b: string): void {
    this.persona(a);
    this.persona(b);
    if (a === b) return; // nadie es amigo de sí mismo
    this.de.get(a)!.add(b);
    this.de.get(b)!.add(a);
  }

  fuera(a: string, b: string): boolean {
    this.de.get(b)?.delete(a);
    return this.de.get(a)?.delete(b) ?? false;
  }

  sigue(a: string, b: string): void {
    this.persona(a);
    this.persona(b);
    if (a !== b) this.sigueA.get(a)!.add(b);
  }
}
// @fin

// @parte comunes
// Recorre la lista corta y pregunta en la larga
function comunes(red: Red, a: string, b: string): string[] {
  const [corta, larga] = [red.de.get(a)!, red.de.get(b)!].sort((x, y) => x.size - y.size);
  return [...corta].filter((x) => larga.has(x)).sort();
}
// @fin

// @parte grados
// Las personas de a hasta b por el camino más corto, o nada
function camino(red: Red, a: string, b: string): string[] {
  const viene = new Map<string, string | undefined>([[a, undefined]]), cola = [a];
  for (let i = 0; i < cola.length && !viene.has(b); i++) {
    for (const y of [...red.de.get(cola[i])!].sort()) {
      if (viene.has(y)) continue;
      viene.set(y, cola[i]);
      cola.push(y);
    }
  }
  if (!viene.has(b)) return [];
  const sale: string[] = [];
  for (let x: string | undefined = b; x !== undefined; x = viene.get(x)) sale.unshift(x);
  return sale;
}

// Cuántas personas hay a 0, 1, 2… pasos
function alcance(red: Red, a: string): number[] {
  const vistas = new Set([a]), sale: number[] = [];
  for (let ola = [a]; ola.length;) {
    sale.push(ola.length);
    const otra: string[] = [];
    for (const x of ola) {
      for (const y of red.de.get(x)!) {
        if (vistas.has(y)) continue;
        vistas.add(y);
        otra.push(y);
      }
    }
    ola = otra;
  }
  return sale;
}
// @fin

const porPuntos = (x: [string, number], y: [string, number]) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1);

// @parte sugiere
// Amigos de mis amigos, por cuántas amistades tenemos en común
function sugiere(red: Red, a: string, n: number): [string, number][] {
  const mias = red.de.get(a)!, puntos = new Map<string, number>();
  for (const y of mias) {
    for (const z of red.de.get(y)!) if (z !== a && !mias.has(z)) puntos.set(z, (puntos.get(z) ?? 0) + 1);
  }
  return [...puntos].sort(porPuntos).slice(0, n);
}
// @fin

// @parte grupos
function grupos(red: Red): string[][] {
  const jefe = new Map([...red.de.keys()].map((a) => [a, a]));
  const busca = (a: string) => {
    while (jefe.get(a) !== a) {
      jefe.set(a, jefe.get(jefe.get(a)!)!);
      a = jefe.get(a)!;
    }
    return a;
  };
  for (const [a, suyas] of red.de) for (const b of suyas) jefe.set(busca(a), busca(b));
  const juntos = Map.groupBy([...red.de.keys()].sort(), busca);
  return [...juntos.values()].sort((x, y) => y.length - x.length || (x[0] < y[0] ? -1 : 1));
}
// @fin

// @parte puentes
// Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino
function puentes(red: Red): string[] {
  const entra = new Map<string, number>(), bajo = new Map<string, number>(), sale: string[] = [];
  const baja = (x: string, n: number) => bajo.set(x, Math.min(bajo.get(x)!, n));
  const llega = (x: string) => {
    bajo.set(x, entra.size);
    entra.set(x, entra.size);
    return red.de.get(x)!.values();
  };
  for (const raiz of red.de.keys()) {
    if (entra.has(raiz)) continue;
    const pila: { x: string; padre?: string; quedan: Iterator<string> }[] = [{ x: raiz, quedan: llega(raiz) }];
    while (pila.length) {
      const { x, padre, quedan } = pila.at(-1)!, { value: y, done } = quedan.next();
      if (done) {
        pila.pop();
        if (padre === undefined) continue;
        baja(padre, bajo.get(x)!);
        if (bajo.get(x)! > entra.get(padre)!) sale.push([padre, x].sort().join(' ')); // de x no se sube más allá: es la única unión
      } else if (!entra.has(y)) pila.push({ x: y, padre: x, quedan: llega(y) });
      else if (y !== padre) baja(x, entra.get(y)!);
    }
  }
  return sale.sort();
}
// @fin

// @parte influyentes
// Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas
function pagerank(red: Red, vueltas = 50, salta = 0.15): Map<string, number> {
  const n = red.sigueA.size;
  let puntos = new Map([...red.sigueA.keys()].sort().map((a) => [a, 1 / n]));
  for (let v = 0; v < vueltas; v++) {
    let sueltos = 0; // quien no sigue a nadie, reparte a todas
    for (const [a, p] of puntos) if (!red.sigueA.get(a)!.size) sueltos += p;
    const nuevos = new Map([...puntos.keys()].map((a) => [a, salta / n + ((1 - salta) * sueltos) / n]));
    for (const [a, p] of puntos) {
      const suyas = red.sigueA.get(a)!;
      for (const b of suyas) nuevos.set(b, nuevos.get(b)! + ((1 - salta) * p) / suyas.size);
    }
    puntos = nuevos;
  }
  return puntos;
}

function influyentes(red: Red, n: number): [string, number][] {
  return [...pagerank(red)].map(([a, p]): [string, number] => [a, Math.floor(1000 * p + 0.5)]).sort(porPuntos).slice(0, n);
}
// @fin

let semilla = 0;
const dado = (tope: number) => (semilla = (semilla * 48271) % 2147483647) % tope;

// @parte azar
// Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal
function distancias(red: Red): Record<string, Record<string, number>> {
  const gente = [...red.de.keys()];
  const d = Object.fromEntries(gente.map((a) => [a, Object.fromEntries(gente.map((b) => [b, a === b ? 0 : red.de.get(a)!.has(b) ? 1 : 99]))]));
  for (const k of gente) for (const a of gente) for (const b of gente) d[a][b] = Math.min(d[a][b], d[a][k] + d[k][b]);
  return d;
}

function pruebaAzar(n: number): string {
  for (let vez = 0; vez < n; vez++) {
    const red = new Red(), cuantas = 2 + dado(8);
    for (let i = 0; i < cuantas; i++) red.persona(`p${i}`);
    for (let k = dado(2 * cuantas); k > 0; k--) red.amigos(`p${dado(cuantas)}`, `p${dado(cuantas)}`);
    const d = distancias(red), gente = [...red.de.keys()].sort();
    const amistades = gente.flatMap((a) => [...red.de.get(a)!].sort().filter((b) => a < b).map((b) => [a, b]));
    const bien = {
      grados: gente.every((a) => gente.every((b) => camino(red, a, b).length === (d[a][b] < 99 ? d[a][b] + 1 : 0))),
      alcance: gente.every((a) => alcance(red, a).every((k, x) => k === gente.filter((b) => d[a][b] === x).length)),
      sugiere: gente.every((a) => String(sugiere(red, a, 99).sort()) === String(gente.filter((b) => d[a][b] === 2).map((b) => [b, comunes(red, a, b).length]))),
      grupos: String(grupos(red).map(String).sort()) === String([...new Set(gente.map((a) => String(gente.filter((b) => d[a][b] < 99))))].sort()),
      puentes: String(puentes(red)) === String(amistades.filter(([a, b]) => parte(red, a, b)).map((p) => p.join(' '))),
    };
    for (const [que, vale] of Object.entries(bien)) if (!vale) return `falla ${que}: ${amistades.map((p) => p.join(' ')).join(', ')}`;
  }
  return 'bien';
}

// ¿Hay más grupos si se rompe esta amistad?
function parte(red: Red, a: string, b: string): boolean {
  const antes = grupos(red).length;
  red.fuera(a, b);
  const despues = grupos(red).length;
  red.amigos(a, b);
  return despues > antes;
}
// @fin

// @parte mide
function mide(n: number): string {
  const red = new Red();
  for (let i = 0; i < n; i++) red.persona(`p${i}`);
  for (let k = 0; k < 5 * n; k++) {
    const a = dado(n), b = dado(n);
    red.amigos(`p${a}`, `p${b}`);
    red.sigue(`p${a}`, `p${Math.floor((b * b) / n)}`); // los números bajos salen más: son las famosas
  }
  const hace: Record<string, () => string | number> = {
    grados: () => `${camino(red, 'p0', 'p1').length - 1} pasos`,
    alcance: () => alcance(red, 'p0').join(' '),
    sugiere: () => sugiere(red, 'p0', 1)[0][1],
    grupos: () => grupos(red).length,
    puentes: () => puentes(red).length,
    influyentes: () => influyentes(red, 1)[0][0],
  };
  return Object.entries(hace).map(([nombre, f]) => {
    const t = performance.now(), r = f();
    return `${nombre}: ${r}, ${(performance.now() - t).toFixed(1)} ms`;
  }).join('\n');
}
// @fin

let red = new Red();
const total = (g: Grafo) => [...g.values()].reduce((n, s) => n + s.size, 0);
const NOMBRES: Record<string, number> = { comunes: 2, grados: 2, fuera: 2, de: 1, alcance: 1, sugiere: 1 }; // cuántas personas tienen que existir
const enLineas = (xs: [string, number][]) => xs.map((p) => p.join(' ')).join('\n');
const ordenes: Record<string, (args: string[]) => string | void> = {
  carga([archivo]) {
    red = new Red();
    readFileSync(archivo, 'utf8').split(/\r?\n/).forEach(haz);
    return ordenes.datos([]);
  },
  amigos: ([a, b]) => red.amigos(a, b),
  fuera: ([a, b]) => (red.fuera(a, b) ? 'si' : 'no'),
  sigue: ([a, b]) => red.sigue(a, b),
  de: ([a]) => [...red.de.get(a)!].sort().join(' ') || 'nadie',
  datos: () => `${red.de.size} personas, ${total(red.de) / 2} amistades, ${total(red.sigueA)} seguimientos`,
  comunes: ([a, b]) => comunes(red, a, b).join(' ') || 'ninguna',
  grados([a, b]) {
    const c = camino(red, a, b);
    return c.length ? `${c.length - 1}: ${c.join(' ')}` : 'no estan unidos';
  },
  alcance: ([a]) => alcance(red, a).join(' '),
  sugiere: ([a, n]) => enLineas(sugiere(red, a, Number(n))) || 'nadie',
  grupos: () => grupos(red).map((g) => `${g.length}: ${g.join(' ')}`).join('\n'),
  puentes: () => puentes(red).join('\n') || 'ninguno',
  influyentes: ([n]) => enLineas(influyentes(red, Number(n))),
  azar([s, n]) { semilla = Number(s); return pruebaAzar(Number(n)); },
  mide([s, n]) { semilla = Number(s); return mide(Number(n)); },
};
function haz(linea: string): string | void {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) return;
  const falta = args.slice(0, NOMBRES[orden] ?? 0).find((x) => !red.de.has(x));
  return falta ? `no conozco a ${falta}` : ordenes[orden](args);
}
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const sale = haz(linea);
  if (sale) console.log(sale);
}
