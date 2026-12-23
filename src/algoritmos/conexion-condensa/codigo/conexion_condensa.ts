// @mostrar
function condensa(red: number[][], grupo: number[]): string[] {
  const flechas = new Set<string>(); // no repite, y recuerda el orden
  red.forEach((vecinos, a) => {
    for (const b of vecinos) {
      if (grupo[a] !== grupo[b]) flechas.add(`${grupo[a]}-${grupo[b]}`); // las de dentro sobran
    }
  });
  return [...flechas];
}
// @fin

const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
const c = [0, 0, 0, 1, 1, 1, 2, 2];
console.log(condensa(g, c).join(' '));

export {};
