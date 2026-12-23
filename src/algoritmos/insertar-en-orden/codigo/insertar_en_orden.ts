// @mostrar
function donde(lista: number[], x: number): number {
  let izq = 0, der = lista.length - 1;
  while (izq <= der) {
    const medio = Math.floor((izq + der) / 2);
    if (lista[medio] < x) izq = medio + 1;
    else der = medio - 1;
  }
  return izq; // el primero que no es menor que x
}

function insertar(lista: number[], x: number): void {
  lista.splice(donde(lista, x), 0, x);
}
// @fin

const lista = [2, 5, 8, 12];
console.log(donde(lista, 6));
for (const x of [6, 20]) insertar(lista, x);
console.log(lista.join(' '));

export {};
