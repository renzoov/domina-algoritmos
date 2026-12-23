// @mostrar
type Arbol = Nodo | null;

class Nodo {
  readonly valor: number;
  readonly izq: Arbol;
  readonly der: Arbol;
  constructor(valor: number, izq: Arbol = null, der: Arbol = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

class Versiones {
  raices: Arbol[] = [null]; // la versión 0, vacía
  creados = 0;

  con(n: Arbol, x: number): Nodo { // un árbol nuevo que tiene x
    this.creados++;
    if (!n) return new Nodo(x);
    if (x < n.valor) return new Nodo(n.valor, this.con(n.izq, x), n.der);
    return new Nodo(n.valor, n.izq, this.con(n.der, x));
  }

  inserta(x: number): void {
    this.raices.push(this.con(this.raices[this.raices.length - 1], x));
  }

  esta(version: number, x: number): boolean {
    let n = this.raices[version];
    while (n && n.valor !== x) n = x < n.valor ? n.izq : n.der;
    return n !== null;
  }
}
// @fin

const v = new Versiones();
v.inserta(4);
v.inserta(2);
v.inserta(6);
v.inserta(8);
console.log(v.esta(3, 8) ? 'si' : 'no');
console.log(v.esta(4, 8) ? 'si' : 'no');
console.log(v.creados);

export {};
