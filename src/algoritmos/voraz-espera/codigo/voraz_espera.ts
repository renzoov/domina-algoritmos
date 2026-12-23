// @mostrar
function espera(minutos: number[]): number {
  let total = 0, reloj = 0;
  for (const m of minutos) {
    total += reloj; // lo que ha esperado esta persona
    reloj += m;
  }
  return total;
}
// @fin

const xs = [6, 1, 4, 2];
const ys = [1, 2, 4, 6];
console.log(espera(xs));
console.log(espera(ys));

export {};
