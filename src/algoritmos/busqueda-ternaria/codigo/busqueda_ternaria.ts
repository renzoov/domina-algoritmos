// @mostrar
function cima(lista: number[]): number {
  let izq = 0, der = lista.length - 1;
  while (izq < der) {
    const tercio = Math.floor((der - izq) / 3);
    const a = izq + tercio, b = der - tercio;
    if (lista[a] < lista[b]) izq = a + 1; // en a todavía se sube
    else der = b - 1; // en b ya se baja
  }
  return izq;
}
// @fin

console.log(cima([2, 5, 9, 14, 17, 11, 6, 3]));

export {};
