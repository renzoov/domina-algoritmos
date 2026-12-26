// @mostrar
const BASE = 256, M = 1_000_003;

class Huellas {
  h: number[] = [0]; // h[i]: huella de las i primeras letras
  pot: number[] = [1];

  constructor(t: string) {
    for (let i = 0; i < t.length; i++) {
      this.h.push((this.h[i] * BASE + t.charCodeAt(i)) % M);
      this.pot.push((this.pot[i] * BASE) % M);
    }
  }

  tramo(i: number, j: number): number { // huella de t[i..j), sin mirar las letras
    const quita = (this.h[i] * this.pot[j - i]) % M;
    return (this.h[j] + M - quita) % M;
  }
}
// @fin

const x = new Huellas('banana');
console.log(x.tramo(1, 4) === x.tramo(3, 6) ? 'si' : 'no');
console.log(x.tramo(0, 3) === x.tramo(1, 4) ? 'si' : 'no');

export {};
