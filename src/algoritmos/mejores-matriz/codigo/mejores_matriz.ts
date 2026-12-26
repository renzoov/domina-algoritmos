// @mostrar
function kEsimo(m: number[][], k: number): number {
  const n = m.length;
  const cuantos = (x: number): number => { // cuántos hay menores o iguales que x
    let f = n - 1, c = 0, total = 0; // desde la esquina de abajo a la izquierda
    while (f >= 0 && c < n) {
      if (m[f][c] <= x) {
        total += f + 1; // toda la columna, de f hacia arriba
        c++;
      } else f--;
    }
    return total;
  };
  let desde = m[0][0], hasta = m[n - 1][n - 1];
  while (desde < hasta) {
    const medio = Math.floor((desde + hasta) / 2);
    if (cuantos(medio) >= k) hasta = medio;
    else desde = medio + 1;
  }
  return desde;
}
// @fin

console.log(kEsimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8));

export {};
