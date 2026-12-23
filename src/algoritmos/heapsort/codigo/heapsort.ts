// @mostrar
function heapsort(xs: number[]): void {
  const n = xs.length;
  for (let i = (n >> 1) - 1; i >= 0; i--) hundir(xs, i, n); // montículo de máximos
  for (let fin = n - 1; fin > 0; fin--) {
    [xs[0], xs[fin]] = [xs[fin], xs[0]]; // el mayor, a su sitio
    hundir(xs, 0, fin); // solo hasta fin
  }
}

function hundir(xs: number[], i: number, n: number): void {
  while (2 * i + 1 < n) {
    let h = 2 * i + 1;
    if (h + 1 < n && xs[h + 1] > xs[h]) h++; // el mayor de los dos hijos
    if (xs[i] >= xs[h]) break;
    [xs[i], xs[h]] = [xs[h], xs[i]];
    i = h;
  }
}
// @fin

const xs = [5, 9, 3, 7, 1, 8];
heapsort(xs);
console.log(xs.join(' '));

export {};
