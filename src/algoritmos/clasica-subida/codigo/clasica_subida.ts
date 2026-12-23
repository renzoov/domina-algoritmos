// @mostrar
function subida(xs: number[]): number {
  const d: number[] = []; // d[i]: la más larga que acaba justo en i
  for (let i = 0; i < xs.length; i++) {
    d[i] = 1;
    for (let j = 0; j < i; j++) if (xs[j] < xs[i]) d[i] = Math.max(d[i], d[j] + 1);
  }
  return Math.max(0, ...d);
}

function subidaRapida(xs: number[]): number {
  const finales: number[] = []; // finales[k]: el menor final de una subida de k + 1
  for (const x of xs) {
    let a = 0, b = finales.length; // búsqueda binaria del primero que no es menor que x
    while (a < b) {
      const m = (a + b) >> 1;
      if (finales[m] < x) a = m + 1;
      else b = m;
    }
    finales[a] = x; // sustituye, o añade si va al final
  }
  return finales.length;
}
// @fin

const xs = [3, 1, 4, 1, 5, 9, 2, 6];
console.log(subida(xs));
console.log(subidaRapida(xs));

export {};
