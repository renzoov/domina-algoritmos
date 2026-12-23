// @mostrar
function porCifra(lista: number[], lugar: number): number[] {
  const cifra = (x: number) => Math.floor(x / lugar) % 10;
  const inicio: number[] = new Array(11).fill(0);
  for (const x of lista) inicio[cifra(x) + 1]++;
  for (let c = 1; c <= 10; c++) inicio[c] += inicio[c - 1]; // dónde empieza cada cifra
  const sale: number[] = new Array(lista.length);
  for (const x of lista) sale[inicio[cifra(x)]++] = x;
  return sale;
}

function ordenar(lista: number[]): number[] {
  const mayor = Math.max(...lista);
  for (let lugar = 1; mayor >= lugar; lugar *= 10) { // unidades, decenas…
    lista = porCifra(lista, lugar);
  }
  return lista;
}
// @fin

console.log(ordenar([170, 45, 75, 90, 2, 24, 66]).join(' '));

export {};
