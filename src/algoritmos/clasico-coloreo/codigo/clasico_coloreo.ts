// @mostrar
function colorea(red: number[][], orden: number[]): number[] {
  const color: number[] = new Array(red.length).fill(0); // 0: todavía sin color
  for (const x of orden) {
    const usados = new Set(red[x].map((v) => color[v])); // los de sus vecinos
    let k = 1;
    while (usados.has(k)) k++;
    color[x] = k; // el primero que esté libre
  }
  return color;
}
// @fin

const g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]];
const p = [0, 2, 3, 1, 4];
const q = [1, 3, 4, 0, 2];
console.log(colorea(g, p).join(' '));
console.log(colorea(g, q).join(' '));

export {};
