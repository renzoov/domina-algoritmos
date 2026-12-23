// @mostrar
function criba(n: number): number[] {
  const primo = Array(n + 1).fill(true);
  const primos: number[] = [];
  for (let p = 2; p <= n; p++) {
    if (!primo[p]) continue;
    primos.push(p);
    for (let m = p * p; m <= n; m += p) primo[m] = false; // lo de antes ya está tachado
  }
  return primos;
}
// @fin

console.log(criba(50).join(' '));

export {};
