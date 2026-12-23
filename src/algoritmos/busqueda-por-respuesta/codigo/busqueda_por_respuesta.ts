// @mostrar
function horasCon(pilas: number[], k: number): number {
  let total = 0;
  for (const p of pilas) total += Math.ceil(p / k);
  return total;
}

function platosPorHora(pilas: number[], horas: number): number {
  let izq = 1, der = Math.max(...pilas);
  while (izq <= der) {
    const k = Math.floor((izq + der) / 2);
    if (horasCon(pilas, k) <= horas) der = k - 1; // llega: prueba con menos
    else izq = k + 1; // no llega: hace falta más
  }
  return izq;
}
// @fin

console.log(platosPorHora([3, 6, 7, 10], 8));
console.log(platosPorHora([3, 6, 7, 10], 4));

export {};
