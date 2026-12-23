// @mostrar
function particion(lista: number[], desde: number, hasta: number): number {
  const pivote = lista[hasta];
  let i = desde; // aquí irá el próximo menor
  for (let j = desde; j < hasta; j++) {
    if (lista[j] < pivote) {
      [lista[i], lista[j]] = [lista[j], lista[i]];
      i++;
    }
  }
  [lista[i], lista[hasta]] = [lista[hasta], lista[i]];
  return i; // el sitio del pivote
}

function ordenar(lista: number[], desde = 0, hasta = lista.length - 1): void {
  if (desde >= hasta) return;
  const p = particion(lista, desde, hasta);
  ordenar(lista, desde, p - 1);
  ordenar(lista, p + 1, hasta);
}
// @fin

const lista = [6, 2, 8, 1, 7, 3, 4];
ordenar(lista);
console.log(lista.join(' '));

export {};
