// @mostrar
function seguidos(xs: number[]): number {
  const hay = new Set(xs); // mirar si está: O(1)
  let mejor = 0;
  for (const x of hay) {
    if (hay.has(x - 1)) continue; // no es un comienzo: ya se contará desde antes
    let largo = 1;
    while (hay.has(x + largo)) largo++;
    mejor = Math.max(mejor, largo);
  }
  return mejor;
}
// @fin

console.log(seguidos([8, 3, 20, 5, 4, 6]));

export {};
