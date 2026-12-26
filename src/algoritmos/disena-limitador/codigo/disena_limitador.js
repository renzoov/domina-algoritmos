// @mostrar
class Limitador {
  cubos = new Map(); // quién -> [fichas, última vez]

  constructor(caben, porSegundo) {
    this.caben = caben;
    this.porSegundo = porSegundo;
  }

  dejaPasar(quien, ahora) {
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
