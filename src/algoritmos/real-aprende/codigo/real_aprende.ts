// @mostrar
function aprende(xs: number[], ys: number[], pasos: number, ritmo = 0.05): [number, number] {
  let w = 0, b = 0; // empieza sin saber nada
  for (let k = 0; k < pasos; k++) {
    const errores = xs.map((x, i) => w * x + b - ys[i]); // cuánto se pasa en cada ejemplo
    const bajaW = (2 * errores.reduce((s, e, i) => s + e * xs[i], 0)) / xs.length;
    const bajaB = (2 * errores.reduce((s, e) => s + e, 0)) / xs.length;
    w -= ritmo * bajaW; // un paso cuesta abajo
    b -= ritmo * bajaB;
  }
  return [w, b];
}
// @fin

for (const pasos of [10, 1000]) {
  console.log(aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos).map((v) => Math.round(v * 100)).join(' '));
}

export {};
