// @mostrar
const producto = (a: number[], b: number[]): number => a.reduce((s, x, i) => s + x * b[i], 0);
const parecido = (a: number[], b: number[]): number => producto(a, b) / Math.sqrt(producto(a, a) * producto(b, b)); // 1: mismos gustos

const mejor = (xs: number[], puntos: (x: number) => number): number => xs.reduce((a, b) => (puntos(b) > puntos(a) ? b : a));

function recomienda(notas: number[][], yo: number): [number, number] {
  const otro = mejor([...notas.keys()].filter((u) => u !== yo), (u) => parecido(notas[yo], notas[u]));
  const nuevas = [...notas[yo].keys()].filter((p) => notas[yo][p] === 0); // las que no he visto
  return [otro, mejor(nuevas, (p) => notas[otro][p])];
}
// @fin

const notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]];
const [otro, pelicula] = recomienda(notas, 0);
console.log(otro, Math.floor(parecido(notas[0], notas[otro]) * 100), pelicula);

export {};
