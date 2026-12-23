// @mostrar
function mcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b]; // el divisor y el resto
  return a;
}

function mcm(a: number, b: number): number {
  return a / mcd(a, b) * b; // dividir antes, para que no crezca
}
// @fin

console.log(mcd(48, 18));
console.log(mcm(48, 18));

export {};
