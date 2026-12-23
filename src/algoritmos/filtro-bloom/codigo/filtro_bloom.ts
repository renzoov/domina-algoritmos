// @mostrar
class FiltroBloom {
  bits: boolean[];

  constructor(m: number) {
    this.bits = new Array(m).fill(false);
  }

  casillas(s: string): number[] {
    return [31, 37, 41].map((k) => { // tres funciones hash
      let h = 0;
      for (const letra of s) h = (h * k + letra.charCodeAt(0)) % 1_000_003;
      return h % this.bits.length;
    });
  }

  agrega(s: string): void {
    for (const i of this.casillas(s)) this.bits[i] = true;
  }

  quiza(s: string): boolean { // false es seguro; true, solo quizá
    return this.casillas(s).every((i) => this.bits[i]);
  }
}
// @fin

const f = new FiltroBloom(16);
f.agrega('sol');
f.agrega('mar');
console.log(f.quiza('sol') ? 'si' : 'no');
console.log(f.quiza('luz') ? 'si' : 'no');
console.log(f.quiza('rio') ? 'si' : 'no');

export {};
