// @mostrar
const NIVELES = 16;

class Nodo {
  sig; // el siguiente en cada nivel
  constructor(valor, alto) {
    this.valor = valor;
    this.sig = new Array(alto).fill(null);
  }
}

class SkipList {
  cabeza = new Nodo(0, NIVELES);

  anteriores(x) { // el último menor que x, por nivel
    const ant = [];
    let n = this.cabeza;
    for (let k = NIVELES - 1; k >= 0; k--) {
      for (let s = n.sig[k]; s && s.valor < x; s = n.sig[k]) n = s;
      ant[k] = n; // y se baja un nivel
    }
    return ant;
  }

  insertar(x) {
    const ant = this.anteriores(x);
    let alto = 1;
    while (alto < NIVELES && Math.random() < 0.5) alto++; // una moneda
    const nuevo = new Nodo(x, alto);
    for (let k = 0; k < alto; k++) {
      nuevo.sig[k] = ant[k].sig[k];
      ant[k].sig[k] = nuevo;
    }
  }

  esta(x) {
    const n = this.anteriores(x)[0].sig[0];
    return n !== null && n.valor === x;
  }

  valores() { // el nivel 0 los tiene todos
    const r = [];
    for (let n = this.cabeza.sig[0]; n; n = n.sig[0]) r.push(n.valor);
    return r;
  }
}
// @fin

const s = new SkipList();
s.insertar(19);
s.insertar(3);
s.insertar(26);
s.insertar(7);
s.insertar(12);
console.log(s.esta(19) ? 'si' : 'no');
console.log(s.esta(20) ? 'si' : 'no');
console.log(s.valores().join(' '));
