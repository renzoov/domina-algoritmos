// @mostrar
class Conjuntos {
  rango; // altura del árbol de cada raíz

  constructor(n) {
    this.padre = Array.from({ length: n }, (_, i) => i);
    this.rango = new Array(n).fill(0);
  }

  raiz(x) {
    while (this.padre[x] !== x) x = this.padre[x];
    return x;
  }

  une(a, b) {
    a = this.raiz(a);
    b = this.raiz(b);
    if (a === b) return;
    if (this.rango[a] < this.rango[b]) [a, b] = [b, a]; // que «a» sea la más alta
    this.padre[b] = a; // la baja cuelga de la alta
    if (this.rango[a] === this.rango[b]) this.rango[a]++; // solo crece si empatan
  }

  ramas(x) {
    let c = 0;
    for (; this.padre[x] !== x; x = this.padre[x]) c++;
    return c;
  }
}
// @fin

const c = new Conjuntos(5);
c.une(0, 1);
c.une(0, 2);
c.une(0, 3);
c.une(0, 4);
console.log(c.ramas(4));
console.log(c.ramas(0));
