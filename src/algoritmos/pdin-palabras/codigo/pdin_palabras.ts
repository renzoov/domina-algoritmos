// @mostrar
function separar(texto: string, palabras: Set<string>): string | null {
  const desde = [0]; // desde[i]: dónde empieza la última palabra de los i primeros
  for (let i = 1; i <= texto.length; i++) {
    desde[i] = -1; // de momento, no se puede
    for (let j = 0; j < i && desde[i] < 0; j++) {
      if (desde[j] >= 0 && palabras.has(texto.slice(j, i))) desde[i] = j;
    }
  }
  if (desde[texto.length] < 0) return null;
  const sale: string[] = [];
  for (let i = texto.length; i > 0; i = desde[i]) sale.push(texto.slice(desde[i], i)); // de atrás hacia delante
  return sale.reverse().join(' ');
}
// @fin

console.log(separar('panaltos', new Set(['pan', 'panal', 'al', 'altos'])));

export {};
