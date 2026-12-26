// @mostrar
function vidaMinima(sala: number[][]): number {
  const alto = sala.length, ancho = sala[0].length;
  const d: number[][] = sala.map(() => []); // d[f][c]: la vida con la que hay que entrar ahí
  for (let f = alto - 1; f >= 0; f--) { // desde el final hacia el principio
    for (let c = ancho - 1; c >= 0; c--) {
      const sale = f === alto - 1 && c === ancho - 1
        ? 1 // al final basta con salir con 1
        : Math.min(d[f + 1]?.[c] ?? Infinity, d[f][c + 1] ?? Infinity);
      d[f][c] = Math.max(1, sale - sala[f][c]); // nunca se puede entrar con menos de 1
    }
  }
  return d[0][0];
}
// @fin

console.log(vidaMinima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]));

export {};
