// @mostrar
function rectangulo(barras: number[]): number {
  const pila: number[] = []; // posiciones, de más baja a más alta
  let mejor = 0;
  for (let i = 0; i <= barras.length; i++) {
    const h = barras[i] ?? 0; // el 0 final las saca a todas
    while (pila.length && barras[pila.at(-1)!] >= h) {
      const alto = barras[pila.pop()!]; // esta ya no puede seguir a la derecha
      const izq = pila.length ? pila.at(-1)! + 1 : 0; // justo detrás de la más baja anterior
      mejor = Math.max(mejor, alto * (i - izq));
    }
    pila.push(i);
  }
  return mejor;
}
// @fin

console.log(rectangulo([2, 4, 5, 3, 1, 4]));

export {};
