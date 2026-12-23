// @mostrar
function ordenar(lista: number[]) {
  const n = lista.length;
  for (let salto = Math.floor(n / 2); salto > 0; salto = Math.floor(salto / 2)) {
    for (let i = salto; i < n; i++) {
      const valor = lista[i];
      let j = i;
      while (j >= salto && lista[j - salto] > valor) {
        lista[j] = lista[j - salto];
        j -= salto;
      }
      lista[j] = valor;
    }
  }
}
// @fin

const lista = [8, 5, 3, 7, 1, 6, 2, 4];
ordenar(lista);
console.log(lista.join(' '));

export {};
