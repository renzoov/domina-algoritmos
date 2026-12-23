// @mostrar
function baraja(xs: number[], semilla: number): number[] {
  xs = [...xs];
  for (let i = xs.length - 1; i > 0; i--) { // del final al principio
    semilla = semilla * 48271 % 2147483647; // el siguiente número
    const j = semilla % (i + 1); // un puesto de 0 a i
    [xs[i], xs[j]] = [xs[j], xs[i]];
  }
  return xs;
}
// @fin

const xs = [1, 2, 3, 4, 5, 6];
console.log(baraja(xs, 2026).join(' '));

export {};
