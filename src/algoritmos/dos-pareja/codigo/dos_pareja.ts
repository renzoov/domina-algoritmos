// @mostrar
function pareja(xs: number[], meta: number): [number, number] | null {
  let i = 0, j = xs.length - 1;
  while (i < j) { // dos elementos distintos
    const suma = xs[i] + xs[j];
    if (suma === meta) return [i, j];
    if (suma < meta) i++; // falta: el pequeño no sirve con nadie
    else j--; // sobra: el grande no sirve con nadie
  }
  return null;
}
// @fin

for (const meta of [10, 20]) console.log(pareja([1, 3, 4, 6, 8, 11], meta)?.join(' ') ?? 'no');

export {};
