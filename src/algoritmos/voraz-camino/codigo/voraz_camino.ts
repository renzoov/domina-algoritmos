// @mostrar
function voraz(monte: number[]): number { // los hijos de i son 2i + 1 y 2i + 2
  let i = 0, total = monte[0];
  while (2 * i + 2 < monte.length) {
    const izq = 2 * i + 1, der = 2 * i + 2;
    i = monte[izq] >= monte[der] ? izq : der; // el mayor de los dos que ve
    total += monte[i];
  }
  return total;
}

function mejor(monte: number[], i: number): number { // prueba los dos lados hasta el final
  if (i >= monte.length) return 0;
  return monte[i] + Math.max(mejor(monte, 2 * i + 1), mejor(monte, 2 * i + 2));
}
// @fin

const xs = [5, 9, 4, 1, 2, 3, 20];
console.log(voraz(xs));
console.log(mejor(xs, 0));

export {};
