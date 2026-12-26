// @mostrar
type Rato = [number, number];

function huecos(agendas: Rato[][]): Rato[] {
  const todas = agendas.flat().sort((a, b) => a[0] - b[0]); // juntas y en orden
  const libres: Rato[] = [];
  let ocupado = todas[0][1]; // hasta qué hora hay alguien ocupado
  for (const [desde, hasta] of todas) {
    if (desde > ocupado) libres.push([ocupado, desde]); // nadie hasta aquí: hueco
    ocupado = Math.max(ocupado, hasta); // el máximo: puede acabar antes
  }
  return libres;
}
// @fin

const r = huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]);
console.log(r.map((x) => x.join('-')).join(' '));

export {};
