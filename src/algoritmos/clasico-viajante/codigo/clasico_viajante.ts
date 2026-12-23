// @mostrar
function viajante(km: number[][]): number {
  const n = km.length, todos = (1 << n) - 1;
  // mejor[grupo][a]: lo mínimo para visitar el grupo y acabar en a
  const mejor: number[][] = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  mejor[1][0] = 0; // el grupo {0}
  for (let grupo = 1; grupo <= todos; grupo++) {
    for (let a = 0; a < n; a++) {
      if (mejor[grupo][a] === Infinity) continue;
      for (let b = 0; b < n; b++) {
        if ((grupo >> b) & 1) continue; // b ya está en el grupo
        const nuevo = grupo | (1 << b);
        mejor[nuevo][b] = Math.min(mejor[nuevo][b], mejor[grupo][a] + km[a][b]);
      }
    }
  }
  return Math.min(...mejor[todos].map((d, a) => d + km[a][0]));
}
// @fin

const g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]];
console.log(viajante(g));

export {};
