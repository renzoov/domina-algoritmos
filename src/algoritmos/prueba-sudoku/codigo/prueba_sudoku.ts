// @mostrar
function sudoku(t: number[][]): string[] { // 0 = vacía
  const n = t.length, lado = Math.sqrt(n); // 2 en el de 4 × 4, 3 en el de 9 × 9
  function cabe(f: number, c: number, x: number): boolean {
    for (let i = 0; i < n; i++) {
      const cuadro = t[f - (f % lado) + Math.floor(i / lado)][c - (c % lado) + (i % lado)];
      if (t[f][i] === x || t[i][c] === x || cuadro === x) return false;
    }
    return true;
  }
  function rellenar(casilla: number): boolean {
    if (casilla === n * n) return true; // tablero lleno
    const f = Math.floor(casilla / n), c = casilla % n;
    if (t[f][c]) return rellenar(casilla + 1); // ya venía puesta
    for (let x = 1; x <= n; x++) {
      if (!cabe(f, c, x)) continue;
      t[f][c] = x; // elegir
      if (rellenar(casilla + 1)) return true; // seguir
      t[f][c] = 0; // deshacer
    }
    return false;
  }
  rellenar(0);
  return t.map((fila) => fila.join(''));
}
// @fin

const t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];
console.log(sudoku(t).join(' '));

export {};
