// @mostrar
function reparto(xs, justa, i = 0, veces = new Map()) { // cada orden y cuántas suertes llevan a él
  if (i === xs.length) {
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
