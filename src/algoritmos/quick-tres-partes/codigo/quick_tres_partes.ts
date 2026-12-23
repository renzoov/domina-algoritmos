// @mostrar
function ordenar(lista: number[], desde = 0, hasta = lista.length - 1): void {
  if (desde >= hasta) return;
  const pivote = lista[Math.floor((desde + hasta) / 2)];
  let a = desde, i = desde, b = hasta;
  while (i <= b) {
    if (lista[i] < pivote) {
      [lista[a], lista[i]] = [lista[i], lista[a]];
      a++;
      i++;
    } else if (lista[i] > pivote) {
      [lista[b], lista[i]] = [lista[i], lista[b]];
      b--; // i no avanza: falta mirarlo
    } else i++;
  }
  ordenar(lista, desde, a - 1);
  ordenar(lista, b + 1, hasta); // los iguales no se tocan
}
// @fin

const lista = [4, 1, 4, 7, 4, 2, 6];
ordenar(lista);
console.log(lista.join(' '));

export {};
