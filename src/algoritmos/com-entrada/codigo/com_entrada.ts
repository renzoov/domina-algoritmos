// @mostrar
function resuelve(texto: string): string {
  const datos = texto.trim().split(/\s+/).map(Number); // todo de golpe, sin mirar las líneas
  const sale: number[] = [];
  let p = 1;
  for (let caso = 0; caso < datos[0]; caso++) {
    const n = datos[p++];
    let menor = Infinity, mayor = -Infinity;
    for (let i = 0; i < n; i++, p++) {
      menor = Math.min(menor, datos[p]);
      mayor = Math.max(mayor, datos[p]);
    }
    sale.push(mayor - menor);
  }
  return sale.join('\n'); // se escribe una sola vez
}
// @fin

// En el concurso: console.log(resuelve(readFileSync(0, 'utf8')))
console.log(resuelve('2\n3\n4 9 2\n5\n1 1 1 5 1\n'));

export {};
