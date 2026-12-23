// @mostrar
function ordenar(lista: number[]): number[] {
  const n = lista.length;
  let origen = lista.slice(), destino = lista.slice();
  for (let tam = 1; tam < n; tam *= 2) {
    for (let desde = 0; desde < n; desde += 2 * tam) {
      const medio = Math.min(desde + tam, n), fin = Math.min(desde + 2 * tam, n);
      let i = desde, j = medio;
      for (let k = desde; k < fin; k++) {
        if (j === fin || (i < medio && origen[i] <= origen[j])) destino[k] = origen[i++];
        else destino[k] = origen[j++];
      }
    }
    [origen, destino] = [destino, origen]; // cambian de papel
  }
  return origen;
}
// @fin

console.log(ordenar([6, 3, 8, 1, 7]).join(' '));

export {};
