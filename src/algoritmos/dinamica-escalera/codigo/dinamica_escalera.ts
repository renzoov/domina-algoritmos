// @mostrar
function escalera(n: number, saltos: number[]): number {
  const maneras = [1]; // al suelo se llega de una manera
  for (let i = 1; i <= n; i++) {
    maneras[i] = 0;
    for (const s of saltos) {
      if (s <= i) maneras[i] += maneras[i - s]; // el último salto fue de s
    }
  }
  return maneras[n];
}
// @fin

const xs = [1, 2];
const ys = [1, 2, 3];
console.log(escalera(8, xs));
console.log(escalera(8, ys));

export {};
