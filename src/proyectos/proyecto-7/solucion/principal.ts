// Laberintos y sudokus: solución.
import { readFileSync } from 'node:fs';

let semilla = 0;
const azar = (tope: number) => (semilla = (semilla * 48271) % 2147483647) % tope;

// @parte laberinto
// Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar
class Laberinto {
  filas: number;
  columnas: number;
  pasa: Set<number>[];
  pasos: string[] = []; // para la animación

  constructor(filas: number, columnas: number) {
    [this.filas, this.columnas] = [filas, columnas];
    this.pasa = Array.from({ length: filas * columnas }, () => new Set<number>());
  }

  // Arriba, derecha, abajo, izquierda: las que caen dentro
  vecinas(i: number): number[] {
    const f = Math.floor(i / this.columnas), c = i % this.columnas, sale: number[] = [];
    if (f > 0) sale.push(i - this.columnas);
    if (c < this.columnas - 1) sale.push(i + 1);
    if (f < this.filas - 1) sale.push(i + this.columnas);
    if (c > 0) sale.push(i - 1);
    return sale;
  }

  abre(a: number, b: number): void {
    this.pasa[a].add(b);
    this.pasa[b].add(a);
    this.pasos.push(`abre ${a} ${b}`);
  }

  dibuja(camino: number[] = []): string {
    const marcadas = new Set(camino), sale = ['+' + '---+'.repeat(this.columnas)];
    for (let f = 0; f < this.filas; f++) {
      const celdas = Array.from({ length: this.columnas }, (_, c) => f * this.columnas + c);
      sale.push('|' + celdas.map((i) => (marcadas.has(i) ? ' o ' : '   ') + (this.pasa[i].has(i + 1) ? ' ' : '|')).join(''));
      sale.push('+' + celdas.map((i) => (this.pasa[i].has(i + this.columnas) ? '   +' : '---+')).join(''));
    }
    return sale.join('\n');
  }
}
// @fin

// @parte dfs
// Cava por donde pueda; si se queda sin salida, retrocede
function conDfs(filas: number, columnas: number): Laberinto {
  const lab = new Laberinto(filas, columnas), vistas = new Set([0]), pila = [0];
  while (pila.length) {
    const i = pila.at(-1)!, libres = lab.vecinas(i).filter((j) => !vistas.has(j));
    if (!libres.length) {
      pila.pop();
      continue;
    }
    const j = libres[azar(libres.length)];
    lab.abre(i, j);
    vistas.add(j);
    pila.push(j);
  }
  return lab;
}
// @fin

// @parte kruskal
// Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan
function conKruskal(filas: number, columnas: number): Laberinto {
  const lab = new Laberinto(filas, columnas), padre = lab.pasa.map((_, i) => i);
  const paredes = padre.flatMap((i) => lab.vecinas(i).filter((j) => j > i).map((j) => [i, j]));
  for (let i = paredes.length - 1; i > 0; i--) {
    const j = azar(i + 1);
    [paredes[i], paredes[j]] = [paredes[j], paredes[i]];
  }
  const jefe = (i: number) => {
    while (padre[i] !== i) i = padre[i] = padre[padre[i]];
    return i;
  };
  for (const [a, b] of paredes) {
    if (jefe(a) === jefe(b)) continue;
    padre[jefe(a)] = jefe(b);
    lab.abre(a, b);
  }
  return lab;
}
// @fin

// @parte bfs
// De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden
function resuelve(lab: Laberinto): { camino: number[]; miradas: number[] } {
  const meta = lab.pasa.length - 1, viene = new Map([[0, -1]]), cola = [0];
  let n = 0;
  while (cola[n] !== meta) { // la cola no se vacía: basta con avanzar por ella
    const i = cola[n++];
    for (const j of lab.vecinas(i)) {
      if (lab.pasa[i].has(j) && !viene.has(j)) {
        viene.set(j, i);
        cola.push(j);
      }
    }
  }
  const camino: number[] = [];
  for (let i = meta; i !== -1; i = viene.get(i)!) camino.unshift(i);
  return { camino, miradas: cola.slice(0, n + 1) };
}
// @fin

const callejones = (lab: Laberinto) => lab.pasa.filter((p) => p.size === 1).length;

// @parte compara
function compara(n: number): string {
  return ([['dfs', conDfs], ['kruskal', conKruskal]] as const).map(([nombre, genera]) => {
    let camino = 0, cierres = 0, mira = 0;
    for (let vez = 0; vez < 20; vez++) {
      const lab = genera(n, n), r = resuelve(lab);
      camino += r.camino.length;
      mira += r.miradas.length;
      cierres += callejones(lab);
    }
    return `${nombre}: camino ${Math.floor(camino / 20)}, callejones ${Math.floor((100 * cierres) / (20 * n * n))}%, mira ${Math.floor(mira / 20)}`;
  }).join('\n');
}
// @fin

// @parte sudoku
const lee = (texto: string) => [...texto].map((x) => Number(x) || 0);

// ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro
function cabe(g: number[], i: number, x: number): boolean {
  const f = Math.floor(i / 9), c = i % 9, f0 = f - (f % 3), c0 = c - (c % 3);
  for (let k = 0; k < 9; k++) {
    if (g[f * 9 + k] === x || g[k * 9 + c] === x || g[(f0 + Math.floor(k / 3)) * 9 + c0 + (k % 3)] === x) return false;
  }
  return true;
}

class Sudoku {
  g: number[];
  puestos = 0;
  pasos: string[] = [];

  constructor(g: number[]) { this.g = g; }

  resuelve(i = 0): boolean {
    while (i < 81 && this.g[i]) i++;
    if (i === 81) return true;
    for (let x = 1; x <= 9; x++) {
      if (!cabe(this.g, i, x)) continue;
      this.g[i] = x;
      this.puestos++;
      if (this.resuelve(i + 1)) return true;
      this.g[i] = 0; // vuelta atrás
    }
    return false;
  }
  // @fin

  opciones(i: number): number[] { return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => cabe(this.g, i, x)); }

  // @parte rapido
  // La casilla vacía con menos opciones, o nada si el tablero está lleno
  masClara(): { i: number; caben: number[] } | undefined {
    let mejor: { i: number; caben: number[] } | undefined;
    this.g.forEach((x, i) => {
      if (x) return;
      const caben = this.opciones(i);
      if (!mejor || caben.length < mejor.caben.length) mejor = { i, caben };
    });
    return mejor;
  }

  rapido(): boolean {
    const casilla = this.masClara();
    if (!casilla) return true;
    for (const x of casilla.caben) { // si no hay ninguna, se vuelve atrás ya
      this.g[casilla.i] = x;
      this.puestos++;
      this.pasos.push(`pon ${casilla.i} ${x}`);
      if (this.rapido()) return true;
      this.g[casilla.i] = 0;
      this.pasos.push(`quita ${casilla.i}`);
    }
    return false;
  }
  // @fin

  // @parte soluciones
  // Cuántas soluciones hay, sin pasar de tope
  cuenta(tope = 2): number {
    const casilla = this.masClara();
    if (!casilla) return 1;
    let hay = 0;
    for (const x of casilla.caben) {
      if (hay >= tope) break;
      this.g[casilla.i] = x;
      hay += this.cuenta(tope - hay);
      this.g[casilla.i] = 0;
    }
    return hay;
  }
  // @fin

  // ¿Hay ya dos números iguales que se ven?
  choca(): boolean {
    return this.g.some((x, i) => x > 0 && !cabe(this.g.with(i, 0), i, x));
  }

  dibuja(): string {
    return this.g.join('').replace(/(...)(...)(...)/g, '$1 $2 $3\n').trimEnd();
  }
}

const GENERA: Record<string, (f: number, c: number) => Laberinto> = { dfs: conDfs, kruskal: conKruskal };
let actual: Laberinto;
const genera = (cual: string, [s, f, c]: string[]) => {
  semilla = Number(s);
  actual = GENERA[cual](Number(f), Number(c));
  return actual.dibuja();
};
const conSudoku = (texto: string, metodo: (s: Sudoku) => boolean) => {
  const s = new Sudoku(lee(texto));
  return s.choca() || !metodo(s) ? 'sin solucion' : `${s.dibuja()}\npuestos ${s.puestos}`;
};
const ordenes: Record<string, (args: string[]) => string> = {
  dfs: (a) => genera('dfs', a),
  kruskal: (a) => genera('kruskal', a),
  datos: () => `pasillos ${actual.pasa.reduce((n, p) => n + p.size, 0) / 2}, callejones ${callejones(actual)}`,
  resuelve() {
    const { camino, miradas } = resuelve(actual);
    return `camino ${camino.length}, mira ${miradas.length}\n${actual.dibuja(camino)}`;
  },
  compara([s, n]) { semilla = Number(s); return compara(Number(n)); },
  sudoku: ([t]) => conSudoku(t, (s) => s.resuelve()),
  rapido: ([t]) => conSudoku(t, (s) => s.rapido()),
  soluciones([t]) {
    const s = new Sudoku(lee(t));
    return s.choca() ? 'ninguna' : ['ninguna', 'una', 'varias'][s.cuenta()];
  },
  graba([cual, ...a]) {
    genera(cual, a);
    const { camino, miradas } = resuelve(actual);
    return [`laberinto ${a[1]} ${a[2]}`, ...actual.pasos, ...miradas.map((i) => `mira ${i}`), `camino ${camino.join(' ')}`].join('\n');
  },
  'graba-sudoku'([t]) {
    const s = new Sudoku(lee(t));
    s.rapido();
    return [`sudoku ${t}`, ...s.pasos].join('\n');
  },
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (orden) console.log(ordenes[orden](args));
}
