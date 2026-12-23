import { readFileSync } from 'node:fs';

// @mostrar
function mayor(lista: number[]): number {
  let candidato = lista[0];
  for (const numero of lista) {
    if (numero > candidato) {
      candidato = numero;
    }
  }
  return candidato;
}
// @fin

// Cada línea de la entrada trae una lista
for (const linea of readFileSync(0, 'utf8').split('\n')) {
  if (linea.trim()) console.log(mayor(linea.trim().split(/\s+/).map(Number)));
}
