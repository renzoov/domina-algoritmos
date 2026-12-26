// @mostrar
type Pieza = string | [number, number];
const VENTANA = 32, MINIMO = 3;

function comprime(t: string): Pieza[] {
  const piezas: Pieza[] = [];
  for (let i = 0; i < t.length;) {
    let mejor = 0, atras = 0;
    for (let j = Math.max(0, i - VENTANA); j < i; j++) { // cada comienzo ya leído
      let k = 0;
      while (i + k < t.length && t[j + k] === t[i + k]) k++;
      if (k > mejor) { mejor = k; atras = i - j; }
    }
    if (mejor >= MINIMO) {
      piezas.push([atras, mejor]); // vuelve «atras» y copia «mejor»
      i += mejor;
    } else piezas.push(t[i++]); // la letra tal cual
  }
  return piezas;
}

function descomprime(piezas: Pieza[]): string {
  const sale: string[] = [];
  for (const p of piezas) {
    if (typeof p === 'string') sale.push(p);
    else for (let k = 0; k < p[1]; k++) sale.push(sale.at(-p[0])!); // de una en una: puede pisarse
  }
  return sale.join('');
}
// @fin

const c = comprime('tres tristes tigres');
console.log(c.map((p) => (typeof p === 'string' ? p : `(${p})`)).join(''));
console.log(descomprime(c));

export {};
