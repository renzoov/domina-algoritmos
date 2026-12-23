// @mostrar
function termina(red: number[][], dura: number[]): number[] {
  const faltan: number[] = new Array(red.length).fill(0);
  for (const v of red.flat()) faltan[v]++;
  const fin = [...dura]; // si no espera a nadie, acaba en lo que dura
  const cola = [...red.keys()].filter((n) => faltan[n] === 0);
  for (let i = 0; i < cola.length; i++) {
    const nodo = cola[i]; // su fin ya es definitivo
    for (const v of red[nodo]) {
      fin[v] = Math.max(fin[v], fin[nodo] + dura[v]); // espera al más tardío
      if (--faltan[v] === 0) cola.push(v);
    }
  }
  return fin;
}
// @fin

const g = [[2], [2, 3], [4], [4], [5], []];
const d = [3, 2, 4, 1, 2, 5];
console.log(termina(g, d).join(' '));

export {};
