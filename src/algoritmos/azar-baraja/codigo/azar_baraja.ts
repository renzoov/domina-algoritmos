// @mostrar
function reparto(xs: number[], justa: boolean, i = 0, veces = new Map<string, number>()): Map<string, number> {
  if (i === xs.length) { // veces: cada orden y cuántas suertes llevan a él
    const orden = xs.join('');
    return veces.set(orden, (veces.get(orden) ?? 0) + 1);
  }
  for (let j = justa ? i : 0; j < xs.length; j++) { // la justa solo elige entre los que quedan
    [xs[i], xs[j]] = [xs[j], xs[i]];
    reparto(xs, justa, i + 1, veces); // todas las suertes, no una al azar
    [xs[i], xs[j]] = [xs[j], xs[i]]; // deshace
  }
  return veces;
}
// @fin

for (const justa of [false, true]) {
  const veces = reparto([1, 2, 3], justa);
  console.log([...veces.keys()].sort().map((k) => veces.get(k)).join(' '));
}

export {};
