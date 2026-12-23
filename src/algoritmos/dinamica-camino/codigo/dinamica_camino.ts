// @mostrar
function camino(precio: number[][]): string {
  const d = precio.map((fila) => [...fila]); // 1. la tabla, como siempre
  const lee = (f: number, c: number) => (f < 0 || c < 0 ? Infinity : d[f][c]);
  for (let f = 0; f < d.length; f++) {
    for (let c = 0; c < d[0].length; c++) {
      if (f + c > 0) d[f][c] += Math.min(lee(f - 1, c), lee(f, c - 1));
    }
  }
  let f = d.length - 1, c = d[0].length - 1, pasos = ''; // 2. desde el final, hacia atrás
  while (f + c > 0) {
    if (lee(f - 1, c) <= lee(f, c - 1)) {
      pasos = 'A' + pasos; // se vino de arriba
      f--;
    } else {
      pasos = 'D' + pasos; // se vino de la izquierda
      c--;
    }
  }
  return pasos;
}
// @fin

const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];
console.log(camino(t));

export {};
