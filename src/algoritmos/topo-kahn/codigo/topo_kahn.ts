// @mostrar
function orden(red: number[][]): number[] {
  const faltan: number[] = new Array(red.length).fill(0); // flechas que le llegan a cada uno
  for (const v of red.flat()) faltan[v]++;
  const cola = [...red.keys()].filter((n) => faltan[n] === 0);
  for (let i = 0; i < cola.length; i++) {
    for (const v of red[cola[i]]) {
      faltan[v]--; // una espera menos
      if (faltan[v] === 0) cola.push(v);
    }
  }
  return cola.length === red.length ? cola : []; // vacío: hay un ciclo
}
// @fin

const g = [[2], [2, 3], [4], [4], [5], []];
console.log(orden(g).join(' '));

export {};
