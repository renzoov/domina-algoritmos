// @mostrar
type Punto = [number, number];

const cruz = (a: Punto, b: Punto, c: Punto): number => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

function envolvente(puntos: Punto[]): Punto[] {
  const ps = [...puntos].sort((a, b) => a[0] - b[0] || a[1] - b[1]); // de izquierda a derecha
  if (ps.length < 3) return ps;
  const media = (orden: Punto[]): Punto[] => {
    const m: Punto[] = [];
    for (const p of orden) {
      while (m.length > 1 && cruz(m.at(-2)!, m.at(-1)!, p) <= 0) m.pop(); // el último se quedaba hacia dentro
      m.push(p);
    }
    return m.slice(0, -1); // la punta la pone la otra media
  };
  return [...media(ps), ...media([...ps].reverse())]; // la de abajo y la de arriba
}
// @fin

console.log(envolvente([[0, 1], [1, 4], [2, 0], [2, 2], [4, 2], [5, 4], [6, 1]]).map((p) => p.join(',')).join(' '));

export {};
