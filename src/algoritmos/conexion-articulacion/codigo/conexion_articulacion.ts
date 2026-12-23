// @mostrar
function puntos(red: number[][]): number[] {
  const entra: number[] = new Array(red.length).fill(0), bajo = [...entra];
  const criticos = new Set<number>();
  let reloj = 0;
  const baja = (x: number, padre: number): void => {
    entra[x] = bajo[x] = ++reloj;
    let hijos = 0;
    for (const v of red[x]) {
      if (entra[v]) {
        bajo[x] = Math.min(bajo[x], entra[v]);
        continue;
      }
      hijos++;
      baja(v, x);
      bajo[x] = Math.min(bajo[x], bajo[v]);
      if (padre !== -1 && bajo[v] >= entra[x]) criticos.add(x); // v no puede saltarse a x
    }
    if (padre === -1 && hijos > 1) criticos.add(x); // la raíz une varias ramas
  };
  for (const x of red.keys()) if (!entra[x]) baja(x, -1);
  return [...criticos].sort((a, b) => a - b);
}
// @fin

const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
console.log(puntos(g).join(' '));

export {};
