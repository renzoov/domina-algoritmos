// @mostrar
function particion(lista: number[], desde: number, hasta: number): number {
  const cambia = (a: number, b: number) => { [lista[a], lista[b]] = [lista[b], lista[a]]; };
  cambia(Math.floor((desde + hasta) / 2), hasta); // el pivote, del medio al final
  let i = desde;
  for (let j = desde; j < hasta; j++) {
    if (lista[j] < lista[hasta]) cambia(i++, j);
  }
  cambia(i, hasta);
  return i;
}

function kMenor(lista: number[], k: number): number {
  let desde = 0, hasta = lista.length - 1;
  while (true) {
    const p = particion(lista, desde, hasta);
    if (p === k - 1) return lista[p];
    if (p < k - 1) desde = p + 1; // está a la derecha
    else hasta = p - 1; // está a la izquierda
  }
}
// @fin

console.log(kMenor([6, 2, 8, 1, 7, 3, 4], 3));
console.log(kMenor([6, 2, 8, 1, 7, 3, 4], 6));

export {};
