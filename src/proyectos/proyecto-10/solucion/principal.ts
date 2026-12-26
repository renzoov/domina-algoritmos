// Planificador de tareas: solución.
import { readFileSync } from 'node:fs';

// Montículo con su propio orden: el del proyecto 1
class Monticulo<T> {
  xs: T[] = [];
  antes: (a: T, b: T) => boolean;
  constructor(antes: (a: T, b: T) => boolean, xs: T[] = []) {
    this.antes = antes;
    for (const x of xs) this.mete(x);
  }
  get largo(): number { return this.xs.length; }
  mete(x: T): void {
    let i = this.xs.push(x) - 1;
    for (let p = (i - 1) >> 1; i > 0 && this.antes(x, this.xs[p]); p = (i - 1) >> 1) {
      this.xs[i] = this.xs[p];
      i = p;
    }
    this.xs[i] = x;
  }
  saca(): T {
    const primero = this.xs[0], x = this.xs.pop()!, n = this.xs.length;
    if (!n) return primero;
    let i = 0;
    for (let h = 1; h < n; h = 2 * i + 1) {
      if (h + 1 < n && this.antes(this.xs[h + 1], this.xs[h])) h++;
      if (!this.antes(this.xs[h], x)) break;
      this.xs[i] = this.xs[h];
      i = h;
    }
    this.xs[i] = x;
    return primero;
  }
}

// @parte tareas
class Plan {
  horas = new Map<string, number>();
  antes = new Map<string, string[]>(); // tarea -> las que van antes

  tarea(nombre: string, horas: number, antes: string[]): void {
    this.horas.set(nombre, horas);
    this.antes.set(nombre, [...new Set(antes)]); // sin repetir
  }

  falta(): string[] {
    return [...new Set([...this.antes.values()].flat())].filter((a) => !this.horas.has(a)).sort();
  }

  // Lo mismo al revés: a quién desbloquea cada una
  despues(): Map<string, string[]> {
    const sale = new Map([...this.horas.keys()].map((t): [string, string[]] => [t, []]));
    for (const [t, xs] of this.antes) for (const a of xs) sale.get(a)!.push(t);
    return sale;
  }
}
// @fin

// @parte orden
// Kahn, con un montículo para que los empates salgan por orden alfabético
function orden(plan: Plan): string[] {
  const faltan = new Map([...plan.antes].map(([t, xs]) => [t, xs.length])), despues = plan.despues(), sale: string[] = [];
  const listas = new Monticulo<string>((a, b) => a < b, [...faltan.keys()].filter((t) => !faltan.get(t)));
  while (listas.largo) {
    const t = listas.saca();
    sale.push(t);
    for (const s of despues.get(t)!) {
      faltan.set(s, faltan.get(s)! - 1);
      if (!faltan.get(s)) listas.mete(s);
    }
  }
  return sale; // si faltan tareas, hay un círculo
}

function tandas(plan: Plan): string[][] {
  const numero = new Map<string, number>(), sale: string[][] = [];
  for (const t of orden(plan)) numero.set(t, Math.max(0, ...plan.antes.get(t)!.map((a) => numero.get(a)! + 1)));
  for (const t of [...numero.keys()].sort()) (sale[numero.get(t)!] ??= []).push(t);
  return sale;
}
// @fin

// @parte circulo
// Un círculo, empezando por su primera tarea en orden alfabético, o nada
function circulo(plan: Plan): string[] {
  const hechas = new Set(orden(plan)), atascadas = [...plan.horas.keys()].filter((t) => !hechas.has(t)).sort();
  if (!atascadas.length) return [];
  const camino: string[] = [];
  let t = atascadas[0];
  while (!camino.includes(t)) { // una atascada siempre espera a otra atascada
    camino.push(t);
    t = plan.antes.get(t)!.filter((a) => atascadas.includes(a)).sort()[0];
  }
  const giro = camino.slice(camino.indexOf(t)), k = giro.indexOf(giro.toSorted()[0]);
  return [...giro.slice(k), ...giro.slice(0, k)];
}
// @fin

// @parte critica
interface Tiempos { pronto: Map<string, number>; tarde: Map<string, number>; total: number }

// Lo antes que puede empezar cada una, lo más tarde que debe, y el total
function tiempos(plan: Plan): Tiempos {
  const pasos = orden(plan), despues = plan.despues(), pronto = new Map<string, number>(), tarde = new Map<string, number>();
  const acaba = (t: string) => pronto.get(t)! + plan.horas.get(t)!;
  for (const t of pasos) pronto.set(t, Math.max(0, ...plan.antes.get(t)!.map(acaba)));
  const total = Math.max(0, ...pasos.map(acaba));
  for (const t of pasos.toReversed()) tarde.set(t, Math.min(total, ...despues.get(t)!.map((s) => tarde.get(s)!)) - plan.horas.get(t)!);
  return { pronto, tarde, total };
}

// Una cadena de tareas sin holgura, del principio al final
function critica(plan: Plan): { cadena: string[]; total: number } {
  const { pronto, tarde, total } = tiempos(plan), cadena: string[] = [];
  let hora = 0;
  for (const t of orden(plan)) {
    if (pronto.get(t) !== tarde.get(t) || pronto.get(t) !== hora) continue;
    if (cadena.length && !plan.antes.get(t)!.includes(cadena.at(-1)!)) continue;
    cadena.push(t);
    hora += plan.horas.get(t)!;
  }
  return { cadena, total };
}
// @fin

// @parte reparte
interface Turno { hora: number; quien: number; tarea: string }

// Cuando alguien queda libre, coge la tarea lista más urgente
function reparte(plan: Plan, personas: number): { turnos: Turno[]; fin: number } {
  const { tarde } = tiempos(plan), despues = plan.despues(), faltan = new Map([...plan.antes].map(([t, xs]) => [t, xs.length]));
  // urgente = la que antes tiene que empezar; si empatan, por orden alfabético
  const listas = new Monticulo<string>((a, b) => tarde.get(a)! - tarde.get(b)! < 0 || (tarde.get(a) === tarde.get(b) && a < b), [...faltan.keys()].filter((t) => !faltan.get(t)));
  const libres = new Monticulo<number>((a, b) => a < b, Array.from({ length: personas }, (_, i) => i + 1));
  const haciendo = new Monticulo<Turno>((a, b) => a.hora < b.hora), turnos: Turno[] = [];
  let hora = 0;
  while (listas.largo || haciendo.largo) {
    while (listas.largo && libres.largo) {
      const tarea = listas.saca(), quien = libres.saca();
      turnos.push({ hora, quien, tarea });
      haciendo.mete({ hora: hora + plan.horas.get(tarea)!, quien, tarea });
    }
    hora = haciendo.xs[0].hora; // salta a la próxima que acaba
    while (haciendo.largo && haciendo.xs[0].hora === hora) {
      const { quien, tarea } = haciendo.saca();
      libres.mete(quien);
      for (const s of despues.get(tarea)!) {
        faltan.set(s, faltan.get(s)! - 1);
        if (!faltan.get(s)) listas.mete(s);
      }
    }
  }
  return { turnos, fin: hora };
}
// @fin

type Rato = [desde: number, hasta: number];

// @parte huecos
// Une los que se pisan o se tocan
function junta(ratos: Rato[]): Rato[] {
  const sale: Rato[] = [];
  for (const [a, b] of ratos.toSorted((x, y) => x[0] - y[0])) {
    const ultimo = sale.at(-1);
    if (ultimo && a <= ultimo[1]) ultimo[1] = Math.max(ultimo[1], b);
    else sale.push([a, b]);
  }
  return sale;
}

function huecos(ocupado: Rato[], desde: number, hasta: number): Rato[] {
  const sale: Rato[] = [];
  for (const [a, b] of junta(ocupado)) {
    if (a > desde && desde < hasta) sale.push([desde, Math.min(a, hasta)]);
    desde = Math.max(desde, b);
  }
  if (desde < hasta) sale.push([desde, hasta]);
  return sale;
}
// @fin

// @parte calendario
// De horas de trabajo a horas del calendario: se saltan los ratos ocupados
function alReloj(ocupado: Rato[], hora: number, acaba = false): number {
  for (const [a, b] of junta(ocupado)) {
    if (hora < a || (acaba && hora === a)) break; // lo que acaba justo al empezar un rato ocupado, acaba ahí
    hora += b - a;
  }
  return hora;
}
// @fin

let semilla = 0;
const dado = (tope: number) => (semilla = (semilla * 48271) % 2147483647) % tope;

// @parte azar
function pruebaAzar(n: number): string {
  for (let vez = 0; vez < n; vez++) {
    const plan = new Plan(), cuantas = 1 + dado(6);
    for (let i = 0; i < cuantas; i++) { // casi siempre se mira atrás; a veces, a cualquiera
      const tope = dado(8) === 0 ? cuantas : i, horas = 1 + dado(9);
      plan.tarea(`t${i}`, horas, Array.from({ length: dado(3) }, () => (tope ? `t${dado(tope)}` : '')).filter(Boolean));
    }
    const mal = revisa(plan);
    if (mal) return `falla ${mal}: ${[...plan.horas].map(([t, h]) => `${t} ${h} [${plan.antes.get(t)}]`).join(', ')}`;
  }
  return 'bien';
}

const vale = (plan: Plan, pasos: string[]) => pasos.every((t, i) => plan.antes.get(t)!.every((a) => pasos.slice(0, i).includes(a)));
const ordenaciones = (xs: string[]): string[][] => (xs.length ? xs.flatMap((x) => ordenaciones(xs.filter((y) => y !== x)).map((r) => [x, ...r])) : [[]]);

function revisa(plan: Plan): string {
  const pasos = orden(plan), giro = circulo(plan), sePuede = ordenaciones([...plan.horas.keys()]).some((p) => vale(plan, p)); // probando todos los órdenes
  if (sePuede !== (pasos.length === plan.horas.size) || !vale(plan, pasos)) return 'orden';
  if (giro.length > 0 === sePuede || giro.some((t, i) => !plan.antes.get(t)!.includes(giro[(i + 1) % giro.length]))) return 'circulo';
  if (!sePuede) return '';
  const suma = (ts: string[]) => ts.reduce((n, t) => n + plan.horas.get(t)!, 0), { cadena, total } = critica(plan), trabajo = suma(pasos);
  if (suma(cadena) !== total || total !== reparte(plan, plan.horas.size).fin) return 'critica';
  const { turnos, fin } = reparte(plan, 2), empieza = new Map(turnos.map((t) => [t.tarea, t.hora]));
  const acaba = (t: string) => empieza.get(t)! + plan.horas.get(t)!;
  const juntas = Math.max(...turnos.map(({ hora }) => pasos.filter((t) => empieza.get(t)! <= hora && hora < acaba(t)).length));
  if (reparte(plan, 1).fin !== trabajo || juntas > 2 || pasos.some((t) => plan.antes.get(t)!.some((a) => acaba(a) > empieza.get(t)!))) return 'reparte';
  if (fin < Math.max(total, trabajo / 2) || fin > trabajo) return 'reparte';
  const ocupado = Array.from({ length: dado(5) }, (): Rato => { const a = dado(20); return [a, a + 1 + dado(5)]; });
  const libres = Array.from({ length: 24 }, (_, h) => h).filter((h) => !ocupado.some(([a, b]) => a <= h && h < b));
  if (String(huecos(ocupado, 0, 24).flatMap(([a, b]) => Array.from({ length: b - a }, (_, i) => a + i))) !== String(libres)) return 'huecos';
  return libres.some((h, i) => alReloj(ocupado, i) !== h) ? 'calendario' : '';
}
// @fin

let plan = new Plan(), ocupado: Rato[] = [];

// Antes de calcular nada, comprueba que el plan se pueda hacer
const conPlan = (hace: (args: string[]) => string) => (args: string[]) => {
  if (plan.falta().length) return `falta definir: ${plan.falta().join(' ')}`;
  const giro = circulo(plan);
  return giro.length ? `circulo: ${[...giro, giro[0]].join(' <- ')}` : hace(args);
};
const enTurnos = (personas: number, reloj: (hora: number, acaba?: boolean) => number) => {
  const { turnos, fin } = reparte(plan, personas);
  return [...turnos.map((t) => `${reloj(t.hora)}-${reloj(t.hora + plan.horas.get(t.tarea)!, true)} persona ${t.quien}: ${t.tarea}`), `acaba en ${reloj(fin, true)}`].join('\n');
};
const ordenes: Record<string, (args: string[]) => string | void> = {
  carga([archivo]) {
    [plan, ocupado] = [new Plan(), []];
    readFileSync(archivo, 'utf8').split(/\r?\n/).forEach(haz);
    return `${plan.horas.size} tareas, ${[...plan.horas.values()].reduce((x, y) => x + y, 0)} horas`;
  },
  tarea: ([nombre, horas, ...antes]) => plan.tarea(nombre, Number(horas), antes),
  falta: () => plan.falta().join(' ') || 'nada',
  orden: conPlan(() => orden(plan).join(' ')),
  tandas: conPlan(() => tandas(plan).map((t) => t.join(' ')).join('\n')),
  circulo: conPlan(() => 'ninguno'),
  critica: conPlan(() => { const { cadena, total } = critica(plan); return `${total} horas: ${cadena.join(' ')}`; }),
  holgura: conPlan(() => {
    const { pronto, tarde } = tiempos(plan);
    return orden(plan).map((t) => `${t} ${pronto.get(t)} ${tarde.get(t)} sobra ${tarde.get(t)! - pronto.get(t)!}`).join('\n');
  }),
  reparte: conPlan(([p]) => enTurnos(Number(p), (hora) => hora)),
  ocupado: ([a, b]) => void ocupado.push([Number(a), Number(b)]),
  huecos: ([a, b]) => huecos(ocupado, Number(a), Number(b)).map((r) => r.join('-')).join('\n') || 'ninguno',
  calendario: conPlan(([p]) => enTurnos(Number(p), (hora, acaba) => alReloj(ocupado, hora, acaba))),
  azar([s, n]) { semilla = Number(s); return pruebaAzar(Number(n)); },
};
function haz(linea: string): string | void {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (orden) return ordenes[orden](args);
}
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const sale = haz(linea);
  if (sale) console.log(sale);
}
