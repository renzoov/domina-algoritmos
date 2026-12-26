// @mostrar
function salas(reuniones: [number, number][]): number {
  const empiezan = reuniones.map((r) => r[0]).sort((a, b) => a - b);
  const acaban = reuniones.map((r) => r[1]).sort((a, b) => a - b); // cada lista por su lado
  let hacenFalta = 0, libre = 0;
  for (const hora of empiezan) {
    if (hora >= acaban[libre]) libre++; // una ya ha acabado: se usa su sala
    else hacenFalta++; // todas ocupadas: una más
  }
  return hacenFalta;
}
// @fin

console.log(salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]));

export {};
