import { readFileSync } from 'node:fs';

// @mostrar
function rotar(lista: number[], k: number): number[] {
  const n = lista.length;
  if (n === 0) return lista;
  k = k % n;
  if (k === 0) return lista;
  invertir(lista, 0, n - 1);
  invertir(lista, 0, k - 1);
  invertir(lista, k, n - 1);
  return lista;
}

function invertir(lista: number[], desde: number, hasta: number): void {
  while (desde < hasta) {
    [lista[desde], lista[hasta]] = [lista[hasta], lista[desde]];
    desde++;
    hasta--;
  }
}
// @fin

// Cada línea trae cuántos lugares se rota y, después, la lista
for (const linea of readFileSync(0, 'utf8').trim().split('\n')) {
  const [k, ...lista] = linea.trim().split(/\s+/).map(Number);
  console.log(rotar(lista, k).join(' '));
}
