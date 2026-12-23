// @mostrar
function elige(charlas: number[][]): string[] {
  const elegidas: string[] = [];
  let libre = 0; // desde cuándo estás libre
  for (const [inicio, fin] of [...charlas].sort((a, b) => a[1] - b[1])) { // la que antes acaba
    if (inicio >= libre) {
      elegidas.push(`${inicio}-${fin}`);
      libre = fin;
    }
  }
  return elegidas;
}
// @fin

const xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];
console.log(elige(xs).join(' '));

export {};
