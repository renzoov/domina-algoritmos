// @mostrar
function corte(cabe: number[][], inicio: number, fin: number): string[] {
  const n = cabe.length, resto = cabe.map((fila) => [...fila]);
  const empuja = (nodo: number, vistos: Set<number>): boolean => { // manda un litro, si hay camino
    vistos.add(nodo);
    if (nodo === fin) return true;
    for (let v = 0; v < n; v++) {
      if (resto[nodo][v] > 0 && !vistos.has(v) && empuja(v, vistos)) {
        resto[nodo][v]--;
        resto[v][nodo]++;
        return true;
      }
    }
    return false;
  };
  let lado = new Set<number>();
  while (empuja(inicio, lado)) lado = new Set();
  const cortadas: string[] = []; // en lado quedan los nodos a los que aún se llega
  for (let a = 0; a < n; a++) {
    for (let b = 0; b < n; b++) if (cabe[a][b] > 0 && lado.has(a) && !lado.has(b)) cortadas.push(`${a}-${b}`);
  }
  return cortadas;
}
// @fin

const g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
console.log(corte(g, 0, 5).join(' '));

export {};
