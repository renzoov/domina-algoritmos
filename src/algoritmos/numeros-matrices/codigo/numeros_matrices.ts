// @mostrar
const M = 1_000_000_007n;

function por(a: bigint[][], b: bigint[][]): bigint[][] { // dos matrices de 2 × 2
  return a.map(([x, y]) => [(x * b[0][0] + y * b[1][0]) % M, (x * b[0][1] + y * b[1][1]) % M]);
}

function fibonacci(n: number): number {
  let r = [[1n, 0n], [0n, 1n]]; // la que no cambia nada, como el 1
  let b = [[1n, 1n], [1n, 0n]]; // un paso de Fibonacci
  while (n > 0) {
    if (n % 2 === 1) r = por(r, b);
    b = por(b, b);
    n = Math.floor(n / 2);
  }
  return Number(r[0][1]);
}
// @fin

console.log(fibonacci(10));
console.log(fibonacci(1000000000));

export {};
