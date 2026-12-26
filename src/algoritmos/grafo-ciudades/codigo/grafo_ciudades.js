// @mostrar
function grupos(n, cables) {
  const jefe = Array.from({ length: n }, (_, i) => i); // cada una manda en su grupo
  const raiz = (v) => {
    while (jefe[v] !== v) v = jefe[v] = jefe[jefe[v]]; // de paso, acorta el camino
    return v;
  };
  let cuantos = n;
  for (const [a, b] of cables) {
    const x = raiz(a), y = raiz(b);
    if (x === y) continue;
    jefe[x] = y; // une dos grupos distintos
    cuantos--;
  }
  return cuantos;
}

const mover = (n, cables) => (cables.length >= n - 1 ? grupos(n, cables) - 1 : -1);
// @fin

const cables = [[0, 1], [1, 2], [0, 2], [3, 4]];
console.log(grupos(5, cables), mover(5, cables));
