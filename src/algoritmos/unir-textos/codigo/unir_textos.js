// @mostrar
function unir(palabras, separador) {
  const piezas = [];
  for (let i = 0; i < palabras.length; i++) {
    if (i > 0) piezas.push(separador);
    piezas.push(palabras[i]);
  }
  return piezas.join('');
}
// @fin

console.log(unir(['sol', 'mar', 'luz'], '-'));
console.log(unir(['pan'], '-'));
console.log(unir([], '-').length);
