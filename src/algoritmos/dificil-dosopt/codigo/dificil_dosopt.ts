// @mostrar
type P = [number, number];

const tramo = (p: P, q: P): number => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]); // calles en cuadrícula
const largo = (ruta: P[]): number => ruta.reduce((s, p, i) => s + tramo(ruta.at(i - 1)!, p), 0); // ida y vuelta

function aLaMasCercana([primera, ...quedan]: P[]): P[] {
  const ruta = [primera];
  while (quedan.length) {
    const lejos = quedan.map((q) => tramo(ruta.at(-1)!, q));
    ruta.push(...quedan.splice(lejos.indexOf(Math.min(...lejos)), 1));
  }
  return ruta;
}

function mejora(ruta: P[]): P[] {
  let sigue = true;
  while (sigue) { // hasta que ningún cambio ayude
    sigue = false;
    for (let i = 1; i < ruta.length - 1; i++) {
      for (let j = i + 1; j < ruta.length; j++) {
        const otra = [...ruta.slice(0, i), ...ruta.slice(i, j + 1).reverse(), ...ruta.slice(j + 1)]; // un trozo, al revés
        if (largo(otra) < largo(ruta)) [ruta, sigue] = [otra, true];
      }
    }
  }
  return ruta;
}
// @fin

const ruta = aLaMasCercana([[4, 4], [9, 3], [5, 1], [0, 2], [3, 1], [6, 2], [6, 1], [5, 0]]);
console.log(largo(ruta), largo(mejora(ruta)));

export {};
