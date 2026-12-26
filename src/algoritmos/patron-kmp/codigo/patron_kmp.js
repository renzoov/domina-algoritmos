// @mostrar
function tabla(patron) {
  const b = Array(patron.length).fill(0); // b[i]: el borde más largo de patron[0..i]
  for (let i = 1, k = 0; i < patron.length; i++) {
    while (k > 0 && patron[i] !== patron[k]) k = b[k - 1]; // no sigue: se prueba un borde más corto
    if (patron[i] === patron[k]) k++;
    b[i] = k;
  }
  return b;
}

function buscar(texto, patron) {
  const b = tabla(patron), donde = [];
  let k = 0; // cuántas letras del patrón ya coinciden
  for (let i = 0; i < texto.length; i++) { // i nunca retrocede
    while (k > 0 && texto[i] !== patron[k]) k = b[k - 1];
    if (texto[i] === patron[k]) k++;
    if (k === patron.length) {
      donde.push(i - k + 1);
      k = b[k - 1]; // se sigue buscando
    }
  }
  return donde;
}
// @fin

console.log(tabla('ABABC').join(' '));
console.log(buscar('ABABABC', 'ABABC').join(' '));
