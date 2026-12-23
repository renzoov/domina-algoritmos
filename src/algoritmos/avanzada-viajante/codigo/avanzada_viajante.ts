// @mostrar
function vuelta(km: number[][]): number[] {
  const n = km.length, todas = (1 << n) - 1; // todos los bits encendidos
  const d: number[][] = Array.from({ length: todas + 1 }, () => Array(n).fill(Infinity)); // d[grupo][a]: acabando en a
  const antes: number[][] = d.map(() => Array(n).fill(0)); // de qué ciudad se vino
  d[1][0] = 0; // solo la 0
  for (let g = 1; g <= todas; g++) {
    for (let a = 0; a < n; a++) {
      for (let b = 1; b < n; b++) {
        if ((g >> b) & 1) continue; // b ya está en el grupo
        const nuevo = g | (1 << b), total = d[g][a] + km[a][b];
        if (total < d[nuevo][b]) {
          d[nuevo][b] = total;
          antes[nuevo][b] = a;
        }
      }
    }
  }
  let a = 1, g = todas; // a: la última antes de volver
  for (let c = 2; c < n; c++) if (d[g][c] + km[c][0] < d[g][a] + km[a][0]) a = c;
  const ruta = [0];
  while (g > 1) { // se deshace el camino
    ruta.unshift(a);
    const previa = antes[g][a];
    g ^= 1 << a;
    a = previa;
  }
  return [0, ...ruta];
}
// @fin

const km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];
console.log(vuelta(km).join(' '));

export {};
