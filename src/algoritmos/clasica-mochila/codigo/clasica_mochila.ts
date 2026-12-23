// @mostrar
function mochila(cajas: number[][], caben: number): number { // cada caja: [kilos, valor]
  const t = [Array(caben + 1).fill(0)]; // sin cajas, todo vale 0
  for (const [kilos, valor] of cajas) {
    const arriba = t[t.length - 1];
    const fila = [...arriba]; // sin esta caja
    for (let c = kilos; c <= caben; c++) {
      const con = valor + arriba[c - kilos]; // con ella, y lo mejor en el resto
      fila[c] = Math.max(fila[c], con);
    }
    t.push(fila);
  }
  return t[cajas.length][caben];
}
// @fin

const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];
console.log(mochila(cs, 7));

export {};
