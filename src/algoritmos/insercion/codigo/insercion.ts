// @mostrar
function ordenar(lista: number[]) {
  for (let i = 1; i < lista.length; i++) {
    const valor = lista[i];
    let j = i;
    while (j > 0 && lista[j - 1] > valor) {
      lista[j] = lista[j - 1]; // el mayor se corre
      j--;
    }
    lista[j] = valor;
  }
}
// @fin

const lista = [5, 2, 4, 1, 3];
ordenar(lista);
console.log(lista.join(' '));

export {};
