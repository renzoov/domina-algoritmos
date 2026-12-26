// @mostrar
function pares(numeros: number[], k: number): number {
  const vistos: number[] = Array(k).fill(0); // cuántos han pasado con cada resto
  let total = 0;
  for (const x of numeros) {
    const r = x % k;
    total += vistos[(k - r) % k]; // los que completan a x
    vistos[r]++;
  }
  return total;
}
// @fin

console.log(pares([3, 1, 4, 1, 5, 9, 2, 6], 5));
console.log(pares(Array.from({ length: 200000 }, (_, i) => i + 1), 5));

export {};
