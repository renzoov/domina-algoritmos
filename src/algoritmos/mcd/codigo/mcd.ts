import { readFileSync } from 'node:fs';

// @mostrar
function mcd(a: number, b: number): number {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
// @fin

// Cada línea de la entrada trae dos números
for (const linea of readFileSync(0, 'utf8').split('\n')) {
  if (!linea.trim()) continue;
  const [a, b] = linea.trim().split(/\s+/).map(Number);
  console.log(mcd(a, b));
}
