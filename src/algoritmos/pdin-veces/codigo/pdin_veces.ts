// @mostrar
function formas(a: string, b: string): number {
  const t: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); // t[f][c]: c letras de b en f de a
  for (const fila of t) fila[0] = 1; // el texto vacío: tachándolo todo
  for (let f = 1; f <= a.length; f++) {
    for (let c = 1; c <= b.length; c++) {
      t[f][c] = t[f - 1][c]; // se tacha la última letra de a
      if (a[f - 1] === b[c - 1]) t[f][c] += t[f - 1][c - 1]; // o se usa
    }
  }
  return t[a.length][b.length];
}
// @fin

console.log(formas('casasa', 'casa'));

export {};
