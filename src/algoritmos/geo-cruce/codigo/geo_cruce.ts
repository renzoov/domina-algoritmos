// @mostrar
type Punto = [number, number];

const lado = (a: Punto, b: Punto, c: Punto): number => // 1 izquierda, -1 derecha
  Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));

const dentro = (a: Punto, b: Punto, p: Punto): boolean => // p ya está en la recta: ¿cae entre a y b?
  Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) &&
  Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]);

function seCruzan(a: Punto, b: Punto, c: Punto, d: Punto): boolean {
  const l1 = lado(a, b, c), l2 = lado(a, b, d), l3 = lado(c, d, a), l4 = lado(c, d, b);
  if (l1 !== l2 && l3 !== l4) return true; // cada uno separa las puntas del otro
  return (l1 === 0 && dentro(a, b, c)) || (l2 === 0 && dentro(a, b, d)) ||
    (l3 === 0 && dentro(c, d, a)) || (l4 === 0 && dentro(c, d, b));
}
// @fin

const casos: [Punto, Punto, Punto, Punto][] = [[[0, 0], [6, 4], [1, 4], [5, 0]], [[0, 0], [2, 4], [3, 0], [6, 1]], [[0, 0], [4, 2], [4, 2], [6, 0]]];
console.log(casos.map((x) => (seCruzan(...x) ? 'si' : 'no')).join(' '));

export {};
