// @mostrar
function grados(n: number, aristas: number[][]): number[] {
  const g = new Array(n).fill(0);
  for (const [a, b] of aristas) { // cada arista cuenta para sus dos extremos
    g[a]++;
    g[b]++;
  }
  return g;
}
// @fin

const a = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]];
console.log(grados(5, a).join(' '));

export {};
