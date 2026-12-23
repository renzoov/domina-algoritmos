// @mostrar
function factores(n: number): number[] {
  const primos: number[] = [];
  for (let p = 2; p * p <= n; p++) { // n va bajando, y la raíz también
    while (n % p === 0) {
      primos.push(p);
      n /= p;
    }
  }
  if (n > 1) primos.push(n); // lo que queda es primo
  return primos;
}
// @fin

console.log(factores(360).join(' '));
console.log(factores(84).join(' '));

export {};
