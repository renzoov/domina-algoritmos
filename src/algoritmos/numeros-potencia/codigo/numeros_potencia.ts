// @mostrar
function potencia(base: number, n: number, m: number): number {
  const mod = BigInt(m); // el producto no cabe en un número normal
  let r = 1n, b = BigInt(base) % mod;
  while (n > 0) {
    if (n % 2 === 1) r = r * b % mod; // este bit de n hace falta
    b = b * b % mod; // la siguiente: al cuadrado
    n = Math.floor(n / 2);
  }
  return Number(r);
}
// @fin

console.log(potencia(7, 13, 11));
console.log(potencia(2, 1000000, 1000000007));

export {};
