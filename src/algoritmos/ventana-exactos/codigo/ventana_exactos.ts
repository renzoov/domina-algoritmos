// @mostrar
function hasta(xs: number[], k: number): number { // tramos con k distintos o menos
  const dentro = new Map<number, number>();
  let izq = 0, total = 0;
  for (let der = 0; der < xs.length; der++) {
    dentro.set(xs[der], (dentro.get(xs[der]) ?? 0) + 1);
    while (dentro.size > k) {
      const x = xs[izq++], n = dentro.get(x)! - 1;
      if (n) dentro.set(x, n);
      else dentro.delete(x); // sin esto, seguiría contando
    }
    total += der - izq + 1; // los que acaban aquí
  }
  return total;
}

const justo = (xs: number[], k: number): number => hasta(xs, k) - hasta(xs, k - 1); // exactamente k
// @fin

console.log(justo([1, 1, 2, 3, 3], 2));

export {};
