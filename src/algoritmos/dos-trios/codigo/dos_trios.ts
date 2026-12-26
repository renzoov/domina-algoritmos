// @mostrar
function trios(datos: number[]): number[][] {
  const xs = [...datos].sort((a, b) => a - b), sale: number[][] = [];
  for (let f = 0; f < xs.length - 2; f++) { // el primero, fijo
    if (f > 0 && xs[f] === xs[f - 1]) continue; // ya se probó con este valor
    let i = f + 1, j = xs.length - 1;
    while (i < j) {
      const suma = xs[f] + xs[i] + xs[j];
      if (suma < 0) i++;
      else if (suma > 0) j--;
      else {
        sale.push([xs[f], xs[i], xs[j]]);
        do i++; while (i < j && xs[i] === xs[i - 1]); // salta los iguales
        j--;
      }
    }
  }
  return sale;
}
// @fin

for (const t of trios([2, -1, 0, 1, -1, 2, -3])) console.log(t.join(' '));

export {};
