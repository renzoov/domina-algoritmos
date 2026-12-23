// @mostrar
function caminos(cabe: number[][], inicio: number, fin: number): number[] {
  const resto = cabe.map((fila) => [...fila]), pasan: number[] = [];
  while (true) {
    const viene: number[] = new Array(cabe.length).fill(-1); // BFS: de dónde se llegó a cada nodo
    viene[inicio] = inicio;
    const cola = [inicio];
    for (const nodo of cola) {
      resto[nodo].forEach((hueco, v) => {
        if (hueco > 0 && viene[v] < 0) {
          viene[v] = nodo;
          cola.push(v);
        }
      });
    }
    if (viene[fin] < 0) return pasan; // ya no hay camino con hueco
    let pasa = Infinity;
    for (let v = fin; v !== inicio; v = viene[v]) pasa = Math.min(pasa, resto[viene[v]][v]); // el más estrecho
    for (let v = fin; v !== inicio; v = viene[v]) {
      resto[viene[v]][v] -= pasa;
      resto[v][viene[v]] += pasa; // se apunta la vuelta
    }
    pasan.push(pasa);
  }
}
// @fin

const g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
console.log(caminos(g, 0, 5).join(' '));

export {};
