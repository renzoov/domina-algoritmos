// @mostrar
function ordenar(lista: number[]) {
  const n = lista.length;
  for (let i = 0; i < n - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < n; j++) {
      if (lista[j] < lista[menor]) menor = j; // se guarda la posición
    }
    [lista[i], lista[menor]] = [lista[menor], lista[i]];
  }
}
// @fin

const lista = [5, 2, 4, 1, 3];
ordenar(lista);
console.log(lista.join(' '));

export {};
