// @mostrar
function cuadrados(xs: number[]): number[] {
  const sale: number[] = Array(xs.length);
  let i = 0, j = xs.length - 1;
  for (let k = xs.length - 1; k >= 0; k--) { // se llena desde el final
    const x = Math.abs(xs[i]) > Math.abs(xs[j]) ? xs[i++] : xs[j--]; // el mayor está en una de las puntas
    sale[k] = x * x;
  }
  return sale;
}
// @fin

console.log(cuadrados([-7, -2, 0, 3, 5]).join(' '));

export {};
