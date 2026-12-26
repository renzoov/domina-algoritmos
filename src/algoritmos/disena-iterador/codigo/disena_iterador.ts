// @mostrar
type Anidado = number | Anidado[];

class Aplanador {
  private pila: [Anidado[], number][]; // cada nivel, y por dónde va

  constructor(cosas: Anidado[]) {
    this.pila = [[cosas, 0]];
  }

  hayMas(): boolean { // deja arriba un número, si queda alguno
    while (this.pila.length) {
      const nivel = this.pila.at(-1)!;
      const cosa = nivel[0][nivel[1]];
      if (nivel[1] === nivel[0].length) this.pila.pop(); // este nivel se ha acabado
      else if (Array.isArray(cosa)) {
        nivel[1]++;
        this.pila.push([cosa, 0]); // un nivel más adentro
      } else return true;
    }
    return false;
  }

  siguiente(): number {
    if (!this.hayMas()) throw new Error('no quedan');
    const nivel = this.pila.at(-1)!;
    return nivel[0][nivel[1]++] as number;
  }
}
// @fin

const it = new Aplanador([1, [2, [3]], [], 4]);
const sale: number[] = [];
while (it.hayMas()) sale.push(it.siguiente());
console.log(sale.join(' '));

export {};
