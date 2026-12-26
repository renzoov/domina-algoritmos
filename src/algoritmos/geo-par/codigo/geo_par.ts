// @mostrar
type Punto = [number, number];

function masCercanos(puntos: Punto[]): number { // conviene barajarlos antes
  let mejor = Infinity;
  let rejilla = new Map<string, Punto[]>();
  const indice = (v: number) => (mejor === Infinity ? 0 : Math.floor(v / Math.sqrt(mejor))); // el lado es la mejor distancia
  const mete = ([x, y]: Punto): void => {
    const llave = indice(x) + ',' + indice(y);
    if (!rejilla.has(llave)) rejilla.set(llave, []);
    rejilla.get(llave)!.push([x, y]);
  };
  for (const [i, [x, y]] of puntos.entries()) {
    let d = mejor;
    for (let cx = indice(x) - 1; cx <= indice(x) + 1; cx++)
      for (let cy = indice(y) - 1; cy <= indice(y) + 1; cy++)
        for (const [qx, qy] of rejilla.get(cx + ',' + cy) ?? []) d = Math.min(d, (x - qx) ** 2 + (y - qy) ** 2);
    if (d === 0) return 0; // dos en el mismo sitio
    if (d < mejor) { // mejora: rejilla nueva, más fina
      mejor = d;
      rejilla = new Map();
      puntos.slice(0, i).forEach(mete);
    }
    mete([x, y]);
  }
  return mejor;
}
// @fin

console.log(masCercanos([[1, 1], [8, 6], [3, 7], [7, 1], [4, 4], [5, 3], [9, 9]]));

export {};
