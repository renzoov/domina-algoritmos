// @mostrar
function particion(lista: number[], desde: number, hasta: number): number {
  const pivote = lista[Math.floor((desde + hasta) / 2)];
  let i = desde, j = hasta;
  while (true) {
    while (lista[i] < pivote) i++;
    while (lista[j] > pivote) j--;
    if (i >= j) return j; // el corte va después de j
    [lista[i], lista[j]] = [lista[j], lista[i]];
    i++;
    j--;
  }
}

function ordenar(lista: number[], desde = 0, hasta = lista.length - 1): void {
  if (desde >= hasta) return;
  const corte = particion(lista, desde, hasta);
  ordenar(lista, desde, corte); // corte incluido
  ordenar(lista, corte + 1, hasta);
}
// @fin

const lista = [6, 2, 8, 4, 7, 3, 1];
ordenar(lista);
console.log(lista.join(' '));

export {};
