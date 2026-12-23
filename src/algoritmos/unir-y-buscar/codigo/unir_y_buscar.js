// @mostrar
class Conjuntos {

  constructor(n) {
    this.padre = Array.from({ length: n }, (_, i) => i); // cada uno, solo en su grupo
  }

  raiz(x) {
    while (this.padre[x] !== x) x = this.padre[x]; // la raíz es su propio padre
    return x;
  }

  une(a, b) {
    this.padre[this.raiz(a)] = this.raiz(b);
  }

  juntos(a, b) {
    return this.raiz(a) === this.raiz(b);
  }
}
// @fin

const c = new Conjuntos(6);
c.une(0, 1);
c.une(2, 3);
c.une(1, 3);
console.log(c.juntos(0, 2) ? 'si' : 'no');
console.log(c.juntos(0, 5) ? 'si' : 'no');
