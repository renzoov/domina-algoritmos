// @mostrar
const mapea = (texto) => texto.split(' ').map((palabra) => [palabra, 1]); // una máquina, un texto

function reparte(parejas, maquinas) { // la misma palabra va siempre a la misma máquina
  const cajas = Array.from({ length: maquinas }, () => new Map());
  for (const [clave, valor] of parejas) {
    const caja = cajas[[...clave].reduce((s, c) => s + c.charCodeAt(0), 0) % maquinas];
    caso(caja, clave).push(valor);
  }
  return cajas;
}

function caso(caja, clave) {
  if (!caja.has(clave)) caja.set(clave, []);
  return caja.get(clave);
}

const reduce = (clave, valores) => [clave, valores.reduce((a, b) => a + b)]; // una máquina, una palabra

const cuenta = (textos, maquinas) =>
  reparte(textos.flatMap(mapea), maquinas).flatMap((caja) => [...caja].map(([c, vs]) => reduce(c, vs)));
// @fin

for (const [palabra, veces] of cuenta(['sol mar sol', 'mar luz', 'rio sol mar'], 2).sort()) console.log(palabra, veces);
