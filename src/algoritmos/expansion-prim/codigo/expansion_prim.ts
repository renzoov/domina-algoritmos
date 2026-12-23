// @mostrar
function prim(red: number[][][]): number[] {
  const cable: number[] = new Array(red.length).fill(Infinity); // el más barato hasta la zona
  cable[0] = 0;
  const fuera = new Set(red.keys()), elegidas: number[] = [];
  while (fuera.size) {
    let nodo = -1;
    for (const x of fuera) if (nodo < 0 || cable[x] < cable[nodo]) nodo = x;
    fuera.delete(nodo); // entra en la zona
    if (nodo !== 0) elegidas.push(cable[nodo]);
    for (const [v, precio] of red[nodo]) {
      if (fuera.has(v)) cable[v] = Math.min(cable[v], precio); // solo el precio, sin sumar
    }
  }
  return elegidas;
}
// @fin

const g = [[[1, 6], [2, 5]], [[0, 6], [2, 2], [3, 7]], [[0, 5], [1, 2], [3, 8], [4, 9]], [[1, 7], [2, 8], [4, 3], [5, 4]], [[2, 9], [3, 3], [5, 1]], [[3, 4], [4, 1]]];
console.log(prim(g).join(' '));

export {};
