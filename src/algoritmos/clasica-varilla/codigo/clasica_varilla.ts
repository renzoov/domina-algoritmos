// @mostrar
function corta(precios: number[]): number[] { // precios[k]: lo que vale un trozo de k + 1 metros
  const mejor = [0], primero = [0];
  for (let largo = 1; largo <= precios.length; largo++) {
    mejor[largo] = 0;
    for (let t = 1; t <= largo; t++) {
      const valor = precios[t - 1] + mejor[largo - t];
      if (valor > mejor[largo]) {
        mejor[largo] = valor;
        primero[largo] = t; // se apunta el primer corte
      }
    }
  }
  const salida = [mejor[precios.length]];
  for (let queda = precios.length; queda > 0; queda -= primero[queda]) salida.push(primero[queda]);
  return salida;
}
// @fin

const ps = [1, 5, 8, 9, 10, 17, 17, 20];
console.log(corta(ps).join(' '));

export {};
