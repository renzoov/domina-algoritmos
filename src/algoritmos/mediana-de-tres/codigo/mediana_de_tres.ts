// @mostrar
// La posición de la mediana entre el primero, el medio y el último
function elegir(lista: number[]): number {
  let a = 0, b = Math.floor(lista.length / 2);
  const c = lista.length - 1;
  if (lista[a] > lista[b]) [a, b] = [b, a];
  if (lista[b] > lista[c]) b = lista[c] > lista[a] ? c : a;
  return b;
}
// @fin

console.log(elegir([9, 2, 5, 7, 4]));
console.log(elegir([1, 2, 3, 4, 5]));

export {};
