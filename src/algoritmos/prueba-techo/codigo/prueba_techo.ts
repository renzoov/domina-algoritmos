// @mostrar
function mochila(cajas: number[][], caben: number): number { // [valor, kilos], de más a menos valor por kilo
  let mejor = 0;
  function techo(k: number, valor: number, quedan: number): number { // lo máximo, si se pudieran partir
    for (const [v, kilos] of cajas.slice(k)) {
      if (kilos > quedan) return valor + (v * quedan) / kilos;
      valor += v;
      quedan -= kilos;
    }
    return valor;
  }
  function probar(k: number, valor: number, quedan: number): void {
    mejor = Math.max(mejor, valor);
    if (techo(k, valor, quedan) <= mejor) return; // ni con suerte mejora: se corta
    const [v, kilos] = cajas[k];
    if (kilos <= quedan) probar(k + 1, valor + v, quedan - kilos); // con la caja
    probar(k + 1, valor, quedan); // sin la caja
  }
  probar(0, 0, caben);
  return mejor;
}
// @fin

const cs = [[40, 2], [60, 4], [50, 5], [18, 6]];
console.log(mochila(cs, 10));

export {};
