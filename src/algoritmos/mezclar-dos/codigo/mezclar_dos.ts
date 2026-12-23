// @mostrar
function mezclar(a: number[], b: number[]) {
  const sale: number[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) sale.push(a[i++]); // en un empate, primero el de a
    else sale.push(b[j++]);
  }
  while (i < a.length) sale.push(a[i++]); // solo una de las dos tiene algo
  while (j < b.length) sale.push(b[j++]);
  return sale;
}
// @fin

console.log(mezclar([2, 5, 8], [1, 4, 6, 9]).join(' '));

export {};
