// Base de datos clave-valor: solución.
import { closeSync, openSync, readFileSync, readSync, unlinkSync, writeSync } from 'node:fs';

let semilla = 2026;
const azar = (tope: number) => (semilla = (semilla * 48271) % 2147483647) % tope;

type Pareja = [clave: string, valor: string];
interface Almacen {
  cuantas: number;
  pon(clave: string, valor: string): void;
  dame(clave: string): string | undefined;
  borra(clave: string): boolean;
  rango(desde: string, hasta: string): Pareja[];
  datos(): string;
  cierra(): void;
  trabajo(): number;
}
const porClave = (a: Pareja, b: Pareja) => (a[0] < b[0] ? -1 : 1);

// @parte hash
// Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas
class Hash implements Almacen {
  cubetas: Pareja[][] = Array.from({ length: 8 }, () => []);
  cuantas = 0;
  miradas = 0;

  cubeta(clave: string): Pareja[] {
    let h = 0;
    for (const b of Buffer.from(clave)) h = (h * 31 + b) % 1000003;
    return this.cubetas[h % this.cubetas.length];
  }

  busca(clave: string): Pareja | undefined {
    return this.cubeta(clave).find((p) => {
      this.miradas++;
      return p[0] === clave;
    });
  }

  pon(clave: string, valor: string): void {
    const pareja = this.busca(clave);
    if (pareja) {
      pareja[1] = valor;
      return;
    }
    this.cubeta(clave).push([clave, valor]);
    if (++this.cuantas * 4 > this.cubetas.length * 3) {
      const todas = this.cubetas.flat();
      this.cubetas = Array.from({ length: 2 * this.cubetas.length }, () => []);
      for (const p of todas) this.cubeta(p[0]).push(p); // cada una puede cambiar de cubeta
    }
  }

  dame(clave: string): string | undefined { return this.busca(clave)?.[1]; }

  borra(clave: string): boolean {
    const pareja = this.busca(clave), cubeta = this.cubeta(clave);
    if (!pareja) return false;
    cubeta.splice(cubeta.indexOf(pareja), 1);
    this.cuantas--;
    return true;
  }

  // Aquí no hay orden: hay que mirarlas todas
  rango(desde: string, hasta: string): Pareja[] {
    this.miradas += this.cuantas;
    return this.cubetas.flat().filter(([k]) => desde <= k && k <= hasta).sort(porClave);
  }

  datos(): string { return `${this.cuantas} claves, ${this.cubetas.length} cubetas, la mas llena ${Math.max(...this.cubetas.map((c) => c.length))}`; }
  cierra(): void {}
  trabajo(): number { return this.miradas; }
}
// @fin

// @parte skip
interface Eslabon { clave: string; valor: string; sigue: (Eslabon | undefined)[] } // un siguiente por nivel

// Lista ordenada con atajos
class Skip implements Almacen {
  cabeza: Eslabon = { clave: '', valor: '', sigue: [undefined] };
  cuantas = 0;
  miradas = 0;

  // En cada nivel, el último nodo con clave menor
  antes(clave: string): Eslabon[] {
    const sale: Eslabon[] = [];
    let nodo = this.cabeza;
    for (let nivel = this.cabeza.sigue.length - 1; nivel >= 0; nivel--) {
      for (let otro = nodo.sigue[nivel]; otro; otro = nodo.sigue[nivel]) {
        this.miradas++;
        if (otro.clave >= clave) break;
        nodo = otro;
      }
      sale[nivel] = nodo;
    }
    return sale;
  }

  busca(clave: string): Eslabon | undefined {
    const nodo = this.antes(clave)[0].sigue[0];
    return nodo?.clave === clave ? nodo : undefined;
  }

  pon(clave: string, valor: string): void {
    const previos = this.antes(clave), nodo = previos[0].sigue[0];
    if (nodo?.clave === clave) {
      nodo.valor = valor;
      return;
    }
    let alto = 1;
    while (alto < 16 && azar(2)) alto++; // cara o cruz para subir un nivel
    const nuevo: Eslabon = { clave, valor, sigue: [] };
    for (let nivel = 0; nivel < alto; nivel++) {
      const previo = previos[nivel] ?? this.cabeza;
      nuevo.sigue[nivel] = previo.sigue[nivel];
      previo.sigue[nivel] = nuevo;
    }
    this.cuantas++;
  }

  dame(clave: string): string | undefined { return this.busca(clave)?.valor; }

  borra(clave: string): boolean {
    const nodo = this.busca(clave);
    if (!nodo) return false;
    const previos = this.antes(clave);
    nodo.sigue.forEach((otro, nivel) => { previos[nivel].sigue[nivel] = otro; });
    this.cuantas--;
    return true;
  }
  // @fin

  // @parte rango
  // Se busca la primera y se sigue por el nivel de abajo
  rango(desde: string, hasta: string): Pareja[] {
    const sale: Pareja[] = [];
    for (let nodo = this.antes(desde)[0].sigue[0]; nodo && nodo.clave <= hasta; nodo = nodo.sigue[0]) {
      this.miradas++;
      sale.push([nodo.clave, nodo.valor]);
    }
    return sale;
  }
  // @fin

  datos(): string { return `${this.cuantas} claves, ${this.cabeza.sigue.length} niveles`; }
  cierra(): void {}
  trabajo(): number { return this.miradas; }
}

// @parte pagina
const LARGO_CLAVE = 15, LARGO_VALOR = 31; // y un byte más, que dice cuánto se usa

// Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos
interface Nodo { pagina: number; hoja: boolean; claves: string[]; valores: string[]; hijos: number[]; sigue: number; sucio: boolean }
const nodo = (pagina: number, hoja: boolean, mas: Partial<Nodo> = {}): Nodo => ({ pagina, hoja, claves: [], valores: [], hijos: [], sigue: 0, sucio: true, ...mas });

const ponTexto = (b: Buffer, texto: string, donde: number) => { b[donde] = b.write(texto, donde + 1); };
const leeTexto = (b: Buffer, donde: number) => b.toString('utf8', donde + 1, donde + 1 + b[donde]);

function aBytes(n: Nodo, tamano: number): Buffer {
  const b = Buffer.alloc(tamano);
  b.writeUInt8(n.hoja ? 1 : 0, 0);
  b.writeUInt16BE(n.claves.length, 1);
  b.writeUInt32BE(n.hoja ? n.sigue : n.hijos[0], 3);
  n.claves.forEach((clave, i) => {
    const donde = 8 + i * (n.hoja ? 48 : 20);
    ponTexto(b, clave, donde);
    if (n.hoja) ponTexto(b, n.valores[i], donde + 16);
    else b.writeUInt32BE(n.hijos[i + 1], donde + 16);
  });
  return b;
}

function deBytes(pagina: number, b: Buffer): Nodo {
  const hoja = b[0] === 1, otro = b.readUInt32BE(3), n = nodo(pagina, hoja, hoja ? { sigue: otro, sucio: false } : { hijos: [otro], sucio: false });
  for (let i = 0; i < b.readUInt16BE(1); i++) {
    const donde = 8 + i * (hoja ? 48 : 20);
    n.claves.push(leeTexto(b, donde));
    if (hoja) n.valores.push(leeTexto(b, donde + 16));
    else n.hijos.push(b.readUInt32BE(donde + 16));
  }
  return n;
}
// @fin

// @parte cache
// El archivo, partido en páginas iguales, con las últimas usadas en memoria
class Paginas {
  memoria = new Map<number, Nodo>(); // de la más olvidada a la más reciente
  leidas = 0;
  archivo: number;
  tamano: number;
  caben: number;

  constructor(archivo: number, tamano: number, caben: number) { [this.archivo, this.tamano, this.caben] = [archivo, tamano, caben]; }

  lee(pagina: number): Nodo {
    let n = this.memoria.get(pagina);
    if (!n) {
      const b = Buffer.alloc(this.tamano);
      readSync(this.archivo, b, 0, this.tamano, pagina * this.tamano);
      this.leidas++;
      n = deBytes(pagina, b);
    }
    this.recuerda(n);
    return n;
  }

  // No escribe todavía: la marca como cambiada
  guarda(n: Nodo): void {
    n.sucio = true;
    this.recuerda(n);
  }

  recuerda(n: Nodo): void {
    this.memoria.delete(n.pagina); // quitar y poner la deja la última
    this.memoria.set(n.pagina, n);
    if (this.memoria.size <= this.caben) return;
    const [vieja, olvidada] = this.memoria.entries().next().value!;
    this.memoria.delete(vieja);
    this.escribe(olvidada);
  }

  escribe(n: Nodo): void {
    if (n.sucio) writeSync(this.archivo, aBytes(n, this.tamano), 0, this.tamano, n.pagina * this.tamano);
    n.sucio = false;
  }

  vacia(): void {
    for (const n of this.memoria.values()) this.escribe(n);
    this.memoria.clear();
  }
}
// @fin

// @parte arbol
// La primera posición con clave mayor o igual; con pasa, la primera mayor
function posicion(claves: string[], clave: string, pasa = false): number {
  let a = 0, b = claves.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if (claves[m] < clave || (pasa && claves[m] === clave)) a = m + 1;
    else b = m;
  }
  return a;
}

// Árbol B+: los valores, solo en las hojas, y las hojas enlazadas
class Disco implements Almacen {
  archivo: number;
  raiz = 1;
  cuantas = 0;
  usadas = 2; // la página 0 es la portada
  paginas: Paginas;

  constructor(nombre: string, tamano = 0, caben = 64) {
    this.archivo = openSync(nombre, tamano ? 'w+' : 'r+');
    if (!tamano) {
      const b = Buffer.alloc(20);
      readSync(this.archivo, b, 0, 20, 0);
      [tamano, this.raiz, this.cuantas, this.usadas] = [4, 8, 12, 16].map((i) => b.readUInt32BE(i));
      this.paginas = new Paginas(this.archivo, tamano, caben);
    } else {
      this.paginas = new Paginas(this.archivo, tamano, caben);
      this.paginas.guarda(nodo(1, true));
    }
  }

  hoja(clave: string): Nodo {
    let n = this.paginas.lee(this.raiz);
    while (!n.hoja) n = this.paginas.lee(n.hijos[posicion(n.claves, clave, true)]);
    return n;
  }

  dame(clave: string): string | undefined {
    const n = this.hoja(clave), i = posicion(n.claves, clave);
    return n.claves[i] === clave ? n.valores[i] : undefined;
  }

  pon(clave: string, valor: string): void {
    const partido = this.mete(this.raiz, clave, valor);
    if (!partido) return;
    const arriba = this.usadas++; // se partió la raíz: el árbol crece por arriba
    this.paginas.guarda(nodo(arriba, false, { claves: [partido[0]], hijos: [this.raiz, partido[1]] }));
    this.raiz = arriba;
  }

  // Si la página se parte, devuelve la clave que sube y la página nueva
  mete(pagina: number, clave: string, valor: string): [string, number] | undefined {
    const n = this.paginas.lee(pagina);
    if (n.hoja) {
      const i = posicion(n.claves, clave);
      if (n.claves[i] === clave) n.valores[i] = valor;
      else {
        n.claves.splice(i, 0, clave);
        n.valores.splice(i, 0, valor);
        this.cuantas++;
      }
    } else {
      const i = posicion(n.claves, clave, true), partido = this.mete(n.hijos[i], clave, valor);
      if (!partido) return undefined;
      n.claves.splice(i, 0, partido[0]);
      n.hijos.splice(i + 1, 0, partido[1]);
    }
    const caben = Math.floor((this.paginas.tamano - 8) / (n.hoja ? 48 : 20));
    const sale = n.claves.length > caben ? this.parte(n) : undefined;
    this.paginas.guarda(n);
    return sale;
  }

  parte(n: Nodo): [string, number] {
    const m = n.claves.length >> 1, nueva = this.usadas++, otras = n.claves.splice(m), sube = otras[0];
    if (n.hoja) { // en las hojas, la que sube también se queda
      this.paginas.guarda(nodo(nueva, true, { claves: otras, valores: n.valores.splice(m), sigue: n.sigue }));
      n.sigue = nueva;
    } else this.paginas.guarda(nodo(nueva, false, { claves: otras.slice(1), hijos: n.hijos.splice(m + 1) }));
    return [sube, nueva];
  }

  // Se quita de su hoja. Las páginas no se juntan, aunque queden vacías
  borra(clave: string): boolean {
    const n = this.hoja(clave), i = posicion(n.claves, clave);
    if (n.claves[i] !== clave) return false;
    n.claves.splice(i, 1);
    n.valores.splice(i, 1);
    this.cuantas--;
    this.paginas.guarda(n);
    return true;
  }

  altura(): number {
    let alto = 1;
    for (let n = this.paginas.lee(this.raiz); !n.hoja; n = this.paginas.lee(n.hijos[0])) alto++;
    return alto;
  }

  cierra(): void {
    this.paginas.vacia();
    const b = Buffer.alloc(this.paginas.tamano);
    b.write('DA8');
    [this.paginas.tamano, this.raiz, this.cuantas, this.usadas].forEach((x, i) => b.writeUInt32BE(x, 4 + 4 * i));
    writeSync(this.archivo, b, 0, b.length, 0);
    closeSync(this.archivo);
  }
  // @fin

  // @parte rango_disco
  // Se baja una vez y se sigue de hoja en hoja
  rango(desde: string, hasta: string): Pareja[] {
    const sale: Pareja[] = [];
    for (let n = this.hoja(desde); ; n = this.paginas.lee(n.sigue)) {
      for (const [i, clave] of n.claves.entries()) {
        if (clave > hasta) return sale;
        if (clave >= desde) sale.push([clave, n.valores[i]]);
      }
      if (!n.sigue) return sale;
    }
  }
  // @fin

  datos(): string { return `${this.cuantas} claves, altura ${this.altura()}, ${this.usadas} paginas de ${this.paginas.tamano}`; }
  trabajo(): number { return this.paginas.leidas; }
}

const claveAlAzar = (tope: number) => `k${String(azar(tope)).padStart(6, '0')}`;
const TEMPORAL = 'temporal.db';

// @parte prueba_cache
// De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas
function pruebaCache(n: number): string {
  const disco = new Disco(TEMPORAL, 512), claves = Array.from({ length: n }, () => claveAlAzar(1000000));
  for (const clave of claves) disco.pon(clave, 'v');
  const pide = Array.from({ length: 2000 }, () => claves[azar(5) ? azar(Math.floor(n / 50)) : azar(n)]);
  const sale = [2, 8, 32, 128].map((caben) => {
    disco.paginas.vacia();
    [disco.paginas.caben, disco.paginas.leidas] = [caben, 0];
    for (const clave of pide) disco.dame(clave);
    return `cache ${caben}: ${disco.paginas.leidas} leidas`;
  });
  disco.cierra();
  unlinkSync(TEMPORAL);
  return sale.join('\n');
}
// @fin

// @parte compara
function compara(n: number): string {
  const claves = Array.from({ length: n }, () => claveAlAzar(1000000)), pide = Array.from({ length: 1000 }, () => claves[azar(n)]);
  const orden = [...new Set(claves)].sort(), medio = orden.length >> 1;
  const sale = ([['hash', new Hash()], ['skip', new Skip()], ['disco', new Disco(TEMPORAL, 4096, 8)]] as [string, Almacen][]).map(([nombre, almacen]) => {
    for (const clave of claves) almacen.pon(clave, 'v');
    const antes = almacen.trabajo();
    for (const clave of pide) almacen.dame(clave);
    const despues = almacen.trabajo();
    almacen.rango(orden[medio], orden[medio + 99]);
    const que = nombre === 'disco' ? 'paginas' : 'claves', rango = almacen.trabajo() - despues;
    almacen.cierra();
    return `${nombre}: 1000 busquedas ${despues - antes} ${que}, rango ${rango} ${que}`;
  });
  unlinkSync(TEMPORAL);
  return sale.join('\n');
}
// @fin

// @parte azar
function pruebaAzar(n: number): string {
  for (const nombre of ['hash', 'skip', 'disco']) {
    let almacen: Almacen = nombre === 'hash' ? new Hash() : nombre === 'skip' ? new Skip() : new Disco(TEMPORAL, 256, 3);
    const espejo = new Map<string, string>();
    for (let vez = 0; vez < n; vez++) {
      const clave = claveAlAzar(150), que = azar(20);
      let bien = true;
      if (que < 11) {
        almacen.pon(clave, `v${vez}`);
        espejo.set(clave, `v${vez}`);
      } else if (que < 15) bien = almacen.borra(clave) === espejo.delete(clave);
      else if (que < 18) bien = almacen.dame(clave) === espejo.get(clave);
      else if (que === 18) {
        const hasta = claveAlAzar(150);
        bien = String(almacen.rango(clave, hasta)) === String([...espejo].filter(([k]) => clave <= k && k <= hasta).sort(porClave));
      } else if (nombre === 'disco') { // cerrar y volver a abrir no debe cambiar nada
        almacen.cierra();
        almacen = new Disco(TEMPORAL, 0, 3);
      }
      if (!bien || almacen.cuantas !== espejo.size) return `falla ${nombre} en la ${vez}: ${clave}`;
    }
    almacen.cierra();
  }
  unlinkSync(TEMPORAL);
  return 'bien';
}
// @fin

// @parte mide
function mide(n: number): string {
  const claves = Array.from({ length: n }, () => claveAlAzar(1000000));
  const sale = Object.entries({ hash: () => new Hash(), skip: () => new Skip(), disco: () => new Disco(TEMPORAL, 4096) }).map(([nombre, crea]) => {
    const almacen: Almacen = crea(), t0 = performance.now();
    for (const clave of claves) almacen.pon(clave, 'v');
    const t1 = performance.now();
    for (const clave of claves) almacen.dame(clave);
    const t2 = performance.now();
    almacen.cierra();
    return `${nombre}: guardar ${(t1 - t0).toFixed(0)} ms, buscar ${(t2 - t1).toFixed(0)} ms`;
  });
  unlinkSync(TEMPORAL);
  return sale.join('\n');
}
// @fin

let almacen: Almacen;
const conSemilla = (hace: (n: number) => string) => ([s, n]: string[]) => { semilla = Number(s); return hace(Number(n)); };
const ordenes: Record<string, (args: string[]) => string | void> = {
  crea([que, archivo, pagina]) {
    semilla = 2026; // los niveles de la skip list, siempre iguales
    almacen = que === 'hash' ? new Hash() : que === 'skip' ? new Skip() : new Disco(archivo, Number(pagina));
  },
  abre([archivo]) { almacen = new Disco(archivo); },
  cierra: () => almacen.cierra(),
  pon([clave, ...resto]) {
    const valor = resto.join(' ');
    if (almacen instanceof Disco && (Buffer.byteLength(clave) > LARGO_CLAVE || Buffer.byteLength(valor) > LARGO_VALOR)) return 'no cabe';
    almacen.pon(clave, valor);
  },
  dame: ([k]) => almacen.dame(k) ?? 'no esta',
  borra: ([k]) => (almacen.borra(k) ? 'si' : 'no'),
  rango: ([a, b]) => almacen.rango(a, b).map((p) => p.join(' ')).join('\n') || 'ninguna',
  datos: () => almacen.datos(),
  cache: conSemilla(pruebaCache),
  compara: conSemilla(compara),
  azar: conSemilla(pruebaAzar),
  mide: conSemilla(mide),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
