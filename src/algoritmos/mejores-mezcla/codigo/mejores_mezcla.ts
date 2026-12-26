// @mostrar
function mezclar(listas: number[][]): number[] {
  const m = listas.filter((xs) => xs.length).map((xs) => ({ xs, i: 0 })); // una cabeza por lista
  const valor = (n: number) => m[n].xs[m[n].i];
  const hundir = (n: number): void => {
    for (let h; (h = 2 * n + 1) < m.length; n = h) {
      if (h + 1 < m.length && valor(h + 1) < valor(h)) h++;
      if (valor(n) <= valor(h)) return;
      [m[n], m[h]] = [m[h], m[n]];
    }
  };
  for (let n = m.length >> 1; n >= 0; n--) if (m.length) hundir(n);
  const sale: number[] = [];
  while (m.length) {
    sale.push(valor(0)); // la menor de todas
    if (++m[0].i === m[0].xs.length) { // esa lista se ha acabado
      const ultima = m.pop()!;
      if (m.length) m[0] = ultima;
    }
    if (m.length) hundir(0); // la siguiente de su lista busca su sitio
  }
  return sale;
}
// @fin

console.log(mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]]).join(' '));

export {};
