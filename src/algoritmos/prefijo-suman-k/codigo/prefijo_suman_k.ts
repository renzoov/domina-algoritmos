// @mostrar
function cuantos(xs: number[], k: number): number {
  const vistos = new Map([[0, 1]]); // antes de empezar, la suma es 0
  let suma = 0, total = 0;
  for (const x of xs) {
    suma += x;
    total += vistos.get(suma - k) ?? 0; // comienzos que dejan justo k
    vistos.set(suma, (vistos.get(suma) ?? 0) + 1);
  }
  return total;
}
// @fin

console.log(cuantos([2, 3, -1, 4, 1, -2], 4));

export {};
