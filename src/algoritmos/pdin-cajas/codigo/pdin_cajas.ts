// @mostrar
function cajas(medidas: [number, number][]): number {
  const orden = [...medidas].sort((a, b) => a[0] - b[0] || b[1] - a[1]); // ancho igual: la más alta, antes
  const finales: number[] = []; // finales[k]: el menor alto que cierra una fila de k + 1
  for (const [, alto] of orden) {
    let a = 0, b = finales.length;
    while (a < b) { // el primer final que no es menor
      const m = (a + b) >> 1;
      if (finales[m] < alto) a = m + 1;
      else b = m;
    }
    finales[a] = alto; // mejora un final, o alarga
  }
  return finales.length;
}
// @fin

console.log(cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]));

export {};
