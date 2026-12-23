// @mostrar
function camino(red: number[][], a: number, b: number): number[] {
  const padre = new Array(red.length).fill(-1); // quién descubrió a cada uno
  padre[a] = a;
  const cola = [a];
  for (let i = 0; i < cola.length && padre[b] === -1; i++) {
    for (const v of red[cola[i]]) {
      if (padre[v] === -1) {
        padre[v] = cola[i];
        cola.push(v);
      }
    }
  }
  if (padre[b] === -1) return []; // no se puede llegar
  const pasos = [b];
  while (b !== a) { // del final al principio
    b = padre[b];
    pasos.push(b);
  }
  return pasos.reverse();
}
// @fin

const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
console.log(camino(g, 0, 5).join(' '));
console.log(camino(g, 5, 6).join(' '));

export {};
