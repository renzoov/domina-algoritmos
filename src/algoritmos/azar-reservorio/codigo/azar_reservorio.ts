// @mostrar
function muestra<T>(flujo: Iterable<T>, k: number, semilla = 2026): T[] {
  const elegidos: T[] = [];
  let vistos = 0; // los que han pasado antes que x
  for (const x of flujo) {
    if (vistos < k) elegidos.push(x); // los primeros k entran
    else {
      semilla = (semilla * 48271) % 2147483647;
      const j = semilla % (vistos + 1); // un puesto entre todos los vistos
      if (j < k) elegidos[j] = x; // le ha tocado un sitio
    }
    vistos++;
  }
  return elegidos;
}
// @fin

console.log(muestra(Array.from({ length: 100 }, (_, i) => i + 1), 3).join(' '));

export {};
