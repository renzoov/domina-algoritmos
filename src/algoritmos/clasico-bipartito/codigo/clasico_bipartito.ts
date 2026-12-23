// @mostrar
function equipos(red: number[][]): number[] {
  const lado: number[] = new Array(red.length).fill(-1);
  for (const inicio of red.keys()) { // por si hay varios trozos
    if (lado[inicio] !== -1) continue;
    lado[inicio] = 0;
    const cola = [inicio];
    for (const x of cola) {
      for (const v of red[x]) {
        if (lado[v] === -1) {
          lado[v] = 1 - lado[x]; // el equipo contrario
          cola.push(v);
        } else if (lado[v] === lado[x]) {
          return []; // dos vecinos en el mismo equipo
        }
      }
    }
  }
  return lado;
}
// @fin

const g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
console.log(equipos(g).join(' '));

export {};
