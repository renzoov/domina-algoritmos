// @mostrar
function kMayores(xs: number[], k: number): number[] {
  const m = xs.slice(0, k); // los k primeros, en un montículo de mínimos
  for (let i = (k >> 1) - 1; i >= 0; i--) hundir(m, i);
  for (const x of xs.slice(k)) {
    if (x > m[0]) { // gana al peor de los elegidos
      m[0] = x;
      hundir(m, 0);
    }
  }
  return m;
}

function hundir(m: number[], i: number): void {
  while (2 * i + 1 < m.length) {
    let h = 2 * i + 1;
    if (h + 1 < m.length && m[h + 1] < m[h]) h++;
    if (m[i] <= m[h]) break;
    [m[i], m[h]] = [m[h], m[i]];
    i = h;
  }
}
// @fin

console.log(kMayores([5, 2, 9, 4, 7, 1, 8], 3).join(' '));

export {};
