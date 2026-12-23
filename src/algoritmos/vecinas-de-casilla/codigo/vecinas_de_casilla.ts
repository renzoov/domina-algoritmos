// @mostrar
const PASOS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // arriba, abajo, izquierda, derecha

function vecinas(filas: number, columnas: number, f: number, c: number): number[] {
  const r: number[] = [];
  for (const [df, dc] of PASOS) {
    const x = f + df, y = c + dc;
    if (x >= 0 && x < filas && y >= 0 && y < columnas) r.push(x * columnas + y); // ¿dentro?
  }
  return r;
}
// @fin

console.log(vecinas(4, 5, 1, 2).join(' '));
console.log(vecinas(4, 5, 0, 0).join(' '));

export {};
