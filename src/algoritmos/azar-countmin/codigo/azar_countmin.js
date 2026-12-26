// @mostrar
function mezcla(texto) { // un hash de 31 bits, bien revuelto
  let h = 2026;
  for (const letra of texto) h = (h * 48271 + letra.charCodeAt(0)) % 2147483647;
  for (let i = 0; i < 3; i++) h = ((h ^ (h >> 15)) * 48271) % 2147483647;
  return h;
}

class CountMin {
  constructor(ancho) {
    this.filas = [48271, 69621, 16807].map((k) => ({ k, cuentas: Array(ancho).fill(0) }));
  }

  casilla(x, { k, cuentas }) { // cada fila mezcla a su manera
    return Number((BigInt(mezcla(x)) * BigInt(k)) % 2147483647n) % cuentas.length;
  }

  pasa(x) {
    for (const fila of this.filas) fila.cuentas[this.casilla(x, fila)]++;
  }

  veces(x) { // la que menos se ha mezclado con otros
    return Math.min(...this.filas.map((fila) => fila.cuentas[this.casilla(x, fila)]));
  }
}
// @fin

const c = new CountMin(6);
for (const x of 'sol sol mar sol luz mar sol pez rio sol flor mar'.split(' ')) c.pasa(x);
console.log(['sol', 'mar', 'luz', 'nube'].map((x) => c.veces(x)).join(' '));
