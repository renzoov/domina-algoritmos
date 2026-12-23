// @mostrar
// Devuelve la lista en orden y cuántas inversiones tenía
function contar(lista: number[]): { sale: number[]; total: number } {
  if (lista.length < 2) return { sale: lista, total: 0 };
  const medio = Math.floor(lista.length / 2);
  const a = contar(lista.slice(0, medio)), b = contar(lista.slice(medio));
  const sale: number[] = [];
  let total = a.total + b.total, i = 0, j = 0;
  while (i < a.sale.length && j < b.sale.length) {
    if (a.sale[i] <= b.sale[j]) sale.push(a.sale[i++]);
    else {
      sale.push(b.sale[j++]);
      total += a.sale.length - i; // adelanta a todos los que quedan en a
    }
  }
  return { sale: sale.concat(a.sale.slice(i), b.sale.slice(j)), total };
}
// @fin

console.log(contar([5, 2, 4, 1, 3]).total);
console.log(contar([1, 2, 3]).total);

export {};
