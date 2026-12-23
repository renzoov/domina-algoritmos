// @mostrar
function mochila(cajas: number[][], caben: number): number { // una sola fila
  const d = Array(caben + 1).fill(0);
  for (const [kilos, valor] of cajas) {
    for (let c = caben; c >= kilos; c--) { // de derecha a izquierda
      d[c] = Math.max(d[c], valor + d[c - kilos]);
    }
  }
  return d[caben];
}

function comun(a: string, b: string): number { // dos filas: la de arriba y la que se escribe
  let arriba: number[] = Array(b.length + 1).fill(0);
  for (const x of a) {
    const fila = [0];
    for (let c = 1; c <= b.length; c++) {
      fila[c] = x === b[c - 1] ? arriba[c - 1] + 1 : Math.max(arriba[c], fila[c - 1]);
    }
    arriba = fila;
  }
  return arriba[b.length];
}
// @fin

const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];
console.log(mochila(cs, 7));
console.log(comun('GASTO', 'GATOS'));

export {};
