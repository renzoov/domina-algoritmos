// @mostrar
function grupos(numeros: number[], meta: number): number[] { // todos positivos
  let hallados = 0, nodos = 0;
  function probar(k: number, suma: number, resto: number): void {
    nodos++;
    if (suma === meta) {
      hallados++;
      return;
    }
    if (suma > meta || suma + resto < meta) return; // se pasó, o ya no llega: se corta
    const x = numeros[k];
    probar(k + 1, suma + x, resto - x); // con x
    probar(k + 1, suma, resto - x); // sin x
  }
  probar(0, 0, numeros.reduce((a, b) => a + b, 0));
  return [hallados, nodos];
}
// @fin

const xs = [7, 5, 4, 2];
console.log(grupos(xs, 9).join(' '));

export {};
