// @mostrar
function aplica(n: number, cambios: [number, number, number][]): number[] {
  const d = Array<number>(n + 1).fill(0); // un hueco más, para los que llegan al final
  for (const [desde, hasta, x] of cambios) {
    d[desde] += x; // aquí empieza
    d[hasta + 1] -= x; // aquí ya no
  }
  for (let i = 1; i < n; i++) d[i] += d[i - 1]; // sumas de prefijos: cada uno, con todo lo anterior
  return d.slice(0, n);
}
// @fin

console.log(aplica(6, [[1, 3, 2], [2, 5, 3], [0, 1, -1]]).join(' '));

export {};
