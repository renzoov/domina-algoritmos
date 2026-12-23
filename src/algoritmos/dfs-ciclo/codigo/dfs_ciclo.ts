// @mostrar
const NUEVO = 0, EN_MARCHA = 1, TERMINADO = 2;

function hayCiclo(red: number[][]): boolean {
  const estado: number[] = new Array(red.length).fill(NUEVO);
  const baja = (nodo: number): boolean => {
    estado[nodo] = EN_MARCHA;
    for (const v of red[nodo]) {
      if (estado[v] === EN_MARCHA) return true; // está en el camino que nos trajo aquí
      if (estado[v] === NUEVO && baja(v)) return true;
    }
    estado[nodo] = TERMINADO;
    return false;
  };
  return red.some((_, n) => estado[n] === NUEVO && baja(n));
}
// @fin

const g = [[1], [2, 3], [4], [4], [1]];
const h = [[1], [2, 3], [4], [4], []];
console.log(hayCiclo(g) ? 'si' : 'no');
console.log(hayCiclo(h) ? 'si' : 'no');

export {};
