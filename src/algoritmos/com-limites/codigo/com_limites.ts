// @mostrar
function cabe(n: number, limite = 1e8): string {
  let f = 1;
  for (let i = 2; i <= n && f <= limite; i++) f *= i; // factorial, parando en cuanto se pasa
  if (f <= limite) return 'n!';
  if (n < 60 && 2 ** n <= limite) return '2^n';
  if (n ** 3 <= limite) return 'n^3';
  if (n ** 2 <= limite) return 'n^2';
  if (n * Math.log2(n) <= limite) return 'n log n';
  return n <= limite ? 'n' : 'log n';
}
// @fin

for (const n of [10, 20, 300, 5000, 1e5, 1e7, 1e9]) console.log(n, cabe(n));

export {};
