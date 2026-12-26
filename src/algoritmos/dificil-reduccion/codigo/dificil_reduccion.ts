// @mostrar
function todosAmigos(son: boolean[][], k: number): number[] | null { // un grupo de k en el que todos se conocen
  for (let m = 0; m < 2 ** son.length; m++) {
    const g = [...son.keys()].filter((i) => (m >> i) & 1);
    if (g.length === k && g.every((a) => g.every((b) => a === b || son[a][b]))) return g;
  }
  return null;
}

const nadieSeConoce = (son: boolean[][], k: number): number[] | null => // no se resuelve: se traduce
  todosAmigos(son.map((fila) => fila.map((x) => !x)), k);
// @fin

const son: boolean[][] = Array.from({ length: 6 }, () => Array(6).fill(false));
for (const [a, b] of [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]) son[a][b] = son[b][a] = true;
console.log(todosAmigos(son, 3)!.join(' '));
console.log(nadieSeConoce(son, 2)!.join(' '));

export {};
