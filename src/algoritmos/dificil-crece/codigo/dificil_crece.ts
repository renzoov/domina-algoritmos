// @mostrar
type Coste = (n: number) => number;

function mayor(coste: Coste, limite: number): number { // el n más grande que aún cabe
  let n = 0;
  while (coste(n + 1) <= limite) n++;
  return n;
}

const factorial: Coste = (n) => (n < 2 ? 1 : n * factorial(n - 1));
const costes: Coste[] = [(n) => n ** 2, (n) => n ** 3, (n) => 2 ** n, factorial];
// @fin

console.log(costes.map((c) => mayor(c, 1e9)).join(' '));
console.log(costes.map((c) => mayor(c, 1e12)).join(' '));

export {};
