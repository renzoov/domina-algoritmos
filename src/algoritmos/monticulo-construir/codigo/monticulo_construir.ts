// @mostrar
function construir(xs: number[]): void {
  // Las hojas ya cumplen: se empieza por el último padre
  for (let i = (xs.length >> 1) - 1; i >= 0; i--) hundir(xs, i);
}

function hundir(xs: number[], i: number): void {
  const n = xs.length;
  while (2 * i + 1 < n) {
    let h = 2 * i + 1;
    if (h + 1 < n && xs[h + 1] < xs[h]) h++;
    if (xs[i] <= xs[h]) break;
    [xs[i], xs[h]] = [xs[h], xs[i]];
    i = h;
  }
}
// @fin

const xs = [9, 7, 5, 3, 8, 2, 1];
construir(xs);
console.log(xs.join(' '));

export {};
