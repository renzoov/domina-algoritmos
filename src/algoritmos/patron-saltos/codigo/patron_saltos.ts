// @mostrar
function buscar(texto: string, patron: string): number {
  const n = texto.length, m = patron.length;
  const salto = new Map<string, number>(); // cuánto avanzar según la última letra de la ventana
  for (let i = 0; i < m - 1; i++) salto.set(patron[i], m - 1 - i); // si se repite, vale la de más a la derecha
  for (let i = 0; i + m <= n;) {
    let j = m - 1;
    while (j >= 0 && texto[i + j] === patron[j]) j--; // de derecha a izquierda
    if (j < 0) return i;
    i += salto.get(texto[i + m - 1]) ?? m; // si no está en el patrón, se salta entero
  }
  return -1;
}
// @fin

console.log(buscar('UN GATO Y UN PERRO', 'PERRO'));

export {};
