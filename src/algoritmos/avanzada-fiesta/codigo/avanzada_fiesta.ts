// @mostrar
function fiesta(hijos: number[][], alegria: number[]): number {
  function mira(i: number): [number, number] { // devuelve dos números: si va i, y si no va
    let va = alegria[i], noVa = 0;
    for (const h of hijos[i]) {
      const [hVa, hNoVa] = mira(h);
      va += hNoVa; // si va el jefe, este se queda en casa
      noVa += Math.max(hVa, hNoVa); // si no, lo que más convenga
    }
    return [va, noVa];
  }
  return Math.max(...mira(0));
}
// @fin

const hijos = [[1, 2], [3, 4], [5], [], [], []];
const alegria = [3, 9, 4, 2, 3, 8];
console.log(fiesta(hijos, alegria));

export {};
