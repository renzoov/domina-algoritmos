// @mostrar
type Matriz = number[][];

const porVector = (m: Matriz, v: number[]): number[] => m.map((fila) => fila.reduce((s, a, i) => s + a * v[i], 0)); // solo n × n pasos

function pareceBien(a: Matriz, b: Matriz, c: Matriz, pruebas = 20, semilla = 2026): boolean { // ¿a × b = c?
  while (pruebas--) {
    const r = c.map(() => {
      semilla = (semilla * 48271) % 2147483647;
      return Math.floor(semilla / 1000) % 2; // un 0 o un 1 al azar
    });
    const x = porVector(a, porVector(b, r)), y = porVector(c, r);
    if (x.some((v, i) => v !== y[i])) return false; // seguro que está mal
  }
  return true; // casi seguro que está bien
}
// @fin

const a = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], b = [[2, 1, 3], [0, 4, 1], [1, 2, 2]];
const bien = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], mal = [[2, 9, 5], [10, 15, 18], [2, 24, 8]];
console.log([bien, mal].map((c) => (pareceBien(a, b, c) ? 'si' : 'no')).join(' '));

export {};
