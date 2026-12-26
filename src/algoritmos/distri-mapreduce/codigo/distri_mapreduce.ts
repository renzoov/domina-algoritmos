// @mostrar
type Pareja = [string, number];

const mapea = (texto: string): Pareja[] => texto.split(' ').map((palabra) => [palabra, 1]); // una máquina, un texto

function reparte(parejas: Pareja[], maquinas: number): Map<string, number[]>[] { // la misma palabra, a la misma máquina
  const cajas = Array.from({ length: maquinas }, () => new Map<string, number[]>());
  for (const [clave, valor] of parejas) {
    const caja = cajas[[...clave].reduce((s, c) => s + c.charCodeAt(0), 0) % maquinas];
    caja.set(clave, [...(caja.get(clave) ?? []), valor]);
  }
  return cajas;
}

const reduce = (clave: string, valores: number[]): Pareja => [clave, valores.reduce((a, b) => a + b)]; // una palabra

const cuenta = (textos: string[], maquinas: number): Pareja[] =>
  reparte(textos.flatMap(mapea), maquinas).flatMap((caja) => [...caja].map(([c, vs]) => reduce(c, vs)));
// @fin

for (const [palabra, veces] of cuenta(['sol mar sol', 'mar luz', 'rio sol mar'], 2).sort()) console.log(palabra, veces);

export {};
