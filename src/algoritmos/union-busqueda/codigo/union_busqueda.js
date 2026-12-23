// @mostrar
class Conjuntos {
  tam; // tamaño del grupo de cada raíz
  cuantos; // grupos que quedan

  constructor(n) {
    this.padre = Array.from({ length: n }, (_, i) => i);
    this.tam = new Array(n).fill(1);
    this.cuantos = n;
  }

  raiz(x) {
    while (this.padre[x] !== x) {
      this.padre[x] = this.padre[this.padre[x]]; // colgar del abuelo
      x = this.padre[x];
    }
    return x;
  }

  une(a, b) { // ¿ha unido algo?
    a = this.raiz(a);
    b = this.raiz(b);
    if (a === b) return false;
    if (this.tam[a] < this.tam[b]) [a, b] = [b, a];
    this.padre[b] = a; // el pequeño cuelga del grande
    this.tam[a] += this.tam[b];
    this.cuantos--;
    return true;
  }

  tamano(x) {
    return this.tam[this.raiz(x)];
  }
}
// @fin

const c = new Conjuntos(6);
console.log(c.une(0, 1) ? 'si' : 'no');
console.log(c.une(1, 2) ? 'si' : 'no');
console.log(c.une(0, 2) ? 'si' : 'no');
console.log(c.tamano(2));
console.log(c.cuantos);
