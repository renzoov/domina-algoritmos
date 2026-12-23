// @mostrar
function veces(n: number): number[] {
  const cuenta: number[] = Array(n + 1).fill(0);
  function fib(k: number): number { // fib tal como se define, sin memoria
    cuenta[k]++;
    return k < 2 ? k : fib(k - 1) + fib(k - 2);
  }
  fib(n);
  return cuenta;
}
// @fin

console.log(veces(6).join(' '));

export {};
