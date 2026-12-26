// @mostrar
function potencia(base: number, exp: number, p: number): number { // base^exp, y el resto entre p
  let sale = 1;
  while (exp) {
    if (exp % 2) sale = (sale * base) % p;
    base = (base * base) % p;
    exp = Math.floor(exp / 2);
  }
  return sale;
}

const p = 23, g = 5; // públicos: los conoce todo el mundo
const secretoAna = 6, secretoLuis = 15; // no salen nunca de casa
const enviaAna = potencia(g, secretoAna, p), enviaLuis = potencia(g, secretoLuis, p); // esto sí se ve pasar
const claveAna = potencia(enviaLuis, secretoAna, p);
const claveLuis = potencia(enviaAna, secretoLuis, p);
// @fin

console.log(enviaAna, enviaLuis);
console.log(claveAna, claveLuis);

export {};
