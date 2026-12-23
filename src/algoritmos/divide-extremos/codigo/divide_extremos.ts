// @mostrar
function extremos(xs: number[], desde: number, hasta: number): number[] {
  if (desde === hasta) return [xs[desde], xs[desde]]; // un solo número: respuesta inmediata
  const medio = Math.floor((desde + hasta) / 2); // 1. partir
  const [menorA, mayorA] = extremos(xs, desde, medio); // 2. resolver cada mitad
  const [menorB, mayorB] = extremos(xs, medio + 1, hasta);
  return [Math.min(menorA, menorB), Math.max(mayorA, mayorB)]; // 3. juntar
}
// @fin

const xs = [7, 2, 9, 4, 1, 8, 6, 3];
console.log(extremos(xs, 0, 7).join(' '));

export {};
