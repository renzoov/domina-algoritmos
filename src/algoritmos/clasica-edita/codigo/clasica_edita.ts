// @mostrar
function cambios(a: string, b: string): number {
  const t: number[][] = [];
  for (let f = 0; f <= a.length; f++) {
    t[f] = [f]; // hacia una palabra vacía: borrar todo
    for (let c = 1; c <= b.length; c++) {
      if (f === 0) t[f][c] = c; // desde una vacía: añadir todo
      else if (a[f - 1] === b[c - 1]) t[f][c] = t[f - 1][c - 1]; // iguales: gratis
      else t[f][c] = 1 + Math.min(t[f - 1][c - 1], t[f - 1][c], t[f][c - 1]); // cambiar, borrar o añadir
    }
  }
  return t[a.length][b.length];
}
// @fin

console.log(cambios('CASA', 'CALLE'));
console.log(cambios('PATO', 'GATOS'));

export {};
