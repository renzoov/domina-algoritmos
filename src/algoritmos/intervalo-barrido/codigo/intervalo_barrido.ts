// @mostrar
type Par = [number, number];

function masGente(visitas: Par[]): Par {
  const cambios = visitas.flatMap(([entra, sale]): Par[] => [[entra, 1], [sale, -1]]);
  cambios.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // a la misma hora, primero el -1: salen antes
  let dentro = 0, mejor = 0, cuando = 0;
  for (const [hora, x] of cambios) {
    dentro += x;
    if (dentro > mejor) [mejor, cuando] = [dentro, hora];
  }
  return [mejor, cuando];
}
// @fin

console.log(masGente([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]]).join(' '));

export {};
