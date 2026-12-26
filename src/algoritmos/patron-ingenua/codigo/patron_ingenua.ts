// @mostrar
function buscar(texto: string, patron: string): number[] {
  const n = texto.length, m = patron.length, donde: number[] = [];
  for (let i = 0; i + m <= n; i++) { // cada comienzo posible
    let j = 0;
    while (j < m && texto[i + j] === patron[j]) j++; // otra letra que coincide
    if (j === m) donde.push(i); // coincidieron todas
  }
  return donde;
}
// @fin

console.log(buscar('banana', 'ana').join(' '));

export {};
