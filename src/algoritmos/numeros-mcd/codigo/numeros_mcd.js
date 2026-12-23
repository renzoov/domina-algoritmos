// @mostrar
function mcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b]; // el divisor y el resto
  return a;
}

function mcm(a, b) {
  return a / mcd(a, b) * b; // dividir antes, para que no crezca
}
// @fin

console.log(mcd(48, 18));
console.log(mcm(48, 18));
