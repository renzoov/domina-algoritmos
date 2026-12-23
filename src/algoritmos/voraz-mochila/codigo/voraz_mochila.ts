// @mostrar
function llena(sacos: number[][], caben: number): number { // cada saco: [valor, kilos]
  let total = 0;
  for (const [valor, kilos] of [...sacos].sort((a, b) => b[0] / b[1] - a[0] / a[1])) {
    const lleva = Math.min(kilos, caben); // entero, o el trozo que quepa
    total += (valor * lleva) / kilos;
    caben -= lleva;
  }
  return total;
}
// @fin

const xs = [[50, 5], [40, 2], [18, 6], [60, 4]];
console.log(llena(xs, 10));

export {};
