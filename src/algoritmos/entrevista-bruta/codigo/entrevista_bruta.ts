// @mostrar
function seguidos(xs: number[]): number {
  let mejor = 0;
  for (const x of xs) { // cada número puede ser el comienzo
    let largo = 1;
    while (xs.includes(x + largo)) largo++; // ¡esto recorre la lista entera!
    mejor = Math.max(mejor, largo);
  }
  return mejor;
}
// @fin

console.log(seguidos([8, 3, 20, 5, 4, 6]));

export {};
