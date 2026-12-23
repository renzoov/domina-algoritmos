// @mostrar
function cercanos(puntos: number[][]): number { // vienen ordenados por x
  if (puntos.length < 2) return Infinity;
  const medio = Math.floor(puntos.length / 2), linea = puntos[medio][0];
  let mejor = Math.min(cercanos(puntos.slice(0, medio)), cercanos(puntos.slice(medio)));
  const franja = puntos.filter((p) => (p[0] - linea) ** 2 < mejor);
  franja.sort((a, b) => a[1] - b[1]); // de arriba abajo
  for (let i = 0; i < franja.length; i++) {
    for (let j = i + 1; j < franja.length; j++) {
      const dx = franja[i][0] - franja[j][0], dy = franja[i][1] - franja[j][1];
      if (dy * dy >= mejor) break; // los siguientes están aún más lejos
      mejor = Math.min(mejor, dx * dx + dy * dy);
    }
  }
  return mejor;
}
// @fin

const p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];
console.log(cercanos(p));

export {};
