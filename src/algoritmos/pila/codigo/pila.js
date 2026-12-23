// @mostrar
class Pila {
  datos = [];

  vacia() {
    return this.datos.length === 0;
  }

  poner(valor) {
    this.datos.push(valor);
  }

  quitar() {
    if (this.vacia()) throw new Error('la pila está vacía');
    return this.datos.pop();
  }

  cima() {
    if (this.vacia()) throw new Error('la pila está vacía');
    return this.datos[this.datos.length - 1];
  }
}
// @fin

const pila = new Pila();
for (const n of [7, 3, 9]) pila.poner(n);
console.log(pila.quitar());
console.log(pila.cima());
