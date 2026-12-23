// @mostrar
function ordenar(lista: number[]): number[] {
  if (lista.length < 2) return lista; // uno solo ya está en orden
  const medio = Math.floor(lista.length / 2);
  return mezclar(ordenar(lista.slice(0, medio)), ordenar(lista.slice(medio)));
}

function mezclar(a: number[], b: number[]): number[] {
  const sale: number[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) sale.push(a[i++]);
    else sale.push(b[j++]);
  }
  return sale.concat(a.slice(i), b.slice(j));
}
// @fin

console.log(ordenar([6, 3, 8, 1, 7, 2, 5, 4]).join(' '));

export {};
