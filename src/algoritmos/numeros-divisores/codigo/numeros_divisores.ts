// @mostrar
function divisores(n: number): number[] {
  const pequenos: number[] = [], grandes: number[] = [];
  for (let d = 1; d * d <= n; d++) { // hasta la raíz
    if (n % d !== 0) continue;
    pequenos.push(d);
    if (d * d !== n) grandes.push(n / d); // la raíz, una sola vez
  }
  return [...pequenos, ...grandes.reverse()];
}
// @fin

console.log(divisores(36).join(' '));

export {};
