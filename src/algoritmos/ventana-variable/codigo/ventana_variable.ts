// @mostrar
function masLargo(xs: number[], limite: number): number {
  let izq = 0, suma = 0, mejor = 0;
  for (let der = 0; der < xs.length; der++) {
    suma += xs[der]; // entra uno por la derecha
    while (suma > limite) suma -= xs[izq++]; // mientras no valga, sale uno por la izquierda
    mejor = Math.max(mejor, der - izq + 1); // aquí la ventana siempre vale
  }
  return mejor;
}
// @fin

console.log(masLargo([3, 1, 2, 1, 4, 1, 1], 7));

export {};
