// @mostrar
function lenta(xs: number[]): number { // la mayor suma de dos: prueba todas las parejas
  let mejor = -Infinity;
  for (let i = 0; i < xs.length; i++) for (let j = 0; j < i; j++) mejor = Math.max(mejor, xs[i] + xs[j]);
  return mejor;
}

function rapida(xs: number[]): number { // se queda con los dos mayores. Tiene un fallo
  let primero = 0, segundo = 0;
  for (const x of xs) {
    if (x > primero) [primero, segundo] = [x, primero];
    else if (x > segundo) segundo = x;
  }
  return primero + segundo;
}

function buscaFallo(): number[] {
  for (let a = -1; a <= 2; a++) { // todos los casos pequeños
    for (let b = -1; b <= 2; b++) {
      for (const xs of [[a, b], [a, b, 0], [a, b, 1]]) if (lenta(xs) !== rapida(xs)) return xs;
    }
  }
  return [];
}
// @fin

console.log(buscaFallo().join(' '));

export {};
