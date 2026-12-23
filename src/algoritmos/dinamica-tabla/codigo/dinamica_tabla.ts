// @mostrar
function conTabla(n: number): number {
  const tabla = [0, 1];
  for (let i = 2; i <= n; i++) tabla[i] = tabla[i - 1] + tabla[i - 2];
  return tabla[n];
}

function conDos(n: number): number {
  let a = 0, b = 1; // fib(0) y fib(1)
  for (let i = 0; i < n; i++) [a, b] = [b, a + b]; // avanzan una casilla
  return a;
}
// @fin

console.log(conTabla(50));
console.log(conDos(50));

export {};
