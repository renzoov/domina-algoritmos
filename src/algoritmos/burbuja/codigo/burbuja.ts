// @mostrar
function ordenar(lista: number[]) {
  for (let fin = lista.length - 1; fin > 0; fin--) {
    let cambios = false;
    for (let i = 0; i < fin; i++) {
      if (lista[i] > lista[i + 1]) {
        [lista[i], lista[i + 1]] = [lista[i + 1], lista[i]];
        cambios = true;
      }
    }
    if (!cambios) return; // una pasada limpia: ya está
  }
}
// @fin

const lista = [5, 2, 4, 1, 3];
ordenar(lista);
console.log(lista.join(' '));

export {};
