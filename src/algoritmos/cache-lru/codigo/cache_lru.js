// @mostrar
class Nodo {
  ant = this;
  sig = this;
  constructor(llave, valor) {
    this.llave = llave;
    this.valor = valor;
  }
}

class CacheLRU {
  nodos = new Map(); // llave -> nodo
  centro = new Nodo(0, 0); // centinela: después, lo más reciente

  constructor(cabe) {
    this.cabe = cabe;
  }

  quita(n) {
    n.ant.sig = n.sig;
    n.sig.ant = n.ant;
  }

  alFrente(n) {
    n.ant = this.centro;
    n.sig = this.centro.sig;
    n.sig.ant = n;
    this.centro.sig = n;
  }

  lee(llave) {
    const n = this.nodos.get(llave);
    if (!n) return -1;
    this.quita(n); // leer también es usar
    this.alFrente(n);
    return n.valor;
  }

  guarda(llave, valor) {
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
