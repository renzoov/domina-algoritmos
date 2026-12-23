// @mostrar
// El montículo de la sección 27: saca el arreglo con el primer número más pequeño
class Monticulo {
  xs: [number, number][] = [];

  meter(x: [number, number]): void {
    let i = this.xs.push(x) - 1;
    for (let p = (i - 1) >> 1; i > 0 && this.xs[i][0] < this.xs[p][0]; p = (i - 1) >> 1) {
      [this.xs[i], this.xs[p]] = [this.xs[p], this.xs[i]];
      i = p;
    }
  }

  sacar(): [number, number] {
    const xs = this.xs, menor = xs[0], ultimo = xs.pop()!;
    if (xs.length) xs[0] = ultimo;
    for (let i = 0; ;) {
      let m = i;
      for (const h of [2 * i + 1, 2 * i + 2]) if (h < xs.length && xs[h][0] < xs[m][0]) m = h;
      if (m === i) return menor;
      [xs[i], xs[m]] = [xs[m], xs[i]];
      i = m;
    }
  }
}

function camino(red: number[][][], a: number, b: number): number[] {
  const dist: number[] = new Array(red.length).fill(Infinity);
  const padre: number[] = new Array(red.length).fill(-1);
  dist[a] = 0;
  const monticulo = new Monticulo();
  monticulo.meter([0, a]); // [distancia, nodo]
  while (monticulo.xs.length) {
    const [d, nodo] = monticulo.sacar();
    if (d > dist[nodo]) continue; // pareja vieja: ya había algo mejor
    if (nodo === b) break; // al salir, su distancia es definitiva
    for (const [v, peso] of red[nodo]) {
      if (d + peso < dist[v]) {
        dist[v] = d + peso;
        padre[v] = nodo;
        monticulo.meter([dist[v], v]);
      }
    }
  }
  if (dist[b] === Infinity) return [];
  const pasos = [b];
  while (pasos[0] !== a) pasos.unshift(padre[pasos[0]]);
  return pasos;
}
// @fin

const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];
console.log(camino(g, 0, 5).join(' '));

export {};
