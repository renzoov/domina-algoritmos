// @mostrar
function comparaciones(lista: number[], alAzar: boolean): number {
  const xs = [...lista];
  let semilla = 2026, cuenta = 0;
  const pendientes: [number, number][] = [[0, xs.length - 1]]; // una pila en vez de recursión: aquí se haría muy honda
  while (pendientes.length) {
    const [a, b] = pendientes.pop()!;
    if (a >= b) continue;
    if (alAzar) {
      semilla = (semilla * 48271) % 2147483647;
      const j = a + (semilla % (b - a + 1)); // cualquiera del tramo, al final
      [xs[j], xs[b]] = [xs[b], xs[j]];
    }
    let corte = a;
    for (let i = a; i < b; i++) {
      cuenta++;
      if (xs[i] < xs[b]) {
        [xs[i], xs[corte]] = [xs[corte], xs[i]];
        corte++;
      }
    }
    [xs[corte], xs[b]] = [xs[b], xs[corte]];
    pendientes.push([a, corte - 1], [corte + 1, b]);
  }
  return cuenta;
}
// @fin

const xs = Array.from({ length: 1000 }, (_, i) => i);
console.log(comparaciones(xs, false), comparaciones(xs, true));

export {};
