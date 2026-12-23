// @mostrar
function kruskal(n: number, aristas: number[][]): number[] {
  const jefe = Array.from({ length: n }, (_, i) => i); // unión-búsqueda: cada nodo, su propio jefe
  const busca = (x: number): number => {
    while (jefe[x] !== x) x = jefe[x] = jefe[jefe[x]]; // acorta el camino
    return x;
  };
  const elegidas: number[] = [];
  for (const [a, b, precio] of [...aristas].sort((x, y) => x[2] - y[2])) { // de barata a cara
    const ra = busca(a), rb = busca(b);
    if (ra !== rb) { // une dos grupos distintos
      jefe[ra] = rb;
      elegidas.push(precio);
    }
  }
  return elegidas;
}
// @fin

const a = [[0, 1, 6], [0, 2, 5], [1, 2, 2], [1, 3, 7], [2, 3, 8], [2, 4, 9], [3, 4, 3], [3, 5, 4], [4, 5, 1]];
console.log(kruskal(6, a).join(' '));

export {};
