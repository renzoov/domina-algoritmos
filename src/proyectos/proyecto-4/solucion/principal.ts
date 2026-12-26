// Rutas en el mapa de tu ciudad: solución.
import { readFileSync } from 'node:fs';

type Punto = [lat: number, lon: number];
interface Calle { nombre: string; ids: number[]; unSentido: boolean }

// @parte metros
// Metros en línea recta sobre la esfera entre dos puntos
function metros(a: Punto, b: Punto): number {
  const r = (g: number) => (g * Math.PI) / 180;
  const h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
// @fin

// @parte carga
const PARA_COCHES = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'service']);

function leeOsm(texto: string): { puntos: Map<number, Punto>; calles: Calle[] } {
  const puntos = new Map<number, Punto>(), calles: Calle[] = [];
  let ids: number[] = [], marcas = new Map<string, string>();
  const dato = (linea: string, nombre: string) => linea.match(new RegExp(`\\b${nombre}="([^"]*)"`))![1];
  for (const linea of texto.split('\n').map((l) => l.trim())) {
    if (linea.startsWith('<node ')) puntos.set(Number(dato(linea, 'id')), [Number(dato(linea, 'lat')), Number(dato(linea, 'lon'))]);
    else if (linea.startsWith('<way ')) [ids, marcas] = [[], new Map()]; // empieza otra: se olvida la anterior
    else if (linea.startsWith('<nd ')) ids.push(Number(dato(linea, 'ref')));
    else if (linea.startsWith('<tag ')) marcas.set(dato(linea, 'k'), dato(linea, 'v'));
    else if (linea.startsWith('</way>') && PARA_COCHES.has((marcas.get('highway') ?? '').replace(/_link$/, ''))) {
      calles.push({ nombre: marcas.get('name') ?? 'sin nombre', ids, unSentido: marcas.get('oneway') === 'yes' });
    }
  }
  return { puntos, calles };
}
// @fin

// @parte grafo
interface Tramo { a: number; m: number; calle: string }

class Mapa {
  tramos = new Map<number, Tramo[]>(); // cruce -> a dónde se llega
  puntos = new Map<number, Punto>();
  calles: Calle[];

  constructor(puntos: Map<number, Punto>, calles: Calle[]) {
    this.calles = calles;
    for (const { nombre, ids, unSentido } of calles) {
      for (let k = 1; k < ids.length; k++) {
        const a = ids[k - 1], b = ids[k], m = Math.ceil(metros(puntos.get(a)!, puntos.get(b)!));
        this.salen(a).push({ a: b, m, calle: nombre });
        if (!unSentido) this.salen(b).push({ a, m, calle: nombre });
        else this.salen(b); // aunque no salga nadie, el cruce existe
      }
    }
    for (const i of this.tramos.keys()) this.puntos.set(i, puntos.get(i)!); // los que no son de una calle, fuera
  }

  salen(i: number): Tramo[] {
    if (!this.tramos.has(i)) this.tramos.set(i, []);
    return this.tramos.get(i)!;
  }

  cerca(p: Punto): [number, number] {
    let mejor: [number, number] = [Infinity, 0];
    for (const [i, q] of this.puntos) if (metros(p, q) < mejor[0]) mejor = [metros(p, q), i];
    return mejor;
  }
}
// @fin

// Montículo de parejas [prioridad, cruce]: el del proyecto 1
class Cola {
  xs: [number, number][] = [];
  antes(i: number, j: number) { return this.xs[i][0] - this.xs[j][0] || this.xs[i][1] - this.xs[j][1]; }
  cambia(i: number, j: number) { [this.xs[i], this.xs[j]] = [this.xs[j], this.xs[i]]; }
  mete(x: [number, number]) {
    let i = this.xs.push(x) - 1;
    for (; i > 0 && this.antes(i, (i - 1) >> 1) < 0; i = (i - 1) >> 1) this.cambia(i, (i - 1) >> 1);
  }
  saca(): [number, number] | undefined {
    if (this.xs.length < 2) return this.xs.pop();
    const menor = this.xs[0];
    this.xs[0] = this.xs.pop()!;
    for (let i = 0; ;) {
      let m = i;
      for (const h of [2 * i + 1, 2 * i + 2]) if (h < this.xs.length && this.antes(h, m) < 0) m = h;
      if (m === i) return menor;
      this.cambia(i, m);
      i = m;
    }
  }
}

// @parte dijkstra
interface Ruta { metros: number; mira: number; camino: number[]; calles: string[] }

// El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A*
function busca(mapa: Mapa, a: number, b: number, falta: (i: number) => number = () => 0): Ruta | undefined {
  const llevo = new Map([[a, 0]]), viene = new Map<number, [number, string]>(), listos = new Set<number>();
  const cola = new Cola();
  cola.mete([falta(a), a]);
  for (let x = cola.saca(); x; x = cola.saca()) {
    const i = x[1];
    if (listos.has(i)) continue; // una copia vieja, con más metros
    listos.add(i);
    if (i === b) break;
    for (const t of mapa.tramos.get(i)!) {
      const total = llevo.get(i)! + t.m;
      if (total < (llevo.get(t.a) ?? Infinity)) {
        llevo.set(t.a, total);
        viene.set(t.a, [i, t.calle]);
        cola.mete([total + falta(t.a), t.a]);
      }
    }
  }
  if (!listos.has(b)) return undefined;
  const camino = [b], calles: string[] = [];
  for (let i = b; i !== a;) { // de vuelta, siguiendo de dónde se vino
    const [antes, calle] = viene.get(i)!;
    i = antes;
    camino.unshift(i);
    if (calles[0] !== calle) calles.unshift(calle);
  }
  return { metros: llevo.get(b)!, mira: listos.size, camino, calles };
}
// @fin

// @parte a
function rapida(mapa: Mapa, a: number, b: number): Ruta | undefined {
  const meta = mapa.puntos.get(b)!;
  return busca(mapa, a, b, (i) => Math.floor(metros(mapa.puntos.get(i)!, meta)));
}
// @fin

// @parte compara
// n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido
function ciudad(s: number, n: number): { mapa: Mapa; pares: number[][] } {
  const azar = (tope: number) => (s = (s * 48271) % 2147483647) % tope;
  const puntos = new Map<number, Punto>(), calles: Calle[] = [];
  for (let i = 0; i < n * n; i++) puntos.set(i, [Math.floor(i / n) * 0.001 + azar(400) / 1e6, (i % n) * 0.001 + azar(400) / 1e6]);
  for (let i = 0; i < n * n; i++) {
    if (i % n < n - 1 && azar(10)) calles.push({ nombre: 'fila', ids: [i, i + 1], unSentido: false });
    if (i < n * n - n && azar(10)) calles.push({ nombre: 'columna', ids: [i, i + n], unSentido: false });
  }
  return { mapa: new Mapa(puntos, calles), pares: Array.from({ length: 50 }, () => [azar(n * n), azar(n * n)]) };
}

function compara(s: number, n: number): [string, number[]] {
  const { mapa, pares } = ciudad(s, n), buenos = pares.filter((p) => p.every((i) => mapa.tramos.has(i)));
  const tiempos: number[] = [];
  const [d, r] = [busca, rapida].map((metodo) => {
    const t = performance.now(), sale = buenos.map(([a, b]) => metodo(mapa, a, b));
    tiempos.push((performance.now() - t) / buenos.length);
    return sale;
  });
  const iguales = d.every((x, k) => x?.metros === r[k]?.metros);
  const media = (xs: (Ruta | undefined)[]) => { const hay = xs.filter((x) => x !== undefined); return Math.floor(hay.reduce((t, x) => t + x.mira, 0) / hay.length); };
  return [`dijkstra mira ${media(d)}, a* mira ${media(r)}, ${iguales ? 'mismos metros' : 'DISTINTO'}`, tiempos];
}
// @fin

// @parte svg
function svg(mapa: Mapa, a: number, b: number): string {
  const ruta = busca(mapa, a, b), lats = [...mapa.puntos.values()].map((p) => p[0]), lons = [...mapa.puntos.values()].map((p) => p[1]);
  const oeste = Math.min(...lons), norte = Math.max(...lats);
  const encoge = Math.cos((lats.reduce((x, y) => x + y) / lats.length) * Math.PI / 180); // un grado de longitud mide menos lejos del ecuador
  const escala = 560 / Math.max((Math.max(...lons) - oeste) * encoge, norte - Math.min(...lats));
  const linea = (ids: number[], color: string, ancho: number) => {
    const xy = ids.map((i) => mapa.puntos.get(i)!).map(([lat, lon]) => `${Math.round(20 + (lon - oeste) * encoge * escala)},${Math.round(20 + (norte - lat) * escala)}`);
    return `<polyline points="${xy.join(' ')}" fill="none" stroke="${color}" stroke-width="${ancho}"/>`;
  };
  return ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">',
    ...mapa.calles.map((c) => linea(c.ids, '#8a83a0', 3)),
    ...(ruta ? [linea(ruta.camino, '#b6ff00', 7)] : []), '</svg>'].join('\n');
}
// @fin

let mapa: Mapa;
const cuenta = (r?: Ruta) => (r ? `${r.metros} m, mira ${r.mira}\n${r.camino.join(' ')}\n${r.calles.join(', ')}` : 'no hay ruta');
const ordenes: Record<string, (args: string[]) => string> = {
  carga([archivo]) {
    const { puntos, calles } = leeOsm(readFileSync(archivo, 'utf8'));
    mapa = new Mapa(puntos, calles);
    return `${calles.length} calles`;
  },
  metros: ([a, b]) => String(Math.ceil(metros(mapa.puntos.get(Number(a))!, mapa.puntos.get(Number(b))!))),
  vecinos: ([a]) => mapa.tramos.get(Number(a))!.toSorted((x, y) => x.a - y.a).map((t) => `${t.a} ${t.m} m ${t.calle}`).join('\n') || 'ninguno',
  estado: () => `${mapa.tramos.size} cruces, ${[...mapa.tramos.values()].reduce((n, t) => n + t.length, 0)} tramos`,
  cerca([lat, lon]) { const [m, i] = mapa.cerca([Number(lat), Number(lon)]); return `${i} a ${Math.ceil(m)} m`; },
  ruta: ([a, b]) => cuenta(busca(mapa, Number(a), Number(b))),
  rapida: ([a, b]) => cuenta(rapida(mapa, Number(a), Number(b))),
  compara: ([s, n]) => compara(Number(s), Number(n))[0],
  mide([s, n]) { const [sale, [d, a]] = compara(Number(s), Number(n)); return `${sale}\ndijkstra ${d.toFixed(2)} ms, a* ${a.toFixed(2)} ms por ruta`; },
  svg: ([a, b]) => svg(mapa, Number(a), Number(b)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
