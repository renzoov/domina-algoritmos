// @mostrar
class PilaDeMinimos {
  datos = [];
  minimos = [];

  poner(valor) {
    this.datos.push(valor);
    const antes = this.minimos.at(-1) ?? valor;
    this.minimos.push(Math.min(valor, antes));
  }

  quitar() {
    this.minimos.pop();
    return this.datos.pop();
  }

  minimo() {
    return this.minimos.at(-1);
  }
}
// @fin

const pila = new PilaDeMinimos();
for (const n of [5, 7, 3]) pila.poner(n);
console.log(pila.minimo());
pila.quitar();
console.log(pila.minimo());
