// @mostrar
function lento(xs: number[]): number { // prueba todos los trozos: seguro que acierta
  let mejor = -Infinity;
  for (let i = 0; i < xs.length; i++) {
    for (let j = i, suma = 0; j < xs.length; j++) mejor = Math.max(mejor, (suma += xs[j]));
  }
  return mejor;
}

function rapido(xs: number[]): number { // el que quieres enviar
  let mejor = 0, actual = 0;
  for (const x of xs) {
    actual = Math.max(actual + x, 0);
    mejor = Math.max(mejor, actual);
  }
  return mejor;
}

function compara(s: number): [number[], number, number] | undefined {
  for (let n = 1; n <= 6; n++) { // primero, casos diminutos
    for (let vez = 0; vez < 100; vez++) {
      const xs = Array.from({ length: n }, () => (s = (s * 48271) % 2147483647) % 7 - 3);
      if (lento(xs) !== rapido(xs)) return [xs, lento(xs), rapido(xs)];
    }
  }
}
// @fin

console.log(compara(2026)!.map((x) => JSON.stringify(x)).join(' '));

export {};
