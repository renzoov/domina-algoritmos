// @mostrar
function menosUno(xs: number[]): number[] {
  const sale: number[] = [];
  let antes = 1, despues = 1;
  for (let i = 0; i < xs.length; i++) {
    sale[i] = antes; // producto de los de su izquierda
    antes *= xs[i];
  }
  for (let i = xs.length - 1; i >= 0; i--) {
    sale[i] *= despues; // por el de los de su derecha
    despues *= xs[i];
  }
  return sale;
}
// @fin

console.log(menosUno([2, 3, 4, 5]).join(' '));

export {};
