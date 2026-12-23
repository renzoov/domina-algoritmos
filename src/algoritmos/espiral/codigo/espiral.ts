import { readFileSync } from 'node:fs';

// @mostrar
function espiral(matriz: number[][]): number[] {
  const resultado: number[] = [];
  let arriba = 0;
  let abajo = matriz.length - 1;
  let izquierda = 0;
  let derecha = matriz[0].length - 1;
  while (arriba <= abajo && izquierda <= derecha) {
    for (let c = izquierda; c <= derecha; c++) resultado.push(matriz[arriba][c]);
    arriba++;
    for (let f = arriba; f <= abajo; f++) resultado.push(matriz[f][derecha]);
    derecha--;
    if (arriba <= abajo) {
      for (let c = derecha; c >= izquierda; c--) resultado.push(matriz[abajo][c]);
      abajo--;
    }
    if (izquierda <= derecha) {
      for (let f = abajo; f >= arriba; f--) resultado.push(matriz[f][izquierda]);
      izquierda++;
    }
  }
  return resultado;
}
// @fin

// Cada línea trae las filas, las columnas y los números de la matriz
for (const linea of readFileSync(0, 'utf8').trim().split('\n')) {
  const [filas, columnas, ...numeros] = linea.trim().split(/\s+/).map(Number);
  console.log(espiral(Array.from({ length: filas }, (_, f) => numeros.slice(f * columnas, (f + 1) * columnas))).join(' '));
}
