// @mostrar
function unicos(xs: number[]): number {
  let escribe = 0; // hasta aquí, la lista ya está limpia
  for (const x of xs) { // el que lee mira todos
    if (escribe === 0 || x !== xs[escribe - 1]) xs[escribe++] = x; // nuevo: se queda
  }
  return escribe; // cuántos valen
}
// @fin

const xs = [1, 1, 2, 2, 2, 5], n = unicos(xs);
console.log(n);
console.log(xs.slice(0, n).join(' '));

export {};
