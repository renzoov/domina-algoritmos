// @mostrar
function grupos(red: number[][]): number[] {
  const alReves: number[][] = red.map(() => []);
  red.forEach((vecinos, a) => vecinos.forEach((b) => alReves[b].push(a)));

  const vistos = new Set<number>(), sale: number[] = [];
  const primera = (x: number): void => { // apunta cada nodo al salir
    vistos.add(x);
    for (const v of red[x]) if (!vistos.has(v)) primera(v);
    sale.push(x);
  };
  for (const x of red.keys()) if (!vistos.has(x)) primera(x);

  const grupo: number[] = new Array(red.length).fill(-1);
  let k = 0;
  for (const inicio of sale.reverse()) { // del último que salió al primero
    if (grupo[inicio] !== -1) continue;
    grupo[inicio] = k;
    const pila = [inicio];
    while (pila.length) { // con las flechas al revés
      for (const v of alReves[pila.pop()!]) {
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

const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
console.log(grupos(g).join(' '));

export {};
