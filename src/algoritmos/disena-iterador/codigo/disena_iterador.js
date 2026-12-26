// @mostrar
class Aplanador {
  constructor(cosas) {
    this.pila = [[cosas, 0]]; // cada nivel, y por dónde va
  }

  hayMas() { // deja arriba un número, si queda alguno
    while (this.pila.length) {
      const nivel = this.pila.at(-1);
      const [xs, i] = nivel;
      if (i === xs.length) this.pila.pop(); // este nivel se ha acabado
      else if (Array.isArray(xs[i])) {
        nivel[1]++;
        this.pila.push([xs[i], 0]); // un nivel más adentro
      } else return true;
    }
    return false;
  }

  siguiente() {
    if (!this.hayMas()) throw new Error('no quedan');
    const nivel = this.pila.at(-1);
    return nivel[0][nivel[1]++];
  }
}
// @fin

const it = new Aplanador([1, [2, [3]], [], 4]);
const sale = [];
while (it.hayMas()) sale.push(it.siguiente());
console.log(sale.join(' '));
