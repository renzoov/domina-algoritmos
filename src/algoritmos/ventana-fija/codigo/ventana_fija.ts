// @mostrar
function mejorSuma(xs: number[], k: number): number {
  let suma = 0;
  for (let i = 0; i < k; i++) suma += xs[i]; // la primera ventana, entera
  let mejor = suma;
  for (let i = k; i < xs.length; i++) {
    suma += xs[i] - xs[i - k]; // entra uno y sale otro
    mejor = Math.max(mejor, suma);
  }
  return mejor;
}
// @fin

console.log(mejorSuma([2, 1, 5, 1, 3, 2], 3));

export {};
