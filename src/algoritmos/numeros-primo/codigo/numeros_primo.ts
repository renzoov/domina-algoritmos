// @mostrar
function esPrimo(n: number): boolean {
  if (n < 4) return n > 1; // 2 y 3 sí; 0 y 1 no
  if (n % 2 === 0) return false; // el único par primo es el 2
  for (let d = 3; d * d <= n; d += 2) { // hasta la raíz, solo impares
    if (n % d === 0) return false;
  }
  return true;
}
// @fin

console.log(esPrimo(97) ? 'si' : 'no');
console.log(esPrimo(91) ? 'si' : 'no');
console.log(esPrimo(1) ? 'si' : 'no');

export {};
