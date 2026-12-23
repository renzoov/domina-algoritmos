// @mostrar
class Tiempos {
  entra: number[];
  sale: number[];
  reloj = 0;

  constructor(red: number[][]) {
    this.entra = new Array(red.length).fill(0);
    this.sale = new Array(red.length).fill(0);
    this.baja(red, 0);
  }

  baja(red: number[][], nodo: number): void {
    this.entra[nodo] = ++this.reloj; // al llegar
    for (const v of red[nodo]) {
      if (!this.entra[v]) this.baja(red, v);
    }
    this.sale[nodo] = ++this.reloj; // al irse
  }

  dentro(a: number, b: number): boolean { // ¿b cuelga de a?
    return this.entra[a] < this.entra[b] && this.sale[b] < this.sale[a];
  }
}
// @fin

const g = [[1, 2], [3, 4], [5], [], [], []];
const t = new Tiempos(g);
console.log(t.dentro(1, 4) ? 'si' : 'no');
console.log(t.dentro(2, 4) ? 'si' : 'no');
console.log(t.dentro(0, 5) ? 'si' : 'no');

export {};
