// @mostrar
function masBarato(precio: number[][]): number {
  const alto = precio.length, ancho = precio[0].length;
  const d: number[][] = precio.map(() => []); // d[f][c]: lo mínimo para llegar ahí
  for (let f = 0; f < alto; f++) {
    for (let c = 0; c < ancho; c++) {
      let antes = Infinity;
      if (f === 0 && c === 0) antes = 0; // la salida
      if (f > 0) antes = Math.min(antes, d[f - 1][c]); // desde arriba
      if (c > 0) antes = Math.min(antes, d[f][c - 1]); // desde la izquierda
      d[f][c] = antes + precio[f][c];
    }
  }
  return d[alto - 1][ancho - 1];
}
// @fin

const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];
console.log(masBarato(t));

export {};
