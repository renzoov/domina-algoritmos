import { readFileSync } from 'node:fs';

// @mostrar
function busquedaBinaria(lista: number[], objetivo: number): number {
  let izquierda = 0, derecha = lista.length - 1; // @paso inicio
  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2); // @paso medio
    if (lista[medio] === objetivo) { // @paso comparar
      return medio; // @paso encontrado
    }
    if (lista[medio] < objetivo) {
      izquierda = medio + 1; // @paso subir
    } else {
      derecha = medio - 1; // @paso bajar
    }
  }
  return -1; // @paso noesta
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
for (const linea of readFileSync(0, 'utf8').split('\n')) {
  if (!linea.trim()) continue;
  const [objetivo, ...lista] = linea.trim().split(/\s+/).map(Number);
  console.log(busquedaBinaria(lista, objetivo));
}
