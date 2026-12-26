// @mostrar
function ganancia(precios: number[]): number {
  let tengo = -Infinity, vendo = -Infinity, libre = 0;
  for (const p of precios) {
    [tengo, vendo, libre] = [
      Math.max(tengo, libre - p), // la tenía, o la compro hoy
      tengo + p, // la vendo hoy
      Math.max(libre, vendo), // sigo sin nada, o descanso tras vender ayer
    ];
  }
  return Math.max(vendo, libre);
}
// @fin

console.log(ganancia([3, 5, 1, 4, 6, 2, 7]));

export {};
