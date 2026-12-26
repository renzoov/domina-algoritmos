// @mostrar
type Cita = [number, number];

function primerChoque(citas: Cita[]): [Cita, Cita] | null {
  const orden = [...citas].sort((a, b) => a[0] - b[0]); // por la hora de empezar
  for (let i = 1; i < orden.length; i++) { // basta con las vecinas
    if (orden[i][0] < orden[i - 1][1]) return [orden[i - 1], orden[i]]; // empieza antes de que acabe la otra
  }
  return null;
}
// @fin

const r = primerChoque([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]);
console.log(r ? r.map((x) => x.join('-')).join(' ') : 'ninguna');

export {};
