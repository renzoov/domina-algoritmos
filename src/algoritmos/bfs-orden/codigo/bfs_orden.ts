// @mostrar
function bfs(red: number[][], inicio: number): number[] {
  const vistos = new Set([inicio]);
  const cola = [inicio];
  // En vez de sacar del arreglo, que es lento, avanzamos con i
  for (let i = 0; i < cola.length; i++) {
    for (const v of red[cola[i]]) {
      if (!vistos.has(v)) {
        vistos.add(v); // se marca al entrar, no al salir
        cola.push(v);
      }
    }
  }
  return cola; // todos, en el orden en que entraron
}
// @fin

const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
console.log(bfs(g, 0).join(' '));

export {};
