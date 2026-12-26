// @mostrar
function masCorto(xs: number[], meta: number): number {
  let izq = 0, suma = 0, mejor = Infinity; // aún no hay ninguno
  for (let der = 0; der < xs.length; der++) {
    suma += xs[der];
    while (suma >= meta) { // mientras valga…
      mejor = Math.min(mejor, der - izq + 1); // …se apunta…
      suma -= xs[izq++]; // …y se intenta más corto
    }
  }
  return mejor === Infinity ? 0 : mejor;
}
// @fin

console.log(masCorto([1, 4, 2, 5, 1, 3], 7));
console.log(masCorto([1, 4, 2, 5, 1, 3], 100));

export {};
