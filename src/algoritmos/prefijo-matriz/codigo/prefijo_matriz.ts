// @mostrar
function prefijos(m: number[][]): number[][] {
  const p = Array.from({ length: m.length + 1 }, () => Array<number>(m[0].length + 1).fill(0)); // una fila y una columna de ceros
  for (let f = 0; f < m.length; f++)
    for (let c = 0; c < m[0].length; c++)
      p[f + 1][c + 1] = m[f][c] + p[f][c + 1] + p[f + 1][c] - p[f][c];
  return p;
}

const rectangulo = (p: number[][], f1: number, c1: number, f2: number, c2: number): number => // con los extremos dentro
  p[f2 + 1][c2 + 1] - p[f1][c2 + 1] - p[f2 + 1][c1] + p[f1][c1];
// @fin

const p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]]);
console.log(rectangulo(p, 1, 1, 2, 2));

export {};
