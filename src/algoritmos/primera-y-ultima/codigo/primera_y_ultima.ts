// @mostrar
function extremo(lista: number[], x: number, haciaIzquierda: boolean): number {
  let izq = 0, der = lista.length - 1, respuesta = -1;
  while (izq <= der) {
    const medio = Math.floor((izq + der) / 2);
    if (lista[medio] === x) {
      respuesta = medio; // se anota y se sigue
      if (haciaIzquierda) der = medio - 1;
      else izq = medio + 1;
    } else if (lista[medio] < x) izq = medio + 1;
    else der = medio - 1;
  }
  return respuesta;
}

const primera = (lista: number[], x: number) => extremo(lista, x, true);
const ultima = (lista: number[], x: number) => extremo(lista, x, false);
// @fin

const lista = [1, 3, 3, 3, 3, 5, 8, 9];
console.log(primera(lista, 3));
console.log(ultima(lista, 3));

export {};
