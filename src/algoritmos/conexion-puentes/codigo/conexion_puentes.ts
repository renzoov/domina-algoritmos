// @mostrar
function puentes(red: number[][]): string[] {
  const entra: number[] = new Array(red.length).fill(0), bajo = [...entra];
  const encontrados: string[] = [];
  let reloj = 0;
  const baja = (x: number, padre: number): void => {
    entra[x] = bajo[x] = ++reloj;
    for (const v of red[x]) {
      if (v === padre) continue; // la arista por la que se llegó
      if (entra[v]) {
        bajo[x] = Math.min(bajo[x], entra[v]); // otro camino hacia arriba
        continue;
      }
      baja(v, x);
      bajo[x] = Math.min(bajo[x], bajo[v]);
      if (bajo[v] > entra[x]) encontrados.push(`${x}-${v}`); // desde v no se sube ni hasta x
    }
  };
  for (const x of red.keys()) if (!entra[x]) baja(x, -1);
  return encontrados;
}
// @fin

const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
console.log(puentes(g).join(' '));

export {};
