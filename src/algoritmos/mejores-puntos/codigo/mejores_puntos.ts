// @mostrar
type Punto = [number, number];

function cercanos(puntos: Punto[], k: number): Punto[] {
  const lejos = ([x, y]: Punto) => x * x + y * y; // sin raíz: el orden es el mismo
  const ps = [...puntos];
  let desde = 0, hasta = ps.length - 1;
  while (desde < hasta) {
    const pivote = lejos(ps[hasta]);
    let corte = desde;
    for (let i = desde; i < hasta; i++) { // los más cercanos que el pivote, delante
      if (lejos(ps[i]) < pivote) {
        [ps[i], ps[corte]] = [ps[corte], ps[i]];
        corte++;
      }
    }
    [ps[corte], ps[hasta]] = [ps[hasta], ps[corte]];
    if (corte === k) break; // delante quedan justo k
    if (corte < k) desde = corte + 1;
    else hasta = corte - 1;
  }
  return ps.slice(0, k);
}
// @fin

const r = cercanos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2);
console.log(r.sort((a, b) => a[0] - b[0]).map((p) => p.join(',')).join(' '));

export {};
