// @mostrar
function camaras(calles: [number, number][]): Set<number> {
  const puestas = new Set<number>();
  for (const [a, b] of calles) {
    if (!puestas.has(a) && !puestas.has(b)) puestas.add(a).add(b); // sin vigilar: en las dos puntas
  }
  return puestas;
}
// @fin

console.log([...camaras([[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]])].sort((a, b) => a - b).join(' '));

export {};
