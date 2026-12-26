// @mostrar
const personas = [['Lima', 35], ['Quito', 28], ['Lima', 52], ['Bogota', 40], ['Lima', 30], ['Quito', 33], ['Lima', 19], ['Bogota', 25]];
const compara = (a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]); // por ciudad y luego por edad
const indice = personas.map(([ciudad, edad], fila) => [ciudad, edad, fila]).sort(compara);

function busca(ciudad, desde, hasta) {
  let a = 0, b = indice.length;
  while (a < b) { // salta al primero que puede valer
    const m = (a + b) >> 1;
    if (compara(indice[m], [ciudad, desde]) < 0) a = m + 1;
    else b = m;
  }
  const filas = [];
  let miradas = 0;
  for (const [c, edad, fila] of indice.slice(a)) {
    miradas++;
    if (c !== ciudad || edad > hasta) break; // todo lo demás ya queda fuera
    filas.push(fila);
  }
  return [filas, miradas];
}
// @fin

const [filas, miradas] = busca('Lima', 30, 40);
console.log(filas.join(' '));
console.log(miradas);
