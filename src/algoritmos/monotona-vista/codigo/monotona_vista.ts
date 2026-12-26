// @mostrar
function venElMar(alturas: number[]): number[] {
  const pila: number[] = []; // posiciones, de más alto a más bajo
  alturas.forEach((h, i) => {
    while (pila.length && alturas[pila.at(-1)!] <= h) pila.pop(); // el nuevo le tapa la vista para siempre
    pila.push(i);
  });
  return pila;
}
// @fin

console.log(venElMar([3, 5, 2, 4, 1]).join(' '));

export {};
