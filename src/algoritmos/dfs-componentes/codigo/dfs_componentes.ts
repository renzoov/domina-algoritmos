// @mostrar
function componentes(red: number[][]): number[] {
  const grupo = new Array(red.length).fill(-1); // -1: todavía sin grupo
  let k = 0;
  for (let inicio = 0; inicio < red.length; inicio++) {
    if (grupo[inicio] !== -1) continue; // ya lo alcanzó otro
    grupo[inicio] = k;
    const pila = [inicio];
    while (pila.length) { // todo lo que se alcanza es del grupo k
      for (const v of red[pila.pop()!]) {
        if (grupo[v] === -1) {
          grupo[v] = k;
          pila.push(v);
        }
      }
    }
    k++;
  }
  return grupo;
}
// @fin

const g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []];
console.log(componentes(g).join(' '));

export {};
