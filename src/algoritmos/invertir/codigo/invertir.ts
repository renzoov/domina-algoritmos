import { readFileSync } from 'node:fs';

// @mostrar
function invertir(lista: number[]): number[] {
  let izquierda = 0;
  let derecha = lista.length - 1;
  while (izquierda < derecha) {
    [lista[izquierda], lista[derecha]] = [lista[derecha], lista[izquierda]];
    izquierda++;
    derecha--;
  }
  return lista;
}
// @fin

// Cada línea de la entrada trae una lista
for (const linea of readFileSync(0, 'utf8').split('\n')) {
  if (linea.trim()) console.log(invertir(linea.trim().split(/\s+/).map(Number)).join(' '));
}
