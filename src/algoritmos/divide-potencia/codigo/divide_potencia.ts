// @mostrar
function potencia(base: number, n: number): number {
  if (n === 0) return 1;
  const mitad = potencia(base, Math.floor(n / 2)); // una sola llamada
  const cuadrado = mitad * mitad;
  return n % 2 ? cuadrado * base : cuadrado; // impar: falta una
}
// @fin

console.log(potencia(3, 13));
console.log(potencia(2, 20));

export {};
