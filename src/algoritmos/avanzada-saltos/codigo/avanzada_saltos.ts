// @mostrar
function saltos(premios: number[], k: number): number {
  const d: number[] = []; // d[i]: lo mejor al llegar a i
  const cola: number[] = []; // posiciones, de mejor a peor
  let primero = 0; // dónde empieza la cola: así no hay que mover nada
  for (let i = 0; i < premios.length; i++) {
    if (primero < cola.length && cola[primero] < i - k) primero++; // se quedó demasiado atrás
    d[i] = premios[i] + (i > 0 ? d[cola[primero]] : 0);
    while (cola.length > primero && d[cola[cola.length - 1]] <= d[i]) cola.pop(); // nunca volverá a ganar
    cola.push(i);
  }
  return d[d.length - 1];
}
// @fin

const xs = [2, -1, -4, 3, -2, -5, 4];
console.log(saltos(xs, 3));

export {};
