// @mostrar
class Limitador {
  private cubos = new Map<string, [number, number]>(); // quién -> [fichas, última vez]
  private caben: number;
  private porSegundo: number;

  constructor(caben: number, porSegundo: number) {
    this.caben = caben;
    this.porSegundo = porSegundo;
  }

  dejaPasar(quien: string, ahora: number): boolean {
    let [fichas, antes] = this.cubos.get(quien) ?? [this.caben, ahora];
    fichas = Math.min(this.caben, fichas + (ahora - antes) * this.porSegundo); // las que han caído desde entonces
    const pasa = fichas >= 1;
    this.cubos.set(quien, [pasa ? fichas - 1 : fichas, ahora]); // pasar gasta una
    return pasa;
  }
}
// @fin

const l = new Limitador(3, 1);
console.log([0, 0, 0, 0, 1, 1, 5].map((t) => (l.dejaPasar('ana', t) ? 'si' : 'no')).join(' '));

export {};
