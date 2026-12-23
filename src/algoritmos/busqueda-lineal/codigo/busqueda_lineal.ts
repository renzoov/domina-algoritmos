// @mostrar
function buscar(lista: number[], buscado: number): number {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === buscado) return i;
  }
  return -1;
}
// @fin

const numeros = [7, 3, 8, 9, 2, 5];
console.log(buscar(numeros, 9));
console.log(buscar(numeros, 6));

export {};
