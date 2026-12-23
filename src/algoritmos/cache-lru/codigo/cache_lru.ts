// @mostrar
class Nodo {
  llave: number;
  valor: number;
  ant: Nodo = this;
  sig: Nodo = this;
  constructor(llave: number, valor: number) {
    this.llave = llave;
    this.valor = valor;
  }
}

class CacheLRU {
  cabe: number;
  nodos = new Map<number, Nodo>(); // llave -> nodo
  centro = new Nodo(0, 0); // centinela: después, lo más reciente

  constructor(cabe: number) {
    this.cabe = cabe;
  }

  quita(n: Nodo): void {
    n.ant.sig = n.sig;
    n.sig.ant = n.ant;
  }

  alFrente(n: Nodo): void {
    n.ant = this.centro;
    n.sig = this.centro.sig;
    n.sig.ant = n;
    this.centro.sig = n;
  }

  lee(llave: number): number {
    const n = this.nodos.get(llave);
    if (!n) return -1;
    this.quita(n); // leer también es usar
    this.alFrente(n);
    return n.valor;
  }

  guarda(llave: number, valor: number): void {
    let n = this.nodos.get(llave);
    if (n) {
      this.quita(n);
      n.valor = valor;
    } else {
      if (this.nodos.size === this.cabe) {
        const viejo = this.centro.ant; // el último de la fila
        this.quita(viejo);
        this.nodos.delete(viejo.llave);
      }
      n = new Nodo(llave, valor);
      this.nodos.set(llave, n);
    }
    this.alFrente(n);
  }
}
// @fin

const c = new CacheLRU(2);
c.guarda(1, 10);
c.guarda(2, 20);
console.log(c.lee(1));
c.guarda(3, 30);
console.log(c.lee(2));
console.log(c.lee(3));

export {};
