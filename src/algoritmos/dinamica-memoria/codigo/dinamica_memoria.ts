// @mostrar
function fib(n: number): number {
  const apuntado: number[] = [];
  function calcula(k: number): number {
    if (k < 2) return k;
    if (apuntado[k] === undefined) { // la primera vez
      apuntado[k] = calcula(k - 1) + calcula(k - 2);
    }
    return apuntado[k]; // las demás, se lee
  }
  return calcula(n);
}
// @fin

console.log(fib(6));
console.log(fib(50));

export {};
