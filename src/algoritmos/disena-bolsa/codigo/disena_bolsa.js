// @mostrar
class Bolsa {
  xs = []; // los elementos, sin huecos
  donde = new Map(); // elemento -> su posición en xs

  meter(x) {
    if (this.donde.has(x)) return false;
    this.donde.set(x, this.xs.length);
    this.xs.push(x);
    return true;
  }

  sacar(x) {
    const i = this.donde.get(x);
    if (i === undefined) return false;
    this.donde.delete(x);
    const ultimo = this.xs.pop(); // quitar el último es barato
    if (ultimo !== x) {
      this.xs[i] = ultimo; // y tapa el hueco
      this.donde.set(ultimo, i);
    }
    return true;
  }

  alAzar() {
    return this.xs[Math.floor(Math.random() * this.xs.length)];
  }
}
// @fin

const b = new Bolsa();
const di = (v) => (v ? 'si' : 'no');
console.log([5, 7, 5].map((x) => di(b.meter(x))).join(' '));
console.log(di(b.sacar(5)), b.alAzar());
