// @mostrar
function comun(a: string, b: string): number {
  const t: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let f = 1; f <= a.length; f++) { // t[f][c]: f letras de a, c de b
    for (let c = 1; c <= b.length; c++) {
      if (a[f - 1] === b[c - 1]) t[f][c] = t[f - 1][c - 1] + 1; // la misma letra: se aprovecha
      else t[f][c] = Math.max(t[f - 1][c], t[f][c - 1]); // se descarta una u otra
    }
  }
  return t[a.length][b.length];
}
// @fin

console.log(comun('GASTO', 'GATOS'));

export {};
