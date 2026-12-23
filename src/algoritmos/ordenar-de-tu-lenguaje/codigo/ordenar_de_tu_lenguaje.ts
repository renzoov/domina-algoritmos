// @mostrar
function enOrden(lista: number[]): number[] {
  return lista.toSorted((a, b) => a - b); // una lista nueva
}
// @fin

const lista = [5, 10, 1, 9];
console.log(enOrden(lista).join(' '));
console.log(lista.join(' '));

export {};
