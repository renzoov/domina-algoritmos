// @mostrar
function ordenar(lista) {
  const veces = new Array(Math.max(...lista) + 1).fill(0); // una casilla por valor
  for (const x of lista) veces[x]++;
  const sale = [];
  for (let valor = 0; valor < veces.length; valor++) {
    for (let i = 0; i < veces[valor]; i++) sale.push(valor);
  }
  return sale;
}
// @fin

console.log(ordenar([3, 0, 2, 3, 0, 5]).join(' '));
