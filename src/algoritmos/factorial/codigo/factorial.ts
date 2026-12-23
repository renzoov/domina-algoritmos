import { readFileSync } from 'node:fs';

// @mostrar
function factorial(n: number): number {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
// @fin

// Cada línea de la entrada trae un número
for (const linea of readFileSync(0, 'utf8').split('\n')) {
  if (linea.trim()) console.log(factorial(Number(linea)));
}
