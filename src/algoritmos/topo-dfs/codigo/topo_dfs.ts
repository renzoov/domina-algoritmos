// @mostrar
function orden(red: number[][]): number[] {
  const vistos = new Set<number>(), sale: number[] = [];
  const baja = (nodo: number): void => {
    vistos.add(nodo);
    for (const v of red[nodo]) {
      if (!vistos.has(v)) baja(v);
    }
    sale.push(nodo); // al salir: todo lo que va después ya está
  };
  for (const n of red.keys()) {
    if (!vistos.has(n)) baja(n);
  }
  return sale.reverse(); // se da la vuelta una sola vez
}
// @fin

const g = [[2], [2, 3], [4], [4], [5], []];
console.log(orden(g).join(' '));

export {};
