// @mostrar
function resta(a: number, b: number, m: number): number {
  return ((a - b) % m + m) % m; // el resto puede salir negativo: se suma una vuelta
}

function inverso(a: number, m: number): number {
  let [r, r2] = [m, a % m]; // los restos de Euclides
  let [t, t2] = [0, 1]; // cuántas veces a hay en cada resto
  while (r2 !== 0) {
    const q = Math.floor(r / r2);
    [r, r2] = [r2, r - q * r2];
    [t, t2] = [t2, t - q * t2];
  }
  return (t + m) % m; // solo si el último resto, r, es 1
}
// @fin

console.log(resta(3, 8, 12));
console.log(inverso(3, 11));

export {};
