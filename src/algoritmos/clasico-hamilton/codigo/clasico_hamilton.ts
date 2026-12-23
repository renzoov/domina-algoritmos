// @mostrar
function vuelta(red: number[][]): number[] {
  const ruta = [0];
  const sigue = (): boolean => {
    const x = ruta[ruta.length - 1];
    if (ruta.length === red.length) return red[x].includes(0); // ¿se puede volver al principio?
    for (const v of red[x]) {
      if (ruta.includes(v)) continue;
      ruta.push(v); // se prueba
      if (sigue()) return true;
      ruta.pop(); // no era por ahí: se deshace
    }
    return false;
  };
  return sigue() ? ruta : [];
}
// @fin

const g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]];
console.log(vuelta(g).join(' '));

export {};
