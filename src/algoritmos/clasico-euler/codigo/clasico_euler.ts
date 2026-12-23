// @mostrar
function recorrido(lineas: number[][]): number[] { // lineas[a][b]: cuántas unen a con b
  const quedan = lineas.map((fila) => [...fila]);
  const impares = [...lineas.keys()].filter((x) => lineas[x].reduce((a, b) => a + b, 0) % 2);
  if (impares.length > 2) return []; // imposible
  const pila = [impares[0] ?? 0], camino: number[] = [];
  while (pila.length) {
    const x = pila[pila.length - 1];
    const v = quedan[x].findIndex((c) => c > 0);
    if (v === -1) {
      camino.push(pila.pop()!); // sin salida: se apunta y se retrocede
    } else {
      quedan[x][v]--; // se borra la línea en los dos sentidos
      quedan[v][x]--;
      pila.push(v);
    }
  }
  return camino;
}
// @fin

const g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]];
console.log(recorrido(g).join(' '));

export {};
