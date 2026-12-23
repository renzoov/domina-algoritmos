// @mostrar
function reinas(n: number): number[] {
  const columnas: number[] = []; // columnas[f] = dónde está la reina de la fila f
  function libre(c: number): boolean {
    const f = columnas.length;
    return columnas.every((q, g) => q !== c && Math.abs(q - c) !== f - g);
  }
  function poner(): boolean {
    if (columnas.length === n) return true; // todas puestas
    for (let c = 0; c < n; c++) {
      if (!libre(c)) continue;
      columnas.push(c); // elegir
      if (poner()) return true; // seguir
      columnas.pop(); // deshacer
    }
    return false; // en esta fila no cabe
  }
  poner();
  return columnas;
}
// @fin

console.log(reinas(4).join(' '));
console.log(reinas(8).join(' '));

export {};
