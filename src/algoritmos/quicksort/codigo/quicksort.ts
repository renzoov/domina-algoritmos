// @mostrar
function ordenar(lista: number[]): number[] {
  if (lista.length < 2) return lista;
  const resto = lista.slice(0, -1);
  const pivote = lista[lista.length - 1];
  const menores = resto.filter((x) => x < pivote);
  const mayores = resto.filter((x) => x >= pivote);
  return [...ordenar(menores), pivote, ...ordenar(mayores)];
}
// @fin

console.log(ordenar([6, 2, 8, 1, 7, 3, 4]).join(' '));

export {};
